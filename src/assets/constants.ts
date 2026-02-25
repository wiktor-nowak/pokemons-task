export const typeColors = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

export type PokemonType = keyof typeof typeColors;
export const POKEMON_TYPES: PokemonType[] = Object.keys(
  typeColors,
) as PokemonType[];

export type PokemonInstanceType = {
  name: string;
  id: number;
  types: PokemonType[];
  img: string;
};

// export const pokemons: Pokemon[] = [
//   {
//     name: "Bulbasaur",
//     number: "#001",
//     types: ["grass", "poison"],
//   },
//   {
//     name: "Charmander",
//     number: "#004",
//     types: ["fire"],
//   },
//   {
//     name: "Squirtle",
//     number: "#001",
//     types: ["water"],
//   },
//   {
//     name: "Pikatchu",
//     number: "#001",
//     types: ["electric"],
//   },
//   {
//     name: "Gengar",
//     number: "#001",
//     types: ["ghost", "poison"],
//   },
//   {
//     name: "Gyarados",
//     number: "#001",
//     types: ["water", "flying"],
//   },
// ];
