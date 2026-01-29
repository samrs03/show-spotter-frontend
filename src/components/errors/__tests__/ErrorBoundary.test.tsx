import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ErrorBoundary, ErrorFallback } from "../ErrorBoundary";

// Suppress console.error for error boundary tests
beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

// Component that throws an error
const ThrowError = ({
  shouldThrow,
  error,
}: {
  shouldThrow: boolean;
  error?: unknown;
}) => {
  if (shouldThrow) {
    throw error ?? new Error("Test error message");
  }
  return <div>No error</div>;
};

describe("ErrorFallback", () => {
  const defaultProps = {
    error: new Error("Test error"),
    resetErrorBoundary: vi.fn(),
  };

  it("should render error message from Error object", () => {
    render(
      <ErrorFallback {...defaultProps} error={new Error("Custom error")} />
    );

    expect(screen.getByText("Custom error")).toBeInTheDocument();
  });

  it("should render fallback message for non-Error objects", () => {
    render(<ErrorFallback {...defaultProps} error="string error" />);

    expect(
      screen.getByText("An unexpected error occurred")
    ).toBeInTheDocument();
  });

  it("should render Something went wrong title", () => {
    render(<ErrorFallback {...defaultProps} />);

    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("should render try again button", () => {
    render(<ErrorFallback {...defaultProps} />);

    expect(
      screen.getByRole("button", { name: /try again/i })
    ).toBeInTheDocument();
  });

  it("should call resetErrorBoundary when try again is clicked", async () => {
    const resetMock = vi.fn();
    render(<ErrorFallback {...defaultProps} resetErrorBoundary={resetMock} />);

    await userEvent.click(screen.getByRole("button", { name: /try again/i }));

    expect(resetMock).toHaveBeenCalledTimes(1);
  });

  it("should have alert role for accessibility", () => {
    render(<ErrorFallback {...defaultProps} />);

    expect(screen.getByRole("alert")).toBeInTheDocument();
  });
});

describe("ErrorBoundary", () => {
  it("should render children when no error", () => {
    render(
      <ErrorBoundary>
        <div>Child content</div>
      </ErrorBoundary>
    );

    expect(screen.getByText("Child content")).toBeInTheDocument();
  });

  it("should render error fallback when error occurs", () => {
    render(
      <ErrorBoundary>
        <ThrowError shouldThrow={true} />
      </ErrorBoundary>
    );

    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("should display error message", () => {
    render(
      <ErrorBoundary>
        <ThrowError shouldThrow={true} />
      </ErrorBoundary>
    );

    expect(screen.getByText("Test error message")).toBeInTheDocument();
  });

  it("should display fallback message for non-Error objects", () => {
    render(
      <ErrorBoundary>
        <ThrowError shouldThrow={true} error="string error" />
      </ErrorBoundary>
    );

    expect(
      screen.getByText("An unexpected error occurred")
    ).toBeInTheDocument();
  });

  it("should call window.location.reload when onReset is triggered", async () => {
    const reloadMock = vi.fn();
    Object.defineProperty(window, "location", {
      value: { reload: reloadMock },
      writable: true,
      configurable: true,
    });

    render(
      <ErrorBoundary>
        <ThrowError shouldThrow={true} />
      </ErrorBoundary>
    );

    await userEvent.click(screen.getByRole("button", { name: /try again/i }));

    expect(reloadMock).toHaveBeenCalled();
  });
});

describe("RouteErrorBoundary", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it("should render error message from Error object", async () => {
    vi.doMock("react-router-dom", () => ({
      useRouteError: () => new Error("Route error message"),
    }));

    const { RouteErrorBoundary } = await import("../ErrorBoundary");
    render(<RouteErrorBoundary />);

    expect(screen.getByText("Route error message")).toBeInTheDocument();
  });

  it("should render fallback message for non-Error objects", async () => {
    vi.doMock("react-router-dom", () => ({
      useRouteError: () => "string error",
    }));

    const { RouteErrorBoundary } = await import("../ErrorBoundary");
    render(<RouteErrorBoundary />);

    expect(
      screen.getByText("An unexpected error occurred")
    ).toBeInTheDocument();
  });

  it("should render Something went wrong title", async () => {
    vi.doMock("react-router-dom", () => ({
      useRouteError: () => new Error("Test"),
    }));

    const { RouteErrorBoundary } = await import("../ErrorBoundary");
    render(<RouteErrorBoundary />);

    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("should render try again button", async () => {
    vi.doMock("react-router-dom", () => ({
      useRouteError: () => new Error("Test"),
    }));

    const { RouteErrorBoundary } = await import("../ErrorBoundary");
    render(<RouteErrorBoundary />);

    expect(
      screen.getByRole("button", { name: /try again/i })
    ).toBeInTheDocument();
  });

  it("should have alert role for accessibility", async () => {
    vi.doMock("react-router-dom", () => ({
      useRouteError: () => new Error("Test"),
    }));

    const { RouteErrorBoundary } = await import("../ErrorBoundary");
    render(<RouteErrorBoundary />);

    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("should call window.location.reload when try again is clicked", async () => {
    vi.doMock("react-router-dom", () => ({
      useRouteError: () => new Error("Test"),
    }));

    const reloadMock = vi.fn();
    Object.defineProperty(window, "location", {
      value: { reload: reloadMock },
      writable: true,
      configurable: true,
    });

    const { RouteErrorBoundary } = await import("../ErrorBoundary");
    render(<RouteErrorBoundary />);

    await userEvent.click(screen.getByRole("button", { name: /try again/i }));

    expect(reloadMock).toHaveBeenCalled();
  });
});
