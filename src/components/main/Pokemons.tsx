import { usePokemons } from "@/lib/hooks";
import { useEffect } from "react";
import Pokemon from "./Pokemon";
import type { FiltersType, PokemonDataType } from "@/lib/types";

type PokemonsComponentType = {
  filters: FiltersType;
};

function Pokemons({ filters }: PokemonsComponentType) {
  const { data: pokemons, isLoading, isError } = usePokemons(filters);

  console.log(filters);

  useEffect(() => {
    console.log(pokemons);
  }, [pokemons]);

  return (
    <div className="grid grid-cols-3 gap-4 px-10 w-full">
      {!isLoading &&
        !isError &&
        pokemons &&
        pokemons.map((pokemon: PokemonDataType) => (
          <Pokemon url={pokemon.url} key={pokemon.name} />
        ))}
    </div>
  );
}

export default Pokemons;
