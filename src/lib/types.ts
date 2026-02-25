import type { typeColors } from "./constants";

export type FiltersType = {
  search: string | undefined;
  selected: string[] | undefined;
};

export type PokemonColorsType = keyof typeof typeColors;

export type PokemonInstanceType = {
  name: string;
  id: number;
  types: PokemonColorsType[];
  img: string;
};

export type PokemonDataType = { name: string; url: string };
