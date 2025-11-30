export const SERVER_URL = import.meta.env.VITE_SERVER_URL;
export const API_URL = `${SERVER_URL}/api/v2`

//Отримання списку з 20 силками на покемонів
export const getPokemons = (offset:number, limint:number) => `/pokemon?offset=${offset}&limit=${limint}`

//Отримання одного покемона
export const getPokemon = (id:string) => `/pokemon/${id}`

//Отримання місцця знаходження:
export const getPokemonEncounters = (id:string) => `/pokemon/${id}/encounters`  // в середині може бути пусто []


export const getType = () => `/type`