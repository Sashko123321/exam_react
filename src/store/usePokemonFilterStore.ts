import { create } from "zustand";

interface PokemonFilterState {
    search: string;
    sortOrder: "id-asc" | "id-desc" | "name-asc" | "name-desc";
    selectedType: string;
    setSearch: (value: string) => void;
    setSortOrder: (value: PokemonFilterState["sortOrder"]) => void;
    setSelectedType: (value: string) => void;
    reset: () => void;
}

export const usePokemonFilterStore = create<PokemonFilterState>((set) => ({
    search: "",
    sortOrder: "id-asc",
    selectedType: "all",
    setSearch: (value) => set({ search: value }),
    setSortOrder: (value) => set({ sortOrder: value }),
    setSelectedType: (value) => set({ selectedType: value }),
    reset: () => set({ search: "", sortOrder: "id-asc", selectedType: "all" }),
}));
