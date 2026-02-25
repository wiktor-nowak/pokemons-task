import pokeball from "./assets/poke-ball.png";
import Pokemons from "./components/main/Pokemons";
import Tags from "./components/main/Tags";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "./components/ui/input-group";
import { FiSearch } from "react-icons/fi";

function App() {
  return (
    <div className="flex py-10 flex-col w-full justify-center items-center min-h-screen bg-gray-900 text-cyan-100 gap-8">
      <div className="flex justify-center items-center gap-3">
        <img src={pokeball} alt="Poke-ball small image" />
        <h1 className="text-amber-500 font-bold text-3xl">Pokemon Explorer</h1>
      </div>
      <InputGroup className="max-w-xs">
        <InputGroupInput placeholder="Search..." />
        <InputGroupAddon>
          <FiSearch />
        </InputGroupAddon>
      </InputGroup>
      <Tags />
      <Pokemons />
    </div>
  );
}

export default App;
