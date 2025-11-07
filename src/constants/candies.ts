import { Vector3 } from "three";
import { FLOOR_DIRT_SIZES } from "../constants/floor_dirt";

const isBlockedPosition = (i: number, j: number) => {
  i = Math.abs(i);
  j = Math.abs(j);
  if (j === 6 && i >= 2 && i <= 6) return true;
  if (i === 6 && j >= 2 && j <= 6) return true;
  if ((i === 5 && j === 5) || (i === 4 && j === 5) || (i === 5 && j === 4))
    return true;
  return false;
};

const AVAILABLE_FLOOR_POSITIONS: Vector3[] = [];
for (let i = -6; i <= 6; i++) {
  for (let j = -6; j <= 6; j++) {
    if (isBlockedPosition(i, j)) continue;
    AVAILABLE_FLOOR_POSITIONS.push(
      new Vector3(i * FLOOR_DIRT_SIZES.x, 0, j * FLOOR_DIRT_SIZES.z)
    );
  }
}

export const NUM_CANDIES = 5;
export const CANDY_POSITIONS: Vector3[] = [];
const chosenIndices = new Set<number>();

while (
  CANDY_POSITIONS.length < NUM_CANDIES &&
  chosenIndices.size < AVAILABLE_FLOOR_POSITIONS.length
) {
  const randomIndex = Math.floor(
    Math.random() * AVAILABLE_FLOOR_POSITIONS.length
  );
  if (!chosenIndices.has(randomIndex)) {
    chosenIndices.add(randomIndex);
    CANDY_POSITIONS.push(AVAILABLE_FLOOR_POSITIONS[randomIndex].clone());
  }
}

export const CANDY_ROTATIONS = CANDY_POSITIONS.map(
  () => [0, Math.random(), 0] as const
);
