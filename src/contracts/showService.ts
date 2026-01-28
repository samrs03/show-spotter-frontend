import type { Show, ShowSearchResult } from "../schemas";

export interface IShowService {
  search(query: string): Promise<ShowSearchResult[]>;
  getById(id: number): Promise<Show>;
}
