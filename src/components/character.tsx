import { useFBX, useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import {
  FrontSide,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  SRGBColorSpace,
  SkinnedMesh,
} from "three";
import { useCharacterControls } from "../hooks/useCharacterControls";

const CHARACTER_MODEL_PATH = "/models/character.fbx";

useFBX.preload(CHARACTER_MODEL_PATH);

const Character: React.FC = () => {
  const model = useFBX(CHARACTER_MODEL_PATH);
  const controls = useCharacterControls();

  const baseColorTexture = useTexture("/textures/BaseColor.png", (texture) => {
    texture.colorSpace = SRGBColorSpace;
  });

  const characterMaterial = useMemo(
    () =>
      new MeshStandardMaterial({
        map: baseColorTexture,
        roughness: 0.25,
        metalness: 0.0,
        side: FrontSide,
      }),
    [baseColorTexture]
  );

  useEffect(() => {
    return () => {
      characterMaterial.dispose();
      baseColorTexture.dispose();
    };
  }, [characterMaterial, baseColorTexture]);

  const characterModel = useMemo(() => {
    const clonedModel = model.clone();
    clonedModel.scale.set(0.075, 0.075, 0.075);

    clonedModel.traverse((child) => {
      if (child instanceof Mesh) {
        child.material = characterMaterial;
        child.castShadow = true;
        child.receiveShadow = true;
      }
      if (child instanceof SkinnedMesh) {
        (characterMaterial as unknown as { skinning: boolean }).skinning = true;
      }
    });

    return clonedModel;
  }, [model, characterMaterial]);

  const characterRef = useRef<Object3D>(characterModel as unknown as Object3D);

  useEffect(() => {
    characterRef.current = characterModel as unknown as Object3D;
  }, [characterModel]);

  useFrame(() => {
    const obj = characterRef.current;
    obj.position.copy(controls.positionRef.current);
    obj.rotation.y = controls.rotationRef.current;
  });

  return <primitive object={characterRef.current} />;
};

export default Character;
