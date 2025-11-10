import { Instance, Instances, useGLTF } from "@react-three/drei";
import type { Material, Mesh } from "three";
import { FrontSide, Vector3 } from "three";
import type { GLTF } from "three-stdlib";

const PATH_LOCATION = "/models/path_A.gltf";

const PATH_POSITIONS: Vector3[] = [
  // 10x7
  new Vector3(-11, 0, -1),
  new Vector3(-11, 0, 1),
  new Vector3(-13, 0, -1),
  new Vector3(-13, 0, 1),

  // 11x7
  new Vector3(-15, 0, -1),
  new Vector3(-15, 0, 1),
  new Vector3(-17, 0, -1),
  new Vector3(-17, 0, 1),

  // 12x7
  new Vector3(-19, 0, -1),
  new Vector3(-19, 0, 1),
  new Vector3(-21, 0, -1),
  new Vector3(-21, 0, 1),

  // 11x6
  new Vector3(-15, 0, -5),
  new Vector3(-15, 0, -3),
  new Vector3(-17, 0, -5),
  new Vector3(-17, 0, -3),

  // 11x5
  new Vector3(-15, 0, -9),
  new Vector3(-15, 0, -7),
  new Vector3(-17, 0, -9),
  new Vector3(-17, 0, -7),

  // 11x4
  new Vector3(-15, 0, -13),
  new Vector3(-15, 0, -11),
  new Vector3(-17, 0, -13),
  new Vector3(-17, 0, -11),

  // 10x4
  new Vector3(-11, 0, -13),
  new Vector3(-11, 0, -11),
  new Vector3(-13, 0, -13),
  new Vector3(-13, 0, -11),

  // 10x3
  new Vector3(-11, 0, -17),
  new Vector3(-11, 0, -15),
  new Vector3(-13, 0, -17),
  new Vector3(-13, 0, -15),

  // 9x3
  new Vector3(-7, 0, -17),
  new Vector3(-7, 0, -15),
  new Vector3(-9, 0, -17),
  new Vector3(-9, 0, -15),

  // 8x3
  new Vector3(-3, 0, -17),
  new Vector3(-3, 0, -15),
  new Vector3(-5, 0, -17),
  new Vector3(-5, 0, -15),

  // 7x3
  new Vector3(1, 0, -17),
  new Vector3(1, 0, -15),
  new Vector3(-1, 0, -17),
  new Vector3(-1, 0, -15),

  // 6x3
  new Vector3(5, 0, -17),
  new Vector3(5, 0, -15),
  new Vector3(3, 0, -17),
  new Vector3(3, 0, -15),

  // 5x3
  new Vector3(9, 0, -17),
  new Vector3(9, 0, -15),
  new Vector3(7, 0, -17),
  new Vector3(7, 0, -15),

  // 4x3
  new Vector3(13, 0, -17),
  new Vector3(13, 0, -15),
  new Vector3(11, 0, -17),
  new Vector3(11, 0, -15),

  // 4x4
  new Vector3(13, 0, -13),
  new Vector3(13, 0, -11),
  new Vector3(11, 0, -13),
  new Vector3(11, 0, -11),

  // 3x4
  new Vector3(17, 0, -13),
  new Vector3(17, 0, -11),
  new Vector3(15, 0, -13),
  new Vector3(15, 0, -11),

  // 3x5
  new Vector3(17, 0, -9),
  new Vector3(17, 0, -7),
  new Vector3(15, 0, -9),
  new Vector3(15, 0, -7),

  // 3x6
  new Vector3(17, 0, -5),
  new Vector3(17, 0, -3),
  new Vector3(15, 0, -5),
  new Vector3(15, 0, -3),

  // 3x7
  new Vector3(17, 0, -1),
  new Vector3(17, 0, 1),
  new Vector3(15, 0, -1),
  new Vector3(15, 0, 1),

  //3x8
  new Vector3(17, 0, 3),
  new Vector3(17, 0, 5),
  new Vector3(15, 0, 3),
  new Vector3(15, 0, 5),

  // 3x9
  new Vector3(17, 0, 7),
  new Vector3(17, 0, 9),
  new Vector3(15, 0, 7),
  new Vector3(15, 0, 9),

  // 3x10
  new Vector3(17, 0, 11),
  new Vector3(17, 0, 13),
  new Vector3(15, 0, 11),
  new Vector3(15, 0, 13),

  // 4x10
  new Vector3(13, 0, 11),
  new Vector3(13, 0, 13),
  new Vector3(11, 0, 11),
  new Vector3(11, 0, 13),

  // 4x11
  new Vector3(13, 0, 15),
  new Vector3(13, 0, 17),
  new Vector3(11, 0, 15),
  new Vector3(11, 0, 17),

  // 5x11
  new Vector3(9, 0, 15),
  new Vector3(9, 0, 17),
  new Vector3(7, 0, 15),
  new Vector3(7, 0, 17),

  // 6x11
  new Vector3(5, 0, 15),
  new Vector3(5, 0, 17),
  new Vector3(3, 0, 15),
  new Vector3(3, 0, 17),

  // 7x11
  new Vector3(1, 0, 15),
  new Vector3(1, 0, 17),
  new Vector3(-1, 0, 15),
  new Vector3(-1, 0, 17),

  // 8x11
  new Vector3(-3, 0, 15),
  new Vector3(-3, 0, 17),
  new Vector3(-5, 0, 15),
  new Vector3(-5, 0, 17),

  // 9x11
  new Vector3(-7, 0, 15),
  new Vector3(-7, 0, 17),
  new Vector3(-9, 0, 15),
  new Vector3(-9, 0, 17),

  // 10x11
  new Vector3(-11, 0, 15),
  new Vector3(-11, 0, 17),
  new Vector3(-13, 0, 15),
  new Vector3(-13, 0, 17),

  // 10x10
  new Vector3(-11, 0, 11),
  new Vector3(-11, 0, 13),
  new Vector3(-13, 0, 11),
  new Vector3(-13, 0, 13),

  // 11x10
  new Vector3(-15, 0, 11),
  new Vector3(-15, 0, 13),
  new Vector3(-17, 0, 11),
  new Vector3(-17, 0, 13),

  // 11x9
  new Vector3(-15, 0, 7),
  new Vector3(-15, 0, 9),
  new Vector3(-17, 0, 7),
  new Vector3(-17, 0, 9),

  // 11x8
  new Vector3(-15, 0, 3),
  new Vector3(-15, 0, 5),
  new Vector3(-17, 0, 3),
  new Vector3(-17, 0, 5),
];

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
