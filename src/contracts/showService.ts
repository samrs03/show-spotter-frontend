import type { ShowSearchResult } from "../schemas/show";

export interface IShowService {
  search(query: string): Promise<ShowSearchResult[]>;
}
