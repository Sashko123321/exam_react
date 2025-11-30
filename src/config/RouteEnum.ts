
export const RouteEnum = {
    MAIN: '/',
    POKEMONS: '/pokemons',
    POKEMON: '/pokemon/:id',
    FAVORITES: '/favorites',

}

export type RouteEnum =  typeof RouteEnum[keyof typeof RouteEnum];