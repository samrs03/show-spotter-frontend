import { httpClient } from "../adapters";
import {
  ShowSchema,
  ShowSearchResponseSchema,
  type Show,
  type ShowSearchResult,
} from "../schemas";

export const showService = {
  async search(query: string): Promise<ShowSearchResult[]> {
    const data = await httpClient.get("/search/shows", {
      params: { q: query },
    });

    return ShowSearchResponseSchema.parse(data);
  },
  async getById(id: number): Promise<Show> {
    const data = await httpClient.get(`/shows/${id}`);
    return ShowSchema.parse(data);
  },
};
