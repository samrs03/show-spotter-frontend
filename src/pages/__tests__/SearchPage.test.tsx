import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import { SearchPage } from "../SearchPage";
import { useFavoritesStore } from "../../store";
import type { ShowSearchResult } from "../../schemas";

const mockResults: ShowSearchResult[] = [
  {
    score: 0.95,
    show: {
      id: 1,
      name: "The Office",
      summary: "<p>A comedy</p>",
      genres: ["Comedy"],
      rating: { average: 8.5 },
      image: null,
      schedule: { time: "21:00", days: ["Thursday"] },
      network: null,
      premiered: "2005-03-24",
      ended: "2013-05-16",
      status: "Ended",
    },
  },
  {
    score: 0.85,
    show: {
      id: 2,
      name: "The Office UK",
      summary: "<p>British comedy</p>",
      genres: ["Comedy"],
      rating: { average: 8.0 },
      image: null,
      schedule: { time: "21:00", days: ["Friday"] },
      network: null,
      premiered: "2001-07-09",
      ended: "2003-12-27",
      status: "Ended",
    },
  },
];

const mockUseShowSearch = vi.fn();

vi.mock("../../hooks", async () => {
  const actual = await vi.importActual("../../hooks");
  return {
    ...actual,
    useShowSearch: () => mockUseShowSearch(),
    useDebouncedValue: (value: string) => value,
  };
});

const renderWithRouter = (initialRoute: string = "/") => {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <SearchPage />
    </MemoryRouter>
  );
};

describe("SearchPage", () => {
  beforeEach(() => {
    useFavoritesStore.setState({ favorites: [] });
    mockUseShowSearch.mockReset();
    mockUseShowSearch.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: false,
      error: null,
    });
  });

  it("should render page title", () => {
    renderWithRouter();

    expect(
      screen.getByRole("heading", { name: /search tv shows/i })
    ).toBeInTheDocument();
  });

  it("should render search input", () => {
    renderWithRouter();

    expect(screen.getByRole("searchbox")).toBeInTheDocument();
  });

  it("should render search input with placeholder", () => {
    renderWithRouter();

    expect(screen.getByPlaceholderText(/search shows/i)).toBeInTheDocument();
  });

  it("should update input value when typing", async () => {
    renderWithRouter();

    const input = screen.getByRole("searchbox");
    await userEvent.type(input, "office");

    expect(input).toHaveValue("office");
  });

  it("should show loading state", () => {
    mockUseShowSearch.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      error: null,
    });

    renderWithRouter("/?q=office");

    expect(document.querySelector(".animate-spin")).toBeInTheDocument();
  });

  it("should show results when data is available", () => {
    mockUseShowSearch.mockReturnValue({
      data: mockResults,
      isLoading: false,
      isError: false,
      error: null,
    });

    renderWithRouter("/?q=office");

    expect(screen.getByText("The Office")).toBeInTheDocument();
    expect(screen.getByText("The Office UK")).toBeInTheDocument();
  });

  it("should show empty state when no results", () => {
    mockUseShowSearch.mockReturnValue({
      data: [],
      isLoading: false,
      isError: false,
      error: null,
    });

    renderWithRouter("/?q=nonexistent");

    expect(screen.getByText(/no results found/i)).toBeInTheDocument();
  });

  it("should render pagination when results exist", () => {
    mockUseShowSearch.mockReturnValue({
      data: mockResults,
      isLoading: false,
      isError: false,
      error: null,
    });

    renderWithRouter("/?q=office");

    expect(
      screen.getByRole("navigation", { name: /pagination/i })
    ).toBeInTheDocument();
  });

  it("should have accessible search label", () => {
    renderWithRouter();

    const input = screen.getByRole("searchbox");
    expect(input).toHaveAccessibleName(/search tv shows/i);
  });

  it("should read query from URL", () => {
    mockUseShowSearch.mockReturnValue({
      data: mockResults,
      isLoading: false,
      isError: false,
      error: null,
    });

    renderWithRouter("/?q=breaking");

    const input = screen.getByRole("searchbox");
    expect(input).toHaveValue("breaking");
  });
});
