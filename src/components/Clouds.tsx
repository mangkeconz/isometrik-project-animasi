import React from "react";

type CloudProps = {
  position: [number, number, number];
  scale?: number;
};

export const Cloud: React.FC<CloudProps> = ({
  position,
  scale = 1,
}) => {
  return (
    <group position={position} scale={scale}>
      <mesh>
        <sphereGeometry args={[0.42, 8, 6]} />
        <meshStandardMaterial color="#FFFFFF" roughness={1} />
      </mesh>
      <mesh position={[0.38, -0.08, 0]}>
        <sphereGeometry args={[0.32, 8, 6]} />
        <meshStandardMaterial color="#FFFFFF" roughness={1} />
      </mesh>
      <mesh position={[-0.36, -0.06, 0]}>
        <sphereGeometry args={[0.3, 8, 6]} />
        <meshStandardMaterial color="#FFFFFF" roughness={1} />
      </mesh>
    </group>
  );
};