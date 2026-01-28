import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { IFavoritesStore } from "../contracts";

export const useFavoritesStore = create<IFavoritesStore>()(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (show) =>
        set((state) => ({
          favorites: [...state.favorites, show],
        })),

      removeFavorite: (showId) =>
        set((state) => ({
          favorites: state.favorites.filter((show) => show.id !== showId),
        })),

      isFavorite: (showId) =>
        get().favorites.some((show) => show.id === showId),
    }),
    { name: "showspotter-favorites" }
  )
);
