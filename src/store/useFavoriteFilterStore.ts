// store/useFavoriteFilterStore.ts
import { create } from "zustand";

interface FavoriteFilterState {
    sortOrder: "id-asc" | "id-desc" | "name-asc" | "name-desc";
    selectedType: string;
    setSortOrder: (value: FavoriteFilterState["sortOrder"]) => void;
    setSelectedType: (value: string) => void;
}

export const useFavoriteFilterStore = create<FavoriteFilterState>((set) => ({
    sortOrder: "id-asc",
    selectedType: "all",
    setSortOrder: (value) => set({ sortOrder: value }),
    setSelectedType: (value) => set({ selectedType: value }),
}));
