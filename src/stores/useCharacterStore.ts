import type { RefObject } from "react";
import { Vector3 } from "three";
import { create } from "zustand";

interface CharacterStore {
  positionRef: RefObject<Vector3> | null;
  rotationRef: RefObject<number> | null;
  targetPosition: Vector3;
  isMoving: boolean;
  setTarget: (target: Vector3) => void;
  setRefs: (
    positionRef: RefObject<Vector3>,
    rotationRef: RefObject<number>
  ) => void;
  setIsMoving: (moving: boolean) => void;
}

export const useCharacterStore = create<CharacterStore>((set) => ({
  positionRef: null,
  rotationRef: null,
  targetPosition: new Vector3(-20, 0, 0),
  isMoving: false,
  setTarget: (target) =>
    set({
      targetPosition: target.clone(),
      isMoving: true,
    }),
  setRefs: (positionRef, rotationRef) =>
    set({
      positionRef,
      rotationRef,
    }),
  setIsMoving: (moving) =>
    set({
      isMoving: moving,
    }),
}));
