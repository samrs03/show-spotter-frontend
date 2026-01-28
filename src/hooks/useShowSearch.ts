import { useQuery } from "@tanstack/react-query";
import { showService } from "../services";

export const useShowSearch = (query: string) => {
  return useQuery({
    queryKey: ["shows", "search", query],
    queryFn: () => showService.search(query),
    enabled: query.length > 0,
  });
};
