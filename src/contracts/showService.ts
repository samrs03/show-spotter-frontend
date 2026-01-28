import type { ShowSearchResult } from "../schemas";

export interface IShowService {
  search(query: string): Promise<ShowSearchResult[]>;
}
