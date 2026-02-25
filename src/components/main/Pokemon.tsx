// import pokeball from "../../assets/poke-ball.png";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { usePokemon } from "@/lib/hooks";

function formatNumber(num: number): string {
  return `#${num.toString().padStart(3, "0")}`;
}

function Pokemon({ url }: { url: string }) {
  const { data: pokemon, isLoading, isError } = usePokemon(url);

  return (
    !isLoading &&
    !isError &&
    pokemon && (
      <Card
        types={pokemon.types}
        className="mx-auto w-full max-w-sm"
        key={pokemon.name}
      >
        <CardHeader>
          <img src={pokemon.img} alt={`Pokemon ${pokemon.name} image.`} />
          <CardTitle>{pokemon.name}</CardTitle>
          <CardDescription>{formatNumber(pokemon.id)}</CardDescription>
        </CardHeader>
        <CardContent>
          {pokemon.types.map((type: string) => (
            <Badge variant="outline" key={type}>
              {type}
            </Badge>
          ))}
        </CardContent>
      </Card>
    )
  );
}

export default Pokemon;
