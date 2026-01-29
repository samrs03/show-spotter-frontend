import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { Layout } from "../Layout";
import { useThemeStore } from "../../../store/themeStore";

const renderWithRouter = (initialRoute: string = "/") => {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<div>Home Content</div>} />
          <Route path="favorites" element={<div>Favorites Content</div>} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
};

describe("Layout", () => {
  beforeEach(() => {
    useThemeStore.setState({ theme: "light" });
    document.documentElement.classList.remove("dark");
  });

  it("should render header with logo", () => {
    renderWithRouter();

    expect(screen.getByText("ShowSpotter")).toBeInTheDocument();
  });

  it("should render navigation links", () => {
    renderWithRouter();

    expect(screen.getByRole("link", { name: /search/i })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /favorites/i })
    ).toBeInTheDocument();
  });

  it("should render theme toggle", () => {
    renderWithRouter();

    expect(
      screen.getByRole("button", { name: /switch to dark mode/i })
    ).toBeInTheDocument();
  });

  it("should render main navigation with aria-label", () => {
    renderWithRouter();

    expect(
      screen.getByRole("navigation", { name: /main navigation/i })
    ).toBeInTheDocument();
  });

  it("should render outlet content", () => {
    renderWithRouter("/");

    expect(screen.getByText("Home Content")).toBeInTheDocument();
  });

  it("should render favorites content when on favorites route", () => {
    renderWithRouter("/favorites");

    expect(screen.getByText("Favorites Content")).toBeInTheDocument();
  });

  it("should have logo link to home", () => {
    renderWithRouter();

    const logoLink = screen.getByRole("link", { name: /showspotter/i });
    expect(logoLink).toHaveAttribute("href", "/");
  });

  it("should have search link to home", () => {
    renderWithRouter();

    const searchLink = screen.getByRole("link", { name: /search/i });
    expect(searchLink).toHaveAttribute("href", "/");
  });

  it("should have favorites link to favorites page", () => {
    renderWithRouter();

    const favoritesLink = screen.getByRole("link", { name: /favorites/i });
    expect(favoritesLink).toHaveAttribute("href", "/favorites");
  });
});
