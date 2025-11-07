import { Vector3 } from "three";
import { FLOOR_DIRT_SIZES } from "./floor_dirt";

export const FLOOR_POSITIONS: Vector3[] = [];

const isBlocked = (i: number, j: number) => {
  i = Math.abs(i);
  j = Math.abs(j);
  if (j === 6 && i >= 2 && i <= 6) return true;
  if (i === 6 && j >= 2 && j <= 6) return true;
  if ((i === 5 && j === 5) || (i === 4 && j === 5) || (i === 5 && j === 4))
    return true;
  return false;
};

for (let i = -6; i <= 6; i++) {
  for (let j = -6; j <= 6; j++) {
    if (isBlocked(i, j)) continue;

    FLOOR_POSITIONS.push(
      new Vector3(i * FLOOR_DIRT_SIZES.x, 0, j * FLOOR_DIRT_SIZES.z)
    );
  }
}

export const FLOOR_ROTATIONS = FLOOR_POSITIONS.map(
  () => [0, Math.floor(Math.random() * 4) * (Math.PI / 2), 0] as const
);
