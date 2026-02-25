// import { pokemons } from "@/assets/constants";

import { usePokemons } from "@/lib/hooks";
import { useEffect } from "react";
import Pokemon from "./Pokemon";

type PokemonDataType = { name: string; url: string };

function Pokemons() {
  const { data: pokemons, isLoading, isError } = usePokemons();

  useEffect(() => {
    console.log(pokemons);
  }, [pokemons]);

  return (
    <div className="grid grid-cols-3 gap-4 px-10 w-full">
      {!isLoading &&
        !isError &&
        pokemons.map((pokemon: PokemonDataType) => (
          <Pokemon url={pokemon.url} key={pokemon.name} />
        ))}
    </div>
  );
}

export default Pokemons;
