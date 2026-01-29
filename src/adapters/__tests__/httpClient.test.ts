import { describe, it, expect, vi, beforeEach } from "vitest";
import axios from "axios";

vi.mock("axios");

const mockAxiosInstance = {
  get: vi.fn(),
};

describe("httpClient", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(axios.create).mockReturnValue(mockAxiosInstance as any);
  });

  describe("get", () => {
    it("should call axios get with url", async () => {
      mockAxiosInstance.get.mockResolvedValue({ data: { id: 1 } });

      vi.resetModules();
      const { httpClient: freshClient } = await import("../httpClient");

      await freshClient.get("/test");

      expect(mockAxiosInstance.get).toHaveBeenCalledWith("/test", undefined);
    });

    it("should call axios get with url and options", async () => {
      mockAxiosInstance.get.mockResolvedValue({ data: { id: 1 } });

      vi.resetModules();
      const { httpClient: freshClient } = await import("../httpClient");

      await freshClient.get("/test", { params: { q: "query" } });

      expect(mockAxiosInstance.get).toHaveBeenCalledWith("/test", {
        params: { q: "query" },
      });
    });

    it("should return response data", async () => {
      const mockData = { id: 1, name: "Test" };
      mockAxiosInstance.get.mockResolvedValue({ data: mockData });

      vi.resetModules();
      const { httpClient: freshClient } = await import("../httpClient");

      const result = await freshClient.get("/test");

      expect(result).toEqual(mockData);
    });

    it("should propagate errors", async () => {
      mockAxiosInstance.get.mockRejectedValue(new Error("Network error"));

      vi.resetModules();
      const { httpClient: freshClient } = await import("../httpClient");

      await expect(freshClient.get("/test")).rejects.toThrow("Network error");
    });
  });
});
