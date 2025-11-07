import type { ThreeEvent } from "@react-three/fiber";
import { type FC, type ReactNode } from "react";
import { Vector3 } from "three";

interface ClickableFloorProps {
  onFloorClick: (position: Vector3) => void;
  children: ReactNode;
}

const ClickableFloor: FC<ClickableFloorProps> = ({
  onFloorClick,
  children,
}) => {
  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();

    if (event.point) {
      const targetPosition = new Vector3(event.point.x, 0, event.point.z);
      onFloorClick(targetPosition);
    }
  };

  return <group onClick={handleClick}>{children}</group>;
};

export default ClickableFloor;
