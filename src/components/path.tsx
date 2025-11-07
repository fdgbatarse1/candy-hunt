import { Instance, Instances, useGLTF } from "@react-three/drei";
import type { Material, Mesh } from "three";
import { FrontSide, Vector3 } from "three";
import type { GLTF } from "three-stdlib";

const PATH_LOCATION = "/models/path_A.gltf";

const PATH_POSITIONS: Vector3[] = [new Vector3(0, 0, 0)];

export type PathAGLTF = GLTF & {
  nodes: {
    path_A: Mesh;
  };
  materials: {
    HalloweenBits: Material;
  };
};

const Path = () => {
  const { nodes, materials } = useGLTF(PATH_LOCATION) as unknown as PathAGLTF;

  materials.HalloweenBits.side = FrontSide;
  materials.HalloweenBits.needsUpdate = true;

  return (
    <Instances
      limit={PATH_POSITIONS.length}
      range={PATH_POSITIONS.length}
      geometry={nodes.path_A.geometry}
      material={materials.HalloweenBits}
    >
      {PATH_POSITIONS.map((position, index) => (
        <Instance
          key={index}
          position={position}
          scale={[1, 1, 1]}
          rotation={[0, 0, 0]}
        />
      ))}
    </Instances>
  );
};

useGLTF.preload(PATH_LOCATION);

export default Path;
