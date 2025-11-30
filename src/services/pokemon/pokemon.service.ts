import instance from "../api/interseptors.api.ts";
import {
    getPokemon,
    getPokemonEncounters,
    getPokemons, getType
} from "../../config/api.config.ts";


export const PokemonService = {
    getPokemons: (offset:number = 0,limit:number = 20) =>
        instance({
            url: getPokemons(offset,limit),
            method: "GET",
        }),
    getPokemon:(id:string) =>
        instance({
            url: getPokemon(id),
            method: "GET",
        }),
    getPokemonEncounters: (id:string) =>
        instance({
            url: getPokemonEncounters(id),
            method: "GET",
        }),
    getTypes: () =>
        instance({
            url: getType(),
            method: "GET"
        })
}