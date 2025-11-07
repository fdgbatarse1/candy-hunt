import { Instance, Instances, useFBX, useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useState } from "react";
import {
  BufferGeometry,
  FrontSide,
  Mesh,
  MeshStandardMaterial,
  SRGBColorSpace,
} from "three";
import { CANDY_POSITIONS, CANDY_ROTATIONS } from "../constants/candies";
import { useCharacterStore } from "../stores/useCharacterStore";
import { useGameStore } from "../stores/useGameStore";

const CANDY_MODEL_PATH = "/models/candy_1.fbx";

useFBX.preload(CANDY_MODEL_PATH);

const Candies = () => {
  const candyModel = useFBX(CANDY_MODEL_PATH);

  const baseColorTexture = useTexture("/textures/BaseColor.png", (texture) => {
    texture.colorSpace = SRGBColorSpace;
  });

  const [visible, setVisible] = useState<boolean[]>(() =>
    Array(CANDY_POSITIONS.length).fill(true)
  );
  const positionRef = useCharacterStore((s) => s.positionRef);
  const incrementCollectedBy = useGameStore((s) => s.incrementCollectedBy);

  const candyMaterial = useMemo(
    () =>
      new MeshStandardMaterial({
        map: baseColorTexture,
        roughness: 0.25,
        metalness: 0.0,
        side: FrontSide,
      }),
    [baseColorTexture]
  );

  const candyGeometry = useMemo(() => {
    let geometry: BufferGeometry | null = null;
    candyModel.traverse((child) => {
      if (child instanceof Mesh && !geometry) {
        geometry = child.geometry.clone();
      }
    });
    return geometry;
  }, [candyModel]);

  useFrame(() => {
    const pos = positionRef?.current;
    if (!pos) return;
    let collectedThisFrame = 0;
    setVisible((prev) => {
      let next = prev;
      for (let i = 0; i < CANDY_POSITIONS.length; i++) {
        if (!prev[i]) continue;
        const p = CANDY_POSITIONS[i];
        const dx = pos.x - p.x;
        const dz = pos.z - p.z;
        if (dx * dx + dz * dz < 0.5 * 0.5) {
          if (next === prev) next = prev.slice();
          next[i] = false;
          collectedThisFrame++;
        }
      }
      return next;
    });
    if (collectedThisFrame > 0) {
      incrementCollectedBy(collectedThisFrame);
    }
  });

  useEffect(() => {
    return () => {
      candyMaterial.dispose();
    };
  }, [candyMaterial]);

  useEffect(() => {
    const geometryRef = candyGeometry;
    if (!geometryRef) return;
    return () => {
      (geometryRef as BufferGeometry).dispose();
    };
  }, [candyGeometry]);

  if (!candyGeometry) {
    return null;
  }

  return (
    <Instances
      limit={CANDY_POSITIONS.length}
      range={CANDY_POSITIONS.length}
      geometry={candyGeometry}
      material={candyMaterial}
    >
      {CANDY_POSITIONS.map((position, index) =>
        visible[index] ? (
          <Instance
            key={index}
            position={position}
            scale={[0.05, 0.05, 0.05]}
            rotation={CANDY_ROTATIONS[index]}
          />
        ) : null
      )}
    </Instances>
  );
};

export default Candies;
