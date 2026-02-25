import { useEffect } from "react";
import { ToggleGroupItem } from "../ui/toggle-group";
import { useTypes } from "@/lib/hooks";

function Tags() {
  const { data: types, isLoading, isError } = useTypes();

  useEffect(() => {
    console.log(types);
  }, [types]);

  return (
    !isLoading &&
    !isError &&
    types.map((type: { name: string }) => (
      <ToggleGroupItem
        key={type.name}
        aria-label={`Pokemon type ${type.name}`}
        value={type.name}
      >
        {type.name}
      </ToggleGroupItem>
    ))
  );
}

export default Tags;
