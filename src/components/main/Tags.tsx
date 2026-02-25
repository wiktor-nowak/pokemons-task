import { POKEMON_TYPES } from "@/assets/constants";
import { useEffect, useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";

function Tags() {
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    console.log(selected);
  }, [selected]);

  return (
    <>
      <ToggleGroup
        className="flex flex-wrap gap-3 w-full px-12 justify-center"
        type="multiple"
        value={selected}
        onValueChange={setSelected}
        spacing={2}
        variant="outline"
        size="sm"
      >
        {POKEMON_TYPES.map((type) => (
          <ToggleGroupItem
            key={type}
            aria-label={`Pokemon type ${type}`}
            value={type}
          >
            {type}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </>
  );
}

export default Tags;
