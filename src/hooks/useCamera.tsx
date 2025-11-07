import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { useCharacterStore } from "../stores/useCharacterStore";

interface CameraOptions {
  distance?: number;
  height?: number;
  smoothness?: number;
}

export const useCamera = (options: CameraOptions = {}) => {
  const { distance = 10, height = 8, smoothness = 0.05 } = options;
  const { camera } = useThree();
  const lookAtTarget = useRef(new THREE.Vector3());
  const initialized = useRef(false);

  useFrame(() => {
    const positionRef = useCharacterStore.getState().positionRef;
    const rotationRef = useCharacterStore.getState().rotationRef;

    if (!positionRef?.current || rotationRef === null) return;

    const position = positionRef.current;
    const rotation = rotationRef.current;

    const offsetX = Math.sin(rotation) * distance;
    const offsetZ = Math.cos(rotation) * distance;

    const targetCameraX = position.x - offsetX;
    const targetCameraY = position.y + height;
    const targetCameraZ = position.z - offsetZ;

    if (!initialized.current) {
      camera.position.set(targetCameraX, targetCameraY, targetCameraZ);
      lookAtTarget.current.set(
        position.x + Math.sin(rotation) * 5,
        position.y + 1.5,
        position.z + Math.cos(rotation) * 5
      );
      camera.lookAt(lookAtTarget.current);
      initialized.current = true;
      return;
    }

    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      targetCameraX,
      smoothness
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      targetCameraY,
      smoothness
    );
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      targetCameraZ,
      smoothness
    );

    const lookAtX = position.x + Math.sin(rotation) * 5;
    const lookAtZ = position.z + Math.cos(rotation) * 5;
    const lookAtY = position.y + 1.5;

    lookAtTarget.current.x = THREE.MathUtils.lerp(
      lookAtTarget.current.x,
      lookAtX,
      smoothness
    );
    lookAtTarget.current.y = THREE.MathUtils.lerp(
      lookAtTarget.current.y,
      lookAtY,
      smoothness
    );
    lookAtTarget.current.z = THREE.MathUtils.lerp(
      lookAtTarget.current.z,
      lookAtZ,
      smoothness
    );

    camera.lookAt(lookAtTarget.current);
  });
};
