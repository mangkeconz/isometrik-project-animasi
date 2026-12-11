import React from "react";

type TreeProps = {
  position: [number, number, number];
  scale?: number;
};

export const Tree: React.FC<TreeProps> = ({
  position,
  scale = 1,
}) => {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.14, 1.1, 6]} />
        <meshStandardMaterial color="#805638" roughness={1} />
      </mesh>

      <mesh position={[0, 1.25, 0]} castShadow>
        <coneGeometry args={[0.65, 1.15, 7]} />
        <meshStandardMaterial color="#397C4B" roughness={1} />
      </mesh>

      <mesh position={[0, 1.75, 0]} castShadow>
        <coneGeometry args={[0.48, 0.95, 7]} />
        <meshStandardMaterial color="#579B5A" roughness={1} />
      </mesh>

      <mesh position={[0, 2.12, 0]} castShadow>
        <coneGeometry args={[0.29, 0.68, 7]} />
        <meshStandardMaterial color="#79B96A" roughness={1} />
      </mesh>
    </group>
  );
};