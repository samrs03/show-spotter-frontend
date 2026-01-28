import { Link } from "react-router-dom";
import type { Show } from "../../schemas";
import { useFavorites } from "../../hooks";

interface ShowCardProps {
  show: Show;
}

const ShowCard = ({ show }: ShowCardProps) => {
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorited = isFavorite(show.id);

  const cleanSummary = show.summary
    ? show.summary.replace(/<[^>]*>/g, "")
    : "No summary available";

  return (
    <article className="bg-white rounded-lg shadow overflow-hidden flex flex-col h-full relative">
      <button
        onClick={() => toggleFavorite(show)}
        aria-label={
          favorited
            ? `Remove ${show.name} from favorites`
            : `Add ${show.name} to favorites`
        }
        className="absolute top-2 right-2 z-10 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
      >
        {favorited ? (
          <span className="text-red-500 text-xl">♥</span>
        ) : (
          <span className="text-gray-400 text-xl">♡</span>
        )}
      </button>

      <Link to={`/show/${show.id}`} className="block overflow-hidden">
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
