import type { ShowSearchResult } from "../../schemas";
import ShowCard from "./ShowCard";

interface ShowListProps {
  results: ShowSearchResult[];
}

export const ShowList = ({ results }: ShowListProps) => {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {results.map((result) => (
        <li key={result.show.id}>
          <ShowCard show={result.show} />
        </li>
      ))}
    </ul>
  );
};
