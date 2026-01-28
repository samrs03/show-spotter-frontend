import type { Show } from "../schemas";

export interface IFavoritesStore {
  favorites: Show[];
  addFavorite: (show: Show) => void;
  removeFavorite: (showId: number) => void;
  isFavorite: (showId: number) => boolean;
}
