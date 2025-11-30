import type {
    EncounterLocation,
    Pokemon,
    PokemonCard,
    PokemonType,
    StatItem
} from "../../types/pokemon.type.ts";
import { useQuery } from "@tanstack/react-query";
import { PokemonService } from "../../services/pokemon/pokemon.service.ts";
import { useFavoritesStore } from "../../store/useFavoritesStore.ts";


export const usePokemonsQuery = () => {
    return useQuery<{ results: PokemonCard[]; count: number }>({
        queryKey: ["pokemons-all"],
        queryFn: () =>
            PokemonService.getPokemons(0, 2000).then(res => ({
                results: res.data.results.map((p: { name: string; url: string }) => {
                    return {
                        name: p.name.charAt(0).toUpperCase() + p.name.slice(1),
                        url: p.url,
                    } as PokemonCard;
                }),
                count: res.data.count,
            })),
    });
};


export const useOnePokemonQuery = (id: string) => {
    return useQuery<Pokemon>({
        queryKey: ['pokemons', id],
        queryFn: () =>
            PokemonService.getPokemon(id).then(res => {
                const data = res.data;

                const stats = data.stats.map((s: StatItem) => ({
                    name: s.stat.name,
                    value: s.base_stat
                }));

                const types = data.types.map((t: PokemonType) => t.type.name);

                return {
                    id: data.id,
                    name: data.name.charAt(0).toUpperCase() + data.name.slice(1),
                    abilities: data.abilities,
                    base_experience: data.base_experience,
                    height: data.height,
                    weight: data.weight,
                    photo: {
                        back_default: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/${data.id}.gif`
                    },
                    stats,
                    types,
                    location: undefined
                } as Pokemon;
            }),
        enabled: !!id
    });
};


export const usePokemonLocationQuery = (id: string) => {
    return useQuery<string[]>({
        queryKey: ['pokemons-locations', id],
        queryFn: () =>
            PokemonService.getPokemonEncounters(id).then(res =>
                res.data.map((loc: EncounterLocation) => loc.location_area.name.replace(/-/g, " "))
            ),
        enabled: !!id
    });
};

export const useFavoritePokemonsListQuery = () => {
    const { favorites } = useFavoritesStore();

    return useQuery<{ id: number; name: string }[]>({
        queryKey: ["favorite-pokemons-list", favorites],
        queryFn: () =>
            Promise.all(
                favorites.map(id =>
                    PokemonService.getPokemon(id).then(res => ({
                        id: res.data.id,
                        name: res.data.name.charAt(0).toUpperCase() + res.data.name.slice(1),
                    }))
                )
            ),
        enabled: favorites.length > 0
    });
};

