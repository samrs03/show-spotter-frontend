import { useQuery } from "@tanstack/react-query";
import { showService } from "../services";

export const useShowDetails = (id: number) => {
  return useQuery({
    queryKey: ["shows", "details", id],
    queryFn: () => showService.getById(id),
    enabled: id > 0,
  });
};
