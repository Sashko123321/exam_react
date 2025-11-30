import { create } from "zustand";

const FAVORITES_KEY = "favorites";

interface FavoritesState {
    favorites: string[];
    toggleFavorite: (id: string) => void;
    isFavorite: (id: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
    favorites:
        JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]") || [],

    toggleFavorite: (id: string) => {
        const { favorites } = get();

        const updated = favorites.includes(id)
            ? favorites.filter(f => f !== id)
            : [...favorites, id];

        localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));

        set({ favorites: updated });
    },

    isFavorite: (id: string) => {
        return get().favorites.includes(id);
    }
}));
