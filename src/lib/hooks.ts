import { useQuery } from "@tanstack/react-query";
import { getPokemon, getPokemons } from "./api";
import type { PokemonInstanceType } from "@/assets/constants";

export const usePokemons = () => {
  return useQuery({
    queryKey: ["pokemons"],
    queryFn: async () => {
      const pokemons = await getPokemons()
        .then((data) => data.json())
        .then((data) => data.results);
      return pokemons;
    },
  });
};

export const usePokemon = (url: string) => {
  return useQuery({
    queryKey: ["pokemon", url],
    queryFn: async () => {
      const pokemon = await getPokemon(url)
        .then((data) => data.json())
        .then((data) => {
          const {
            name,
            id,
            types,
            sprites: { front_default: img },
          } = data;
          console.log({ name, id, types, img });
          return {
            name,
            id,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            types: types.map((t: any) => t.type.name),
            img,
          } as PokemonInstanceType;
        });
      return pokemon;
    },
  });
};
