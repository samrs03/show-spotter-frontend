import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { Loader } from "..";

describe("Loader", () => {
  it("should render spinner", () => {
    render(<Loader />);

    const spinner = document.querySelector(".animate-spin");
    expect(spinner).toBeInTheDocument();
  });

  it("should be centered on screen", () => {
    render(<Loader />);

    const container = document.querySelector(".min-h-screen");
    expect(container).toBeInTheDocument();
    expect(container).toHaveClass("flex", "items-center", "justify-center");
  });
});
