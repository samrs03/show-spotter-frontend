import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Pagination } from "../Pagination";

describe("Pagination", () => {
  const defaultProps = {
    currentPage: 1,
    onPrevious: vi.fn(),
    onNext: vi.fn(),
    isPreviousDisabled: false,
    isNextDisabled: false,
  };

  it("should render current page", () => {
    render(<Pagination {...defaultProps} currentPage={5} />);

    expect(screen.getByText("Page 5")).toBeInTheDocument();
  });

  it("should render previous and next buttons", () => {
    render(<Pagination {...defaultProps} />);

    expect(
      screen.getByRole("button", { name: /previous/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /next/i })).toBeInTheDocument();
  });

  it("should call onPrevious when previous button is clicked", async () => {
    const onPrevious = vi.fn();
    render(<Pagination {...defaultProps} onPrevious={onPrevious} />);

    await userEvent.click(screen.getByRole("button", { name: /previous/i }));

    expect(onPrevious).toHaveBeenCalledTimes(1);
  });

  it("should call onNext when next button is clicked", async () => {
    const onNext = vi.fn();
    render(<Pagination {...defaultProps} onNext={onNext} />);

    await userEvent.click(screen.getByRole("button", { name: /next/i }));

    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it("should disable previous button when isPreviousDisabled is true", () => {
    render(<Pagination {...defaultProps} isPreviousDisabled={true} />);

    expect(screen.getByRole("button", { name: /previous/i })).toBeDisabled();
  });

  it("should disable next button when isNextDisabled is true", () => {
    render(<Pagination {...defaultProps} isNextDisabled={true} />);

    expect(screen.getByRole("button", { name: /next/i })).toBeDisabled();
  });

  it("should not call onPrevious when button is disabled", async () => {
    const onPrevious = vi.fn();
    render(
      <Pagination
        {...defaultProps}
        onPrevious={onPrevious}
        isPreviousDisabled={true}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: /previous/i }));

    expect(onPrevious).not.toHaveBeenCalled();
  });

  it("should have correct aria-label for navigation", () => {
    render(<Pagination {...defaultProps} />);

    expect(
      screen.getByRole("navigation", { name: /pagination/i })
    ).toBeInTheDocument();
  });
});
