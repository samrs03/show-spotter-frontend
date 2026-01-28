import { useFavorites } from "../hooks";
import { ShowList } from "../components";

export const FavoritesPage = () => {
  const { favorites } = useFavorites();

  return (
    <section aria-labelledby="favorites-title">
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
