import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import { ShowCard } from "../ShowCard";
import { useFavoritesStore } from "../../../store";
import type { Show } from "../../../schemas";

const mockShow: Show = {
  id: 1,
  name: "The Office",
  summary: "<p>A comedy about office life</p>",
  genres: ["Comedy", "Drama"],
  rating: { average: 8.5 },
  image: {
    medium: "http://example.com/medium.jpg",
    original: "http://example.com/original.jpg",
  },
  schedule: { time: "21:00", days: ["Thursday"] },
  network: {
    id: 1,
    name: "NBC",
    country: { name: "United States", code: "US" },
  },
  premiered: "2005-03-24",
  ended: "2013-05-16",
  status: "Ended",
};

const mockShowNoImage: Show = {
  ...mockShow,
  id: 2,
  image: null,
};

const mockShowNoSummary: Show = {
  ...mockShow,
  id: 3,
  summary: null,
};

const mockShowNoGenres: Show = {
  ...mockShow,
  id: 4,
  genres: [],
};

const renderWithRouter = (component: React.ReactNode) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe("ShowCard", () => {
  beforeEach(() => {
    useFavoritesStore.setState({ favorites: [] });
  });

  it("should render show name", () => {
    renderWithRouter(<ShowCard show={mockShow} />);

    expect(screen.getByText("The Office")).toBeInTheDocument();
  });

  it("should render show genres", () => {
    renderWithRouter(<ShowCard show={mockShow} />);

    expect(screen.getByText("Comedy, Drama")).toBeInTheDocument();
  });

  it("should render 'No genres' when genres array is empty", () => {
    renderWithRouter(<ShowCard show={mockShowNoGenres} />);

    expect(screen.getByText("No genres")).toBeInTheDocument();
  });

  it("should render show rating", () => {
    renderWithRouter(<ShowCard show={mockShow} />);

    expect(screen.getByText("Rating: 8.5")).toBeInTheDocument();
  });

  it("should render 'N/A' when rating is null", () => {
    const showNoRating = { ...mockShow, rating: { average: null } };
    renderWithRouter(<ShowCard show={showNoRating} />);

    expect(screen.getByText("Rating: N/A")).toBeInTheDocument();
  });

  it("should render show image", () => {
    renderWithRouter(<ShowCard show={mockShow} />);

    const img = screen.getByAltText("The Office poster");
    expect(img).toHaveAttribute("src", "http://example.com/medium.jpg");
  });

  it("should render placeholder when image is null", () => {
    renderWithRouter(<ShowCard show={mockShowNoImage} />);

    expect(screen.getByText("No image")).toBeInTheDocument();
  });

  it("should render summary without HTML tags", () => {
    renderWithRouter(<ShowCard show={mockShow} />);

    expect(screen.getByText("A comedy about office life")).toBeInTheDocument();
  });

  it("should render 'No summary available' when summary is null", () => {
    renderWithRouter(<ShowCard show={mockShowNoSummary} />);

    expect(screen.getByText("No summary available")).toBeInTheDocument();
  });

  it("should render empty heart when not favorited", () => {
    renderWithRouter(<ShowCard show={mockShow} />);

    expect(screen.getByText("♡")).toBeInTheDocument();
  });

  it("should render filled heart when favorited", () => {
    useFavoritesStore.setState({ favorites: [mockShow] });

    renderWithRouter(<ShowCard show={mockShow} />);

    expect(screen.getByText("♥")).toBeInTheDocument();
  });

  it("should toggle favorite when heart button is clicked", async () => {
    renderWithRouter(<ShowCard show={mockShow} />);

    await userEvent.click(
      screen.getByRole("button", { name: /add .* to favorites/i })
    );

    expect(useFavoritesStore.getState().favorites).toHaveLength(1);
  });

  it("should have correct aria-label for add to favorites", () => {
    renderWithRouter(<ShowCard show={mockShow} />);

    expect(
      screen.getByRole("button", { name: "Add The Office to favorites" })
    ).toBeInTheDocument();
  });

  it("should have correct aria-label for remove from favorites", () => {
    useFavoritesStore.setState({ favorites: [mockShow] });

    renderWithRouter(<ShowCard show={mockShow} />);

    expect(
      screen.getByRole("button", { name: "Remove The Office from favorites" })
    ).toBeInTheDocument();
  });

  it("should link to show details page", () => {
    renderWithRouter(<ShowCard show={mockShow} />);

    const links = screen.getAllByRole("link");
    const detailsLink = links.find(
      (link) => link.getAttribute("href") === "/show/1"
    );

    expect(detailsLink).toBeInTheDocument();
  });
});
