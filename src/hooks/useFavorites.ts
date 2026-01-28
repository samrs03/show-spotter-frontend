import { useFavoritesStore } from "../store/favoritesStore";
import type { Show } from "../schemas/show";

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
