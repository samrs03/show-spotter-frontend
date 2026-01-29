import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeToggle } from "../ThemeToggle";
import { useThemeStore } from "../../../store";

describe("ThemeToggle", () => {
  beforeEach(() => {
    useThemeStore.setState({ theme: "light" });
    document.documentElement.classList.remove("dark");
  });

  it("should render moon icon when theme is light", () => {
    render(<ThemeToggle />);

    expect(screen.getByText("🌙")).toBeInTheDocument();
  });

  it("should render sun icon when theme is dark", () => {
    useThemeStore.setState({ theme: "dark" });

    render(<ThemeToggle />);

    expect(screen.getByText("☀️")).toBeInTheDocument();
  });

  it("should have correct aria-label for light mode", () => {
    render(<ThemeToggle />);

    expect(
      screen.getByRole("button", { name: /switch to dark mode/i })
    ).toBeInTheDocument();
  });

  it("should have correct aria-label for dark mode", () => {
    useThemeStore.setState({ theme: "dark" });

    render(<ThemeToggle />);

    expect(
      screen.getByRole("button", { name: /switch to light mode/i })
    ).toBeInTheDocument();
  });

  it("should toggle theme when clicked", async () => {
    render(<ThemeToggle />);

    await userEvent.click(screen.getByRole("button"));

    expect(useThemeStore.getState().theme).toBe("dark");
  });

  it("should toggle back to light when clicked twice", async () => {
    render(<ThemeToggle />);

    await userEvent.click(screen.getByRole("button"));
    await userEvent.click(screen.getByRole("button"));

    expect(useThemeStore.getState().theme).toBe("light");
  });
});
