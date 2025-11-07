import { Instance, Instances, useGLTF } from "@react-three/drei";
import { FrontSide, Material, Mesh } from "three";
import type { GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { FENCE_POSITIONS, FENCE_ROTATIONS } from "../constants/fences";

const FENCE_LOCATION = "/models/fence.gltf";

export type FenceGLTF = GLTF & {
  nodes: {
    fence: Mesh;
  };
  materials: {
    HalloweenBits: Material;
  };
};

const Fences = () => {
  const { nodes, materials } = useGLTF(FENCE_LOCATION) as unknown as FenceGLTF;

  materials.HalloweenBits.side = FrontSide;
  materials.HalloweenBits.needsUpdate = true;

  return (
    <Instances
      limit={FENCE_POSITIONS.length}
      range={FENCE_POSITIONS.length}
      geometry={nodes.fence.geometry}
      material={materials.HalloweenBits}
    >
      {FENCE_POSITIONS.map((position, index) => (
        <Instance
          key={index}
          position={position}
          scale={[1, 1, 1]}
          rotation={FENCE_ROTATIONS[index]}
        />
      ))}
    </Instances>
  );
};

useGLTF.preload(FENCE_LOCATION);

export default Fences;
