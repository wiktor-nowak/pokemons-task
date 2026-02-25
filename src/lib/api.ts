export async function getPokemons() {
  return await fetch("https://pokeapi.co/api/v2/pokemon?limit=18");
}

export async function getPokemon(url: string) {
  return await fetch(url);
}
