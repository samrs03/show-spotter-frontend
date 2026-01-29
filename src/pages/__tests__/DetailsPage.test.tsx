import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import { DetailsPage } from "../DetailsPage";
import { useFavoritesStore } from "../../store";
import type { Show } from "../../schemas";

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

const mockShowMinimal: Show = {
  ...mockShow,
  id: 3,
  summary: null,
  genres: [],
  rating: { average: null },
  network: null,
  premiered: null,
  schedule: { time: "", days: [] },
};

const mockNavigate = vi.fn();
const mockUseShowDetails = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock("../../hooks", async () => {
  const actual = await vi.importActual("../../hooks");
  return {
    ...actual,
    useShowDetails: () => mockUseShowDetails(),
  };
});

const renderWithRouter = (id: string = "1") => {
  return render(
    <MemoryRouter initialEntries={[`/show/${id}`]}>
      <Routes>
        <Route path="/show/:id" element={<DetailsPage />} />
      </Routes>
    </MemoryRouter>
  );
};

describe("DetailsPage", () => {
  beforeEach(() => {
    useFavoritesStore.setState({ favorites: [] });
    mockNavigate.mockClear();
    mockUseShowDetails.mockReset();
    mockUseShowDetails.mockReturnValue({
      data: mockShow,
      isLoading: false,
      isError: false,
      error: null,
    });
  });

  it("should render show name as title", () => {
    renderWithRouter();

    expect(
      screen.getByRole("heading", { name: "The Office" })
    ).toBeInTheDocument();
  });

  it("should render show image", () => {
    renderWithRouter();

    const img = screen.getByAltText("The Office poster");
    expect(img).toHaveAttribute("src", "http://example.com/original.jpg");
  });

  it("should render placeholder when no image", () => {
    mockUseShowDetails.mockReturnValue({
      data: mockShowNoImage,
      isLoading: false,
      isError: false,
      error: null,
    });

    renderWithRouter("2");

    expect(screen.getByText("No image")).toBeInTheDocument();
  });

  it("should render show rating", () => {
    renderWithRouter();

    expect(screen.getByText("8.5")).toBeInTheDocument();
  });

  it("should render N/A when rating is null", () => {
    mockUseShowDetails.mockReturnValue({
      data: mockShowMinimal,
      isLoading: false,
      isError: false,
      error: null,
    });

    renderWithRouter("3");

    const naCounts = screen.getAllByText("N/A");
    expect(naCounts.length).toBeGreaterThan(0);
  });

  it("should render show genres", () => {
    renderWithRouter();

    expect(screen.getByText("Comedy, Drama")).toBeInTheDocument();
  });

  it("should render N/A when no genres", () => {
    mockUseShowDetails.mockReturnValue({
      data: mockShowMinimal,
      isLoading: false,
      isError: false,
      error: null,
    });

    renderWithRouter("3");

    const naCounts = screen.getAllByText("N/A");
    expect(naCounts.length).toBeGreaterThan(0);
  });

  it("should render show status", () => {
    renderWithRouter();

    expect(screen.getByText("Ended")).toBeInTheDocument();
  });

  it("should render show schedule", () => {
    renderWithRouter();

    expect(screen.getByText(/Thursday at 21:00/)).toBeInTheDocument();
  });

  it("should render N/A when no schedule", () => {
    mockUseShowDetails.mockReturnValue({
      data: mockShowMinimal,
      isLoading: false,
      isError: false,
      error: null,
    });

    renderWithRouter("3");

    const naCounts = screen.getAllByText("N/A");
    expect(naCounts.length).toBeGreaterThan(0);
  });

  it("should render show network", () => {
    renderWithRouter();

    expect(screen.getByText("NBC")).toBeInTheDocument();
  });

  it("should render premiered date", () => {
    renderWithRouter();

    expect(screen.getByText("2005-03-24")).toBeInTheDocument();
  });

  it("should not render premiered when null", () => {
    mockUseShowDetails.mockReturnValue({
      data: mockShowMinimal,
      isLoading: false,
      isError: false,
      error: null,
    });

    renderWithRouter("3");

    expect(screen.queryByText("Premiered:")).not.toBeInTheDocument();
  });

  it("should render show summary", () => {
    renderWithRouter();

    expect(screen.getByText("A comedy about office life")).toBeInTheDocument();
  });

  it("should not render summary section when null", () => {
    mockUseShowDetails.mockReturnValue({
      data: mockShowMinimal,
      isLoading: false,
      isError: false,
      error: null,
    });

    renderWithRouter("3");

    expect(
      screen.queryByRole("heading", { name: /summary/i })
    ).not.toBeInTheDocument();
  });

  it("should render loading state", () => {
    mockUseShowDetails.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      error: null,
    });

    renderWithRouter();

    expect(document.querySelector(".animate-spin")).toBeInTheDocument();
  });

  it("should render not found when show is null", () => {
    mockUseShowDetails.mockReturnValue({
      data: null,
      isLoading: false,
      isError: false,
      error: null,
    });

    renderWithRouter();

    expect(screen.getByText("Show not found")).toBeInTheDocument();
  });

  it("should render back button", () => {
    renderWithRouter();

    expect(screen.getByRole("button", { name: /back/i })).toBeInTheDocument();
  });

  it("should navigate back when back button is clicked", async () => {
    renderWithRouter();

    await userEvent.click(screen.getByRole("button", { name: /back/i }));

    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  it("should render empty heart when not favorited", () => {
    renderWithRouter();

    expect(screen.getByText("♡")).toBeInTheDocument();
  });

  it("should render filled heart when favorited", () => {
    useFavoritesStore.setState({ favorites: [mockShow] });

    renderWithRouter();

    expect(screen.getByText("♥")).toBeInTheDocument();
  });

  it("should toggle favorite when heart button is clicked", async () => {
    renderWithRouter();

    await userEvent.click(
      screen.getByRole("button", { name: /add .* to favorites/i })
    );

    expect(useFavoritesStore.getState().favorites).toHaveLength(1);
  });

  it("should have breadcrumb navigation", () => {
    renderWithRouter();

    expect(
      screen.getByRole("navigation", { name: /breadcrumb/i })
    ).toBeInTheDocument();
  });

  it("should navigate to home when back button is clicked on not found state", async () => {
    mockUseShowDetails.mockReturnValue({
      data: null,
      isLoading: false,
      isError: false,
      error: null,
    });

    renderWithRouter();

    await userEvent.click(screen.getByRole("button", { name: /back/i }));

    expect(mockNavigate).toHaveBeenCalledWith("/");
  });

  it("should render TBA when schedule has days but no time", () => {
    const showNoTime: Show = {
      ...mockShow,
      schedule: { time: "", days: ["Thursday"] },
    };

    mockUseShowDetails.mockReturnValue({
      data: showNoTime,
      isLoading: false,
      isError: false,
      error: null,
    });

    renderWithRouter();

    expect(screen.getByText(/Thursday at TBA/)).toBeInTheDocument();
  });
});
