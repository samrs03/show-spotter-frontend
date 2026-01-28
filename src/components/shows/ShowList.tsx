import type { Show } from "../../schemas";
import { ShowCard } from "./ShowCard";

interface ShowListProps {
  shows: Show[];
}

export const ShowList = ({ shows }: ShowListProps) => {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {shows.map((show) => (
        <li key={show.id}>
          <ShowCard show={show} />
        </li>
      ))}
    </ul>
  );
};
