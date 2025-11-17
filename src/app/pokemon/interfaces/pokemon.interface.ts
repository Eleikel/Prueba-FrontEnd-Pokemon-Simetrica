export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Result[];
}

export interface Result {
  name: string;
  url: string;
}

export interface PokemonDetail {
  base_experience: number;
  height: number;
  id: number;
  is_default: boolean;
  location_area_encounters: string;
  name: string;
  order: number;
  past_types: any[];
  sprites: Sprites;
  weight: number;
  types: Type[];
  abilities: Ability[];
  stats: Stat[];
}

export interface Sprites {
  front_default: string;
  front_female: null;
  animated?: Sprites;
  [k: string]: any;
}

export interface Type {
  slot: number;
  type: Species;
}

export interface Species {
  name: string;
  url: string;
}

export interface Ability {
  ability: Species | null;
  is_hidden: boolean;
  slot: number;
}

export interface Stat {
  base_stat: number;
  effort: number;
  stat: Species;
}
