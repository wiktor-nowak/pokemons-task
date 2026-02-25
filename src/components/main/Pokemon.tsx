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
        className="mx-auto w-full max-w-sm p-6"
        key={pokemon.name}
      >
        <div className="bg-gray-900/50 w-full h-full pb-4 py-2 rounded-md">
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
        </div>
      </Card>
    )
  );
}

export default Pokemon;
