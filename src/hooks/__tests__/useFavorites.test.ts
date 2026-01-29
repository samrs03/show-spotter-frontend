import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useFavorites } from "../useFavorites";
import { useFavoritesStore } from "../../store";
import type { Show } from "../../schemas";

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

const mockShow2: Show = {
  ...mockShow,
  id: 2,
  name: "Breaking Bad",
};

describe("useFavorites", () => {
  beforeEach(() => {
    useFavoritesStore.setState({ favorites: [] });
  });

  it("should return empty favorites initially", () => {
    const { result } = renderHook(() => useFavorites());

    expect(result.current.favorites).toEqual([]);
  });

  it("should add a show to favorites with toggleFavorite", () => {
    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(mockShow);
    });

    expect(result.current.favorites).toHaveLength(1);
    expect(result.current.favorites[0].id).toBe(1);
  });

  it("should remove a show from favorites with toggleFavorite", () => {
    useFavoritesStore.setState({ favorites: [mockShow] });

    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(mockShow);
    });

    expect(result.current.favorites).toHaveLength(0);
  });

  it("should return true for isFavorite when show is in favorites", () => {
    useFavoritesStore.setState({ favorites: [mockShow] });

    const { result } = renderHook(() => useFavorites());

    expect(result.current.isFavorite(1)).toBe(true);
  });

  it("should return false for isFavorite when show is not in favorites", () => {
    const { result } = renderHook(() => useFavorites());

    expect(result.current.isFavorite(1)).toBe(false);
  });

  it("should handle multiple favorites", () => {
    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(mockShow);
      result.current.toggleFavorite(mockShow2);
    });

    expect(result.current.favorites).toHaveLength(2);
    expect(result.current.isFavorite(1)).toBe(true);
    expect(result.current.isFavorite(2)).toBe(true);
  });

  it("should only remove the toggled show", () => {
    useFavoritesStore.setState({ favorites: [mockShow, mockShow2] });

    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(mockShow);
    });

    expect(result.current.favorites).toHaveLength(1);
    expect(result.current.isFavorite(1)).toBe(false);
    expect(result.current.isFavorite(2)).toBe(true);
  });
});
