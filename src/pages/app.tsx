import { Stars } from "@react-three/drei";
import { Vector3 } from "three";
import Candies from "../components/candies";
import Character from "../components/character";
import ClickableFloor from "../components/clickable-floor";
import Fences from "../components/fences";
import Floor from "../components/floor";
import { useCamera } from "../hooks/useCamera";
import { useCharacterStore } from "../stores/useCharacterStore";
import { useGameStore } from "../stores/useGameStore";
import Path from "../components/path";

function App() {
  useCamera();

  const setTarget = useCharacterStore((state) => state.setTarget);
  const isGameOver = useGameStore((s) => s.isGameOver);

  const handleFloorClick = (position: Vector3) => {
    if (!isGameOver) {
      setTarget(position);
    }
  };

  return (
    <>
      <directionalLight position={[5, 10, 5]} intensity={1.2} />

      <ClickableFloor onFloorClick={handleFloorClick}>
        <Floor />
      </ClickableFloor>

      <Character />

      <Fences />
      <Candies />
      <Path />

      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />
    </>
  );
}

export default App;
