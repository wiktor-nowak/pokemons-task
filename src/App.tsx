import pokeball from "./assets/poke-ball.png";
import Pokemons from "./components/main/Pokemons";
import Tags from "./components/main/Tags";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "./components/ui/input-group";
import { FiSearch } from "react-icons/fi";
import { ToggleGroup } from "./components/ui/toggle-group";
import { useEffect, useMemo, useState } from "react";
import { useDebounceSearch } from "./lib/hooks";
import type { FiltersType } from "./lib/types";

function App() {
  const [selected, setSelected] = useState<string[]>([]);
  const [search, setSearch] = useState<string>("");

  const debouncedSearch = useDebounceSearch(search);

  const filters = useMemo<FiltersType>(() => {
    return {
      search: debouncedSearch || undefined,
      selected: selected.length ? selected : undefined,
    };
  }, [selected, debouncedSearch]);

  useEffect(() => {
    console.log(selected);
  }, [selected]);

  return (
    <div className="flex py-10 flex-col w-full justify-center items-center min-h-screen bg-gray-900 text-cyan-100 gap-8">
      <div className="flex justify-center items-center gap-3">
        <img src={pokeball} alt="Poke-ball small image" />
        <h1 className="text-amber-500 font-bold text-3xl">Pokemon Explorer</h1>
      </div>
      <InputGroup className="max-w-xs">
        <InputGroupInput
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <InputGroupAddon>
          <FiSearch />
        </InputGroupAddon>
      </InputGroup>
      <ToggleGroup
        className="flex flex-wrap gap-3 w-full px-12 justify-center"
        type="multiple"
        value={selected}
        onValueChange={setSelected}
        spacing={2}
        variant="outline"
        size="sm"
      >
        <Tags />
      </ToggleGroup>
      <Pokemons filters={filters} />
    </div>
  );
}

export default App;
