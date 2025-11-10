import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector3 } from "three";
import { useCharacterStore } from "../stores/useCharacterStore";
import { useGameStore } from "../stores/useGameStore";

export const useCharacterControls = () => {
  const positionRef = useRef(new Vector3(-20, 0, 0));
  const rotationRef = useRef(Math.PI / 2);
  const targetRotationRef = useRef(Math.PI / 2);

  const directionRef = useRef(new Vector3());

  const targetPosition = useCharacterStore((state) => state.targetPosition);
  const setIsMoving = useCharacterStore((state) => state.setIsMoving);
  const setRefs = useCharacterStore((state) => state.setRefs);
  const isGameOver = useGameStore((s) => s.isGameOver);

  useEffect(() => {
    setRefs(positionRef, rotationRef);
  }, [setRefs]);

  useFrame((_, delta) => {
    if (isGameOver) {
      setIsMoving(false);
      return;
    }
    const current = positionRef.current;
    const target = targetPosition;

    const distance = current.distanceTo(target);

    if (distance > 0.05) {
      const moveSpeed = 5;
      const step = Math.min(moveSpeed * delta, distance);

      const direction = directionRef.current
        .subVectors(target, current)
        .normalize();

      current.add(direction.multiplyScalar(step));

      targetRotationRef.current = Math.atan2(direction.x, direction.z);

      setIsMoving(true);
    } else {
      setIsMoving(false);
    }

    const rotationSmoothness = 0.15;
    const currentRot = rotationRef.current;
    const targetRot = targetRotationRef.current;

    let diff = targetRot - currentRot;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    while (diff < -Math.PI) diff += 2 * Math.PI;

    rotationRef.current = currentRot + diff * rotationSmoothness;
  });

  return {
    positionRef,
    rotationRef,
  };
};
