import Header from "../../components/header/Header";
import PokemonCard from "../../components/pokemon-card/PokemonCard";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { usePaginationStore } from "../../store/usePaginationStore.ts";
import { useFavoriteFilterStore } from "../../store/useFavoriteFilterStore.ts";
import Pagination from "../pokemons-list/features/pagination/Pagination.tsx";
import {useFavoritePokemonsListQuery} from "../../hooks/pokemons/usePokemonQuery.ts";

const Favorites = () => {
    const { t } = useTranslation();
    const { currentPage, pageSize, setPage } = usePaginationStore();
    const [search, setSearch] = useState("");
    const { sortOrder, setSortOrder } = useFavoriteFilterStore();

    const { data: favoritePokemons = [], isLoading } = useFavoritePokemonsListQuery();

    const displayedPokemons = favoritePokemons
        .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
        .sort((a, b) => {
            switch (sortOrder) {
                case "id-asc": return a.id - b.id;
                case "id-desc": return b.id - a.id;
                case "name-asc": return a.name.localeCompare(b.name);
                case "name-desc": return b.name.localeCompare(a.name);
                default: return 0;
            }
        });


    const totalPages = Math.ceil(displayedPokemons.length / pageSize);
    const startIndex = (currentPage - 1) * pageSize;
    const paginatedPokemons = displayedPokemons.slice(startIndex, startIndex + pageSize);

    return (
        <>
            <Header />
            <div className="min-h-screen py-10 px-6 mt-15 theme-bg">
                <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
                    <h1 className="text-4xl font-extrabold tracking-wide drop-shadow-md theme-text">{t("favorites.title")}</h1>

                    <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                        <input
                            type="text"
                            placeholder={t("pokemon_list.search_placeholder")}
                            value={search}
                            onChange={e => { setSearch(e.target.value); setPage(1); }}
                            className="theme-input w-full sm:w-auto"
                        />
                        <select
                            value={sortOrder}
                            onChange={e => setSortOrder(e.target.value as any)}
                            className="theme-select w-full sm:w-auto"
                        >
                            <option value="id-asc">ID ↑</option>
                            <option value="id-desc">ID ↓</option>
                            <option value="name-asc">A → Z</option>
                            <option value="name-desc">Z → A</option>
                        </select>

                    </div>
                </div>

                {isLoading ? (
                    <div className="text-center py-16 theme-text">Loading...</div>
                ) : paginatedPokemons.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-10">
                            {paginatedPokemons.map(pokemon => (
                                <PokemonCard key={pokemon.id} id={pokemon.id.toString()} />
                            ))}
                        </div>
                        {displayedPokemons.length > pageSize && (
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={setPage}
                                siblingCount={1}
                            />
                        )}
                    </>
                ) : (
                    <div className="text-center py-16">
                        <h3 className="text-2xl font-bold theme-text">{t("favorites.text_empty")}</h3>
                    </div>
                )}
            </div>
        </>
    );
};

export default Favorites;
