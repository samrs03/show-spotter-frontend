import { describe, it, expect, vi, beforeEach } from "vitest";
import { showService } from "../showService";
import { httpClient } from "../../adapters";

vi.mock("../../adapters/httpClient");

const mockApiResponse = [
  {
    score: 0.95,
    show: {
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
    },
  },
];

const mockShowResponse = {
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

describe("showService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("search", () => {
    it("should call httpClient with correct endpoint", async () => {
      vi.mocked(httpClient.get).mockResolvedValue(mockApiResponse);

      await showService.search("office");

      expect(httpClient.get).toHaveBeenCalledWith("/search/shows", {
        params: { q: "office" },
      });
    });

    it("should return parsed results", async () => {
      vi.mocked(httpClient.get).mockResolvedValue(mockApiResponse);

      const result = await showService.search("office");

      expect(result).toHaveLength(1);
      expect(result[0].show.name).toBe("The Office");
    });

    it("should validate response with Zod schema", async () => {
      const invalidResponse = [{ invalid: "data" }];
      vi.mocked(httpClient.get).mockResolvedValue(invalidResponse);

      await expect(showService.search("office")).rejects.toThrow();
    });

    it("should handle empty results", async () => {
      vi.mocked(httpClient.get).mockResolvedValue([]);

      const result = await showService.search("nonexistent");

      expect(result).toEqual([]);
    });
  });

  describe("getById", () => {
    it("should call httpClient with correct endpoint", async () => {
      vi.mocked(httpClient.get).mockResolvedValue(mockShowResponse);

      await showService.getById(1);

      expect(httpClient.get).toHaveBeenCalledWith("/shows/1");
    });

    it("should return parsed show", async () => {
      vi.mocked(httpClient.get).mockResolvedValue(mockShowResponse);

      const result = await showService.getById(1);

      expect(result.id).toBe(1);
      expect(result.name).toBe("The Office");
    });

    it("should validate response with Zod schema", async () => {
      const invalidResponse = { invalid: "data" };
      vi.mocked(httpClient.get).mockResolvedValue(invalidResponse);

      await expect(showService.getById(1)).rejects.toThrow();
    });
  });
});
