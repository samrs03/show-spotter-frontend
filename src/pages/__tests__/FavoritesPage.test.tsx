import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import { FavoritesPage } from "../FavoritesPage";
import { useFavoritesStore } from "../../store";
import type { Show } from "../../schemas";

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const mockShow: Show = {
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
};

const mockShow2: Show = {
  ...mockShow,
  id: 2,
  name: "Breaking Bad",
};

const renderWithRouter = (component: React.ReactNode) => {
  return render(<MemoryRouter>{component}</MemoryRouter>);
};

describe("FavoritesPage", () => {
  beforeEach(() => {
    useFavoritesStore.setState({ favorites: [] });
    mockNavigate.mockClear();
  });

  it("should render page title", () => {
    renderWithRouter(<FavoritesPage />);

    expect(
      screen.getByRole("heading", { name: /my favorites/i })
    ).toBeInTheDocument();
  });

  it("should render empty state when no favorites", () => {
    renderWithRouter(<FavoritesPage />);

    expect(screen.getByText(/no favorites yet/i)).toBeInTheDocument();
  });

  it("should render favorites list when favorites exist", () => {
    useFavoritesStore.setState({ favorites: [mockShow] });

    renderWithRouter(<FavoritesPage />);

    expect(screen.getByText("The Office")).toBeInTheDocument();
  });

  it("should render multiple favorites", () => {
    useFavoritesStore.setState({ favorites: [mockShow, mockShow2] });

    renderWithRouter(<FavoritesPage />);

    expect(screen.getByText("The Office")).toBeInTheDocument();
    expect(screen.getByText("Breaking Bad")).toBeInTheDocument();
  });

  it("should have correct aria-labelledby for section", () => {
    renderWithRouter(<FavoritesPage />);

    const section = screen.getByRole("region", { name: /my favorites/i });
    expect(section).toBeInTheDocument();
  });

  it("should render back button", () => {
    renderWithRouter(<FavoritesPage />);

    expect(screen.getByRole("button", { name: /back/i })).toBeInTheDocument();
  });

  it("should navigate back when back button is clicked", async () => {
    renderWithRouter(<FavoritesPage />);

    await userEvent.click(screen.getByRole("button", { name: /back/i }));

    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  it("should have breadcrumb navigation", () => {
    renderWithRouter(<FavoritesPage />);

    expect(
      screen.getByRole("navigation", { name: /breadcrumb/i })
    ).toBeInTheDocument();
  });
});
