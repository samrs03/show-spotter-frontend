import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { ShowList } from "../ShowList";
import { useFavoritesStore } from "../../../store";
import type { Show } from "../../../schemas";

const mockShows: Show[] = [
  {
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
  {
    id: 2,
    name: "Breaking Bad",
    summary: "<p>A drama</p>",
    genres: ["Drama"],
    rating: { average: 9.5 },
    image: null,
    schedule: { time: "22:00", days: ["Sunday"] },
    network: null,
    premiered: "2008-01-20",
    ended: "2013-09-29",
    status: "Ended",
  },
];

const renderWithRouter = (component: React.ReactNode) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe("ShowList", () => {
  beforeEach(() => {
    useFavoritesStore.setState({ favorites: [] });
  });

  it("should render all shows", () => {
    renderWithRouter(<ShowList shows={mockShows} />);

    expect(screen.getByText("The Office")).toBeInTheDocument();
    expect(screen.getByText("Breaking Bad")).toBeInTheDocument();
  });

  it("should render correct number of list items", () => {
    renderWithRouter(<ShowList shows={mockShows} />);

    const listItems = screen.getAllByRole("listitem");
    expect(listItems).toHaveLength(2);
  });

  it("should render empty list when no shows", () => {
    renderWithRouter(<ShowList shows={[]} />);

    const list = screen.getByRole("list");
    expect(list).toBeInTheDocument();
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  it("should render as unordered list", () => {
    renderWithRouter(<ShowList shows={mockShows} />);

    const list = screen.getByRole("list");
    expect(list.tagName).toBe("UL");
  });
});
