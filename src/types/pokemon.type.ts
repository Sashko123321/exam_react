
export interface Sprites{
    back_default:string | null;
}
export interface Ability{
    ability:{
        name:string;
        url:string;
    },
    is_hidden:boolean;
    slot:number;

}

export interface Pokemon {
    id: number;
    name: string;
    abilities: Ability[];
    base_experience: number;
    height: number;
    weight: number;
    photo: Sprites;
    stats: {
        name: string;
        value: number;
    }[];
    types: string[];
    locations?: Location;

}


export interface PokemonCard {
    name: string;
    url: string;
}
export interface Location{
    location:string[];
}
export interface EncounterLocation{
    location_area:{
        name: string;
        url: string;
    }
}
export interface StatItem {
    base_stat: number;
    stat: {
        name: string;
        url: string;
    };
}

export interface PokemonType {
    slot: number;
    type: {
        name: string;
        url: string;
    };
}

