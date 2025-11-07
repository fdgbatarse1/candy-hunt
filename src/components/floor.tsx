import { Instance, Instances, useGLTF } from "@react-three/drei";
import type { Material, Mesh } from "three";
import { FrontSide } from "three";
import type { GLTF } from "three-stdlib";
import { FLOOR_POSITIONS, FLOOR_ROTATIONS } from "../constants/floor";

const FLOOR_DIRT_LOCATION = "/models/floor_dirt.gltf";

export type FloorDirtGLTF = GLTF & {
  nodes: {
    floor_dirt: Mesh;
  };
  materials: {
    HalloweenBits: Material;
  };
};

const Floor = () => {
  const { nodes, materials } = useGLTF(
    FLOOR_DIRT_LOCATION
  ) as unknown as FloorDirtGLTF;

  materials.HalloweenBits.side = FrontSide;
  materials.HalloweenBits.needsUpdate = true;

  return (
    <Instances
      limit={FLOOR_POSITIONS.length}
      range={FLOOR_POSITIONS.length}
      geometry={nodes.floor_dirt.geometry}
      material={materials.HalloweenBits}
    >
      {FLOOR_POSITIONS.map((position, index) => (
        <Instance
          key={index}
          position={position}
          scale={[1, 1, 1]}
          rotation={FLOOR_ROTATIONS[index]}
        />
      ))}
    </Instances>
  );
};

useGLTF.preload(FLOOR_DIRT_LOCATION);

export default Floor;
