import { useQuery } from "@tanstack/react-query";
import { getPokemon, getPokemons, getTypes } from "./api";
// import { useRef } from "react";
import { useEffect, useState } from "react";
import type { FiltersType, PokemonInstanceType } from "./types";

export const usePokemons = (filters: FiltersType) => {
  return useQuery({
    queryKey: ["pokemons", filters],
    queryFn: async () => {
      return await getPokemons(filters);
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

export const useTypes = () => {
  return useQuery({
    queryKey: ["types"],
    queryFn: async () => {
      return await getTypes()
        .then((data) => data.json())
        .then((data) => data.results);
    },
  });
};

export const usePokemonsPerType = () => {
  return useQuery({
    queryKey: ["pokemons", "type"],
  });
};

// useDebounce
export function useDebounceSearch(value: string): string {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(value);
    }, 400);

    return () => clearTimeout(timer);
  }, [value]);

  return debounced;
}
