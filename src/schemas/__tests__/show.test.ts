import { describe, it, expect } from "vitest";
import { ShowSchema, ShowSearchResultSchema } from "../show";

describe("ShowSchema", () => {
  it("should validate a valid show", () => {
    const validShow = {
      id: 1,
      name: "The Office",
      summary: "<p>A comedy series</p>",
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

    const result = ShowSchema.safeParse(validShow);
    expect(result.success).toBe(true);
  });

  it("should validate a show with nullable fields", () => {
    const showWithNulls = {
      id: 2,
      name: "New Show",
      summary: null,
      genres: [],
      rating: { average: null },
      image: null,
      schedule: { time: "", days: [] },
      network: null,
      premiered: null,
      ended: null,
      status: "Running",
    };

    const result = ShowSchema.safeParse(showWithNulls);
    expect(result.success).toBe(true);
  });

  it("should reject invalid show", () => {
    const invalidShow = {
      id: "not-a-number",
      name: 123,
    };

    const result = ShowSchema.safeParse(invalidShow);
    expect(result.success).toBe(false);
  });
});

describe("ShowSearchResultSchema", () => {
  it("should validate search result with score and show", () => {
    const searchResult = {
      score: 0.95,
      show: {
        id: 1,
        name: "The Office",
        summary: null,
        genres: [],
        rating: { average: 8.5 },
        image: null,
        schedule: { time: "", days: [] },
        network: null,
        premiered: null,
        ended: null,
        status: "Ended",
      },
    };

    const result = ShowSearchResultSchema.safeParse(searchResult);
    expect(result.success).toBe(true);
  });
});
