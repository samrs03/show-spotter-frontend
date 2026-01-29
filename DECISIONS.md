# Technical Decisions

This document explains the technical decisions made during the development of ShowSpotter.

## Table of Contents

1. [Architecture](#1-architecture)
2. [Data Fetching](#2-data-fetching)
3. [State Management](#3-state-management)
4. [Routing](#4-routing)
5. [Error Handling](#5-error-handling)
6. [UI/UX](#6-uiux)
7. [Components & Pages](#7-components--pages)
8. [Accessibility](#8-accessibility)
9. [Pagination](#9-pagination)
10. [Favorites System](#10-favorites-system)
11. [Testing](#11-testing)
12. [Why Not](#12-why-not)

## 1. Architecture

### Folder Structure

```
src/
├── adapters/       # External service integrations
├── contracts/      # Interfaces and type definitions
├── schemas/        # Zod validation schemas for responses
├── services/       # Business logic
├── hooks/          # React hooks (custom + wrappers)
├── store/          # Zustand stores
├── components/     # Reusable UI components
├── pages/          # Route-level components/pages
└── test/           # Test utilities
```

### Design Principles

**Separation of Concerns:** Each layer has a single responsibility. Adapters handle external communication, services contain business logic, hooks manage React state, and components handle UI rendering.

**Dependency Inversion:** Components depend on abstractions (contracts/interfaces), not concrete implementations. This allows swapping implementations without affecting consumers.

**Single Source of Truth:** Global state lives in Zustand stores. Components consume state through hooks, never directly manipulating storage.

## 2. Data Fetching

### HTTP Client Adapter

**Decision:** Implement an HTTP client adapter using Axios instead of native fetch.

**Rationale:**

- Decouples the application from a specific HTTP implementation
- Allows easy replacement (e.g., switching to fetch or another library) without affecting services
- Provides built-in features: interceptors, timeout handling, automatic JSON transformation
- Centralized configuration (base URL, timeout) in a single place

```typescript
// adapters/httpClient.ts
export const httpClient: IHttpClient = {
  async get<T>(url: string, options?: RequestOptions): Promise<T> {
    const response = await axiosInstance.get<T>(url, options);
    return response.data;
  },
};
```

### Service Layer

**Decision:** Create a service layer between hooks and adapters.

**Rationale:**

- Encapsulates business logic (data transformation, validation)
- Services are framework-agnostic (no React dependencies)
- Easier to test in isolation
- Single responsibility: adapters handle HTTP, services handle domain logic

```typescript
// services/showService.ts
export const showService: IShowService = {
  async search(query: string): Promise<ShowSearchResult[]> {
    const data = await httpClient.get("/search/shows", {
      params: { q: query },
    });
    return ShowSearchResponseSchema.parse(data);
  },
};
```

### Runtime Validation with Zod

**Decision:** Use Zod for runtime schema validation on API responses.

**Rationale:**

- TypeScript only validates at compile time, not runtime
- External APIs can return unexpected data structures
- Zod provides type inference (`z.infer<typeof Schema>`) reducing duplication
- Fails fast with descriptive errors when API contract changes

### React Query for Data Management

**Decision:** Use TanStack React Query for server state management.

**Rationale:**

- Built-in caching eliminates redundant network requests
- Automatic loading, error, and success states
- Request deduplication when multiple components request same data
- Automatic retry on failure (configured to 1 retry)
- Returns cached data immediately while refreshing in background
- Separates server state from client state (handled by Zustand)

## 3. State Management

### Zustand for Global State

**Decision:** Use Zustand instead of Redux or Context API.

**Rationale:**

- Minimal boilerplate compared to Redux
- No providers needed (unlike Context), avoids wrapper hell
- Built-in `persist` middleware for localStorage synchronization
- Simple API: create store, use hook, done
- TypeScript-friendly with excellent type inference

### Persist Middleware

**Decision:** Use Zustand's persist middleware for favorites and theme.

**Rationale:**

- Automatic synchronization between memory and localStorage
- Rehydrates state on app load
- No manual `localStorage.getItem/setItem` calls
- Single source of truth: store is the authority, localStorage is just persistence

```typescript
// store/favoritesStore.ts
export const useFavoritesStore = create<IFavoritesStore>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (show) =>
        set((state) => ({
          favorites: [...state.favorites, show],
        })),
      // ...
    }),
    { name: "showspotter-favorites" }
  )
);
```

### Hook Wrappers

**Decision:** Create wrapper hooks that consume stores.

**Rationale:**

- Provides a cleaner API to components (e.g., `toggleFavorite` instead of separate add/remove)
- Encapsulates store selection logic
- Easier to refactor store internals without affecting components
- Consistent pattern across the application

## 4. Routing

### React Router DOM

**Decision:** Use React Router DOM for client-side routing.

**Rationale:**

- Industry standard for React SPAs
- Declarative route configuration
- Nested routes support for shared layouts
- Built-in hooks for navigation and URL params

### URL-Based Search State

**Decision:** Store search query in URL params instead of component state.

**Rationale:**

- Shareable links: users can copy/paste URLs with search results
- Browser history works correctly (back/forward navigation)
- Page refresh preserves search state

```typescript
const [searchParams, setSearchParams] = useSearchParams();
const query = searchParams.get("q") ?? "";
```

### Nested Routes with Layout

**Decision:** Use a shared Layout component with `<Outlet />`.

**Rationale:**

- Header and navigation render once, not per page
- Consistent structure across all routes
- Cleaner route configuration
- Layout changes apply everywhere automatically

## 5. Error Handling

### Two-Layer Strategy

**Decision:** Implement error handling at two levels: global (boundaries) and local (toasts).

| Error Type                 | Handling           | User Experience                          |
| -------------------------- | ------------------ | ---------------------------------------- |
| Fatal errors (app crashes) | Error Boundary     | Full-page fallback with retry button     |
| Network errors (API fails) | Toast notification | Non-blocking message, app remains usable |

**Rationale:**

- Fatal errors need full recovery (page reload)
- Network errors are recoverable; blocking the entire UI is excessive
- Users can retry failed actions without losing their context

### Error Boundary Placement

**Decision:** Two Error Boundaries: one in `main.tsx`, one in router.

**Rationale:**

- Router-level boundary catches errors in page components
- App-level boundary catches errors in providers (QueryClient, etc.)
- React Router manages its own component tree and doesn't propagate errors to parent boundaries

### QueryCache for Global Error Handling

**Decision:** Configure `QueryCache.onError` to show toasts.

**Rationale:**

- Centralizes network error handling in one place
- No need to handle errors in every component
- Consistent error messaging across the app

```typescript
queryCache: new QueryCache({
  onError: (error) => {
    toast.error(error instanceof Error ? error.message : "Something went wrong");
  },
}),
```

### Loading States

**Decision:** Local loading states per component instead of global Suspense.

**Rationale:**

- `useSuspenseQuery` doesn't support conditional fetching (`enabled` option)
- Search requires conditional fetching (don't fetch with empty query)
- Local loading gives granular control over each component's UX

## 6. UI/UX

### Tailwind CSS with Centralized Styles

**Decision:** Centralize theme styles in `index.css` instead of using `dark:` classes everywhere.

**Rationale:**

- Single source of truth for colors and theme variants
- Components stay clean without repetitive `dark:` prefixes
- Easier to maintain and update theme colors
- Semantic class names (`surface`, `text-secondary`) communicate intent

```css
/* index.css */
.surface {
  @apply bg-white shadow;
}
.dark .surface {
  @apply bg-slate-800 shadow-slate-950;
}
```

### Dark/Light Theme with Persistence

**Decision:** Store theme preference in Zustand with persist middleware.

**Rationale:**

- Theme preference survives browser refresh
- Consistent with how we handle other persisted state (favorites)
- Toggle applies `dark` class to `<html>` element, Tailwind handles the rest

### Visual Hierarchy through Contrast

**Decision:** Use subtle contrast between page background and card surfaces.

**Rationale:**

- Light mode: gray background (`gray-200`) with white cards
- Dark mode: dark background (`slate-900`) with lighter cards (`slate-800`)
- Creates depth and visual separation without harsh borders
- Improves content scanability

## 7. Components & Pages

### Component Organization

**Decision:** Group components by feature in separate folders.

```
components/
├── errors/      # ErrorBoundary, RouteErrorBoundary
├── layout/      # Layout
├── loader/      # Loader
├── pagination/  # Pagination
├── shows/       # ShowCard, ShowList
└── theme/       # ThemeToggle
```

**Rationale:**

- Related files stay together (component, tests, styles if needed)
- Easy to locate and maintain
- Scales well as application grows
- Clear ownership of each feature

### Presentational vs Container Pattern

**Decision:** Pages handle data fetching and state; components handle rendering.

| Layer      | Responsibility                                  | Example                            |
| ---------- | ----------------------------------------------- | ---------------------------------- |
| Pages      | Fetch data, manage state, coordinate components | `SearchPage` calls `useShowSearch` |
| Components | Receive props, render UI, emit events           | `ShowCard` displays show data      |

**Rationale:**

- Components remain reusable (no internal data dependencies)
- Pages are the "glue" that connects data to UI
- Easier to test components in isolation

### Composition over Inheritance

**Decision:** Build complex UIs by composing simple components.

**Rationale:**

- `ShowList` composes multiple `ShowCard` components
- `Layout` composes `Header`, `ThemeToggle`, and `Outlet`
- Each component does one thing well
- Flexible: components can be rearranged without modification

## 8. Accessibility

### Semantic HTML

**Decision:** Use native HTML elements for their intended purpose.

| Element     | Usage                             |
| ----------- | --------------------------------- |
| `<header>`  | Page header with navigation       |
| `<nav>`     | Navigation links                  |
| `<main>`    | Primary page content              |
| `<section>` | Thematic grouping with heading    |
| `<article>` | Self-contained content (ShowCard) |
| `<search>`  | Search form wrapper               |

**Rationale:**

- Screen readers understand document structure automatically
- No need for excessive ARIA roles on semantic elements
- Cleaner, more maintainable markup

### ARIA Labels

**Decision:** Add `aria-label` to interactive elements without visible text.

```typescript
<button aria-label="Add The Office to favorites">♡</button>
<nav aria-label="Pagination">...</nav>
<nav aria-label="Breadcrumb">...</nav>
```

**Rationale:**

- Icon-only buttons need text alternatives for screen readers
- Navigation landmarks benefit from descriptive labels
- Users can quickly understand element purpose

### Keyboard Navigation

**Decision:** Use native interactive elements (`<button>`, `<a>`, `<input>`).

**Rationale:**

- Native elements are keyboard accessible by default
- No need to implement `tabIndex`, `onKeyDown` handlers manually
- Focus states come for free

## 9. Pagination

### Pagination over Infinite Scroll

**Decision:** Implement pagination controls instead of infinite scroll.

**Rationale:**

- Explicit user control over navigation
- Easier to return to a specific position
- Works better with browser back/forward
- Simpler implementation for this scope

### Mock Implementation

**Decision:** Implement pagination UI with static values.

**Rationale:**

- TVMaze search API returns all results at once (no native pagination)
- Demonstrates the pattern and component structure
- Ready to connect to a paginated API if needed
- Documented as intentional decision, not oversight

```typescript
<Pagination
  currentPage={1}
  isPreviousDisabled={true}
  isNextDisabled={true}
  onNext={() => console.log("Next clicked")}
  onPrevious={() => console.log("Previous clicked")}
/>
```

## 10. Favorites System

### Local-Only Storage

**Decision:** Store favorites in localStorage, no backend.

**Rationale:**

- Requirement specifies "persist locally"
- No user authentication needed
- Instant operations, no network latency
- Zustand persist handles synchronization automatically

### Toggle Pattern

**Decision:** Single `toggleFavorite` function instead of separate add/remove.

**Rationale:**

- Cleaner API for components
- Component doesn't need to know current state to call correct function
- Reduces conditional logic in UI

```typescript
const toggleFavorite = (show: Show) => {
  if (isFavorite(show.id)) {
    removeFavorite(show.id);
  } else {
    addFavorite(show);
  }
};
```

### Optimistic Updates Not Implemented

**Decision:** Skip optimistic updates for favorites.

**Rationale:**

- Optimistic updates solve perceived latency in server operations
- Our favorites are local (Zustand + localStorage)
- Changes are already instant, no latency to optimize

## 11. Testing

### Bottom-Up Testing Strategy

**Decision:** Test from smallest units to largest integrations.

```
1. Schemas (Zod validation)
2. Adapters (httpClient)
3. Services (showService)
4. Hooks (useShowSearch, useFavorites, etc.)
5. Components (ShowCard, Pagination, etc.)
6. Pages (SearchPage, DetailsPage, etc.)
```

**Rationale:**

- Each layer is tested before its consumers
- Failures are isolated to specific layers
- Higher-level tests can assume lower levels work correctly

### Mocking Strategy

**Decision:** Mock external dependencies, not internal logic.

| What to Mock | Example                                         |
| ------------ | ----------------------------------------------- |
| HTTP calls   | `vi.mock("../../services/showService")`         |
| Stores       | `useFavoritesStore.setState({ favorites: [] })` |
| Router       | `vi.mock("react-router-dom", ...)`              |

**Rationale:**

- Tests run fast (no network calls)
- Deterministic results (no API variability)
- Focus on component behavior, not integration

### Coverage Target

**Decision:** Aim for 90%+ coverage with pragmatic exclusions.

**Excluded from coverage:**

- `main.tsx` (application bootstrap)
- `router.tsx` (route configuration)
- `index.ts` barrel files (re-exports only)

**Rationale:**

- High coverage ensures most code paths are exercised
- Excluding configuration files avoids testing boilerplate
- Focus coverage on logic, not wiring

## 12. Why Not

### Why Not Next.js?

**Reasoning:**

- ShowSpotter is a client-side SPA with no SEO requirements
- No server-side rendering needed for a TV show search app
- Next.js adds complexity (App Router, server components) without clear benefit
- Vite provides fast development experience for pure React apps
- Using Next.js for this scope would be over-engineering

### Why Not Redux?

**Reasoning:**

- Zustand provides same capabilities with less boilerplate
- No need for Redux DevTools complexity in this project size
- Persist middleware available in both, Zustand's is simpler
- Redux shines in large teams with strict patterns; overkill here

### Why Not Native Fetch?

**Reasoning:**

- Axios provides timeout, interceptors, and error handling out of the box
- Building a fetch wrapper would replicate what Axios already does
- Industry standard; most teams are familiar with it
- 13kb cost is acceptable for the developer experience gain

### Why Not Suspense for Everything?

**Reasoning:**

- Hybrid approach (Error Boundary + local loading) is more flexible
- As the application is small, there is no benefit on lazy loading

### Why Not CSS Modules or Styled Components?

**Reasoning:**

- Tailwind provides utility-first approach with built-in design system
- Dark mode support with minimal configuration
- No context switching between files
- Smaller bundle size compared to CSS-in-JS solutions
