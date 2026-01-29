import { useNavigate } from "react-router-dom";
import { useFavorites } from "../hooks";
import { ShowList } from "../components";

export const FavoritesPage = () => {
  const { favorites } = useFavorites();
  const navigate = useNavigate();

  return (
    <section aria-labelledby="favorites-title">
      <nav aria-label="Breadcrumb">
        <button
          onClick={() => navigate(-1)}
          className="text-blue-600 hover:underline mb-4 inline-block"
        >
          ← Back
        </button>
      </nav>

      <h1 id="favorites-title" className="text-2xl font-bold mb-8">
        My Favorites
      </h1>

      {favorites.length > 0 ? (
        <ShowList shows={favorites} />
      ) : (
        <p>No favorites yet. Start adding some!</p>
      )}
    </section>
  );
};
