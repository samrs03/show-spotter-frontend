import { useFavoritesStore } from "../store";
import type { Show } from "../schemas";

export const useFavorites = () => {
  const { favorites, addFavorite, removeFavorite, isFavorite } =
    useFavoritesStore();

  const toggleFavorite = (show: Show) => {
    if (isFavorite(show.id)) {
      removeFavorite(show.id);
    } else {
      addFavorite(show);
    }
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite,
  };
};
