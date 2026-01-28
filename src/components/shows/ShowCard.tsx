import { Link } from "react-router-dom";
import type { Show } from "../../schemas/show";

interface ShowCardProps {
  show: Show;
}

const ShowCard = ({ show }: ShowCardProps) => {
  const cleanSummary = show.summary
    ? show.summary.replace(/<[^>]*>/g, "")
    : "No summary available";

  return (
    <article className="bg-white rounded-lg shadow overflow-hidden flex flex-col h-full">
      <Link to={`/show/${show.id}`} className="block">
        {show.image ? (
          <img
            src={show.image.medium}
            alt={`${show.name} poster`}
            className="w-full aspect-[2/3] object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div className="w-full aspect-[2/3] bg-gray-200 flex items-center justify-center">
            <span className="text-gray-500">No image</span>
          </div>
        )}
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <Link to={`/show/${show.id}`}>
          <h3 className="font-semibold text-lg hover:text-blue-600 line-clamp-1">
            {show.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-600 mt-1 line-clamp-1">
          {show.genres.length > 0 ? show.genres.join(", ") : "No genres"}
        </p>
        <p className="text-sm text-gray-600 mt-1">
          Rating: {show.rating.average ?? "N/A"}
        </p>
        <p className="text-sm text-gray-500 mt-2 line-clamp-3">
          {cleanSummary}
        </p>
      </div>
    </article>
  );
};

export default ShowCard;
