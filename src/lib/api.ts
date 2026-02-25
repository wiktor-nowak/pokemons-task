import type { FiltersType, PokemonDataType } from "./types";

const LIMIT = 12;

export async function getPokemons(filters: FiltersType) {
  console.log(filters);
  console.log(filters.selected);
  let resrrrrr: PokemonDataType[] = [];
  if (filters.selected) {
    const result: PokemonDataType[] = [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    function myTypesHandler(res: any) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      res.pokemon.map((p: any) => {
        result.push(p.pokemon as PokemonDataType);
      });
    }
    const requests = filters.selected.map((type) =>
      fetch(`https://pokeapi.co/api/v2/type/${type}`).then((data) =>
        data.json(),
      ),
    );
    await Promise.all(requests).then((results) => {
      results.forEach(myTypesHandler);
    });
    resrrrrr = result.reduce<typeof result>((acc, poke) => {
      if (!acc.find((p) => p.name === poke.name)) {
        acc.push(poke);
      }
      return acc;
    }, []);
  } else {
    console.log("x");
    resrrrrr = await fetch(`https://pokeapi.co/api/v2/pokemon/`)
      .then((data) => data.json())
      .then((data) => data.results);
  }

  const searchWord = filters.search;

  if (searchWord) {
    resrrrrr = resrrrrr.filter((poke) => poke.name.includes(searchWord));
  }

  return resrrrrr;
}

export async function getPokemon(url: string) {
  return await fetch(url);
}

export async function getTypes() {
  return await fetch(`https://pokeapi.co/api/v2/type?limit=${2 * LIMIT}`);
}
