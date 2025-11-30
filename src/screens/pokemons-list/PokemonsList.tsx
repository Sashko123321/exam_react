import { usePokemonsQuery } from "../../hooks/pokemons/usePokemonQuery.ts";
import PokemonCard from "../../components/pokemon-card/PokemonCard.tsx";
import Header from "../../components/header/Header.tsx";
import { useTranslation } from "react-i18next";
import { usePaginationStore } from "../../store/usePaginationStore.ts";
import Pagination from "./features/pagination/Pagination.tsx";
import { usePokemonFilterStore } from "../../store/usePokemonFilterStore.ts";

const PokemonsList = () => {
    const { t } = useTranslation();
    const { currentPage, pageSize, setPage } = usePaginationStore();
    const { search, sortOrder, setSearch, setSortOrder } = usePokemonFilterStore();

    const { data, isLoading } = usePokemonsQuery();

    if (isLoading) return <div className="flex justify-center items-center min-h-screen theme-bg"><div className="theme-spinner" /></div>;

    const filtered = data?.results.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.url.split("/").slice(-2, -1)[0].includes(search)
    ) ?? [];

    const sorted = [...filtered].sort((a, b) => {
        const aId = parseInt(a.url.split("/").slice(-2, -1)[0]);
        const bId = parseInt(b.url.split("/").slice(-2, -1)[0]);
        switch (sortOrder) {
            case "id-asc": return aId - bId;
            case "id-desc": return bId - aId;
            case "name-asc": return a.name.localeCompare(b.name);
            case "name-desc": return b.name.localeCompare(a.name);
            default: return 0;
        }
    });

    const totalPages = Math.ceil(sorted.length / pageSize);
    const startIndex = (currentPage - 1) * pageSize;
    const paginated = sorted.slice(startIndex, startIndex + pageSize);

    return (
        <>
            <Header />
            <main className="min-h-screen w-full py-10 px-6 mt-15 theme-bg theme-text">
                <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
                    <h1 className="text-4xl font-extrabold">{t("pokemon_list.title")}</h1>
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

                {paginated.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-10">
                            {paginated.map(p => {
                                const id = p.url.split("/").slice(-2, -1)[0];
                                return <PokemonCard key={id} id={id} />;
                            })}
                        </div>
                        {filtered.length > pageSize && (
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
                        <h3 className="text-2xl font-bold">{t("pokemon_list.text_error_1")}</h3>
                        <p className="opacity-60">{t("pokemon_list.text_error_2")}</p>
                    </div>
                )}
            </main>
        </>
    );
};


export default PokemonsList;
