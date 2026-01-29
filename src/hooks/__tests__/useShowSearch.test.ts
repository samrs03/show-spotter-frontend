import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useShowSearch } from "../useShowSearch";
import { showService } from "../../services";
import type { ShowSearchResult } from "../../schemas";
import { createQueryWrapper } from "../../test/QueryWrapper";

vi.mock("../../services/showService");

const mockResults: ShowSearchResult[] = [
  {
    score: 0.95,
    show: {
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
  },
];

describe("useShowSearch", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should not fetch when query is empty", () => {
    const { result } = renderHook(() => useShowSearch(""), {
      wrapper: createQueryWrapper(),
    });

    expect(result.current.data).toBeUndefined();
    expect(showService.search).not.toHaveBeenCalled();
  });

  it("should fetch when query has value", async () => {
    vi.mocked(showService.search).mockResolvedValue(mockResults);

    const { result } = renderHook(() => useShowSearch("office"), {
      wrapper: createQueryWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(showService.search).toHaveBeenCalledWith("office");
    expect(result.current.data).toEqual(mockResults);
  });

  it("should return loading state while fetching", () => {
    vi.mocked(showService.search).mockImplementation(
      () => new Promise(() => {})
    );

    const { result } = renderHook(() => useShowSearch("office"), {
      wrapper: createQueryWrapper(),
    });

    expect(result.current.isLoading).toBe(true);
  });

  it("should handle error state", async () => {
    vi.mocked(showService.search).mockRejectedValue(new Error("Network error"));

    const { result } = renderHook(() => useShowSearch("office"), {
      wrapper: createQueryWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error?.message).toBe("Network error");
  });
});
