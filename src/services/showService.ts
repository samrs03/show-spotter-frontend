import { httpClient } from "../adapters";
import { ShowSearchResponseSchema, type ShowSearchResult } from "../schemas";

export const showService = {
  async search(query: string): Promise<ShowSearchResult[]> {
    const data = await httpClient.get("/search/shows", {
      params: { q: query },
    });

    return ShowSearchResponseSchema.parse(data);
  },
};
