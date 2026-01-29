import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useShowDetails } from "../useShowDetails";
import { showService } from "../../services";
import { createQueryWrapper } from "../../test/QueryWrapper";
import type { Show } from "../../schemas";

vi.mock("../../services/showService");

const mockShow: Show = {
  id: 1,
  name: "The Office",
  summary: "<p>A comedy</p>",
  genres: ["Comedy"],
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

describe("useShowDetails", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should not fetch when id is 0", () => {
    const { result } = renderHook(() => useShowDetails(0), {
      wrapper: createQueryWrapper(),
    });

    expect(result.current.data).toBeUndefined();
    expect(showService.getById).not.toHaveBeenCalled();
  });

  it("should not fetch when id is negative", () => {
    const { result } = renderHook(() => useShowDetails(-1), {
      wrapper: createQueryWrapper(),
    });

    expect(result.current.data).toBeUndefined();
    expect(showService.getById).not.toHaveBeenCalled();
  });

  it("should fetch when id is valid", async () => {
    vi.mocked(showService.getById).mockResolvedValue(mockShow);

    const { result } = renderHook(() => useShowDetails(1), {
      wrapper: createQueryWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(showService.getById).toHaveBeenCalledWith(1);
    expect(result.current.data).toEqual(mockShow);
  });

  it("should return loading state while fetching", () => {
    vi.mocked(showService.getById).mockImplementation(
      () => new Promise(() => {})
    );

    const { result } = renderHook(() => useShowDetails(1), {
      wrapper: createQueryWrapper(),
    });

    expect(result.current.isLoading).toBe(true);
  });

  it("should handle error state", async () => {
    vi.mocked(showService.getById).mockRejectedValue(
      new Error("Show not found")
    );

    const { result } = renderHook(() => useShowDetails(1), {
      wrapper: createQueryWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error?.message).toBe("Show not found");
  });
});
