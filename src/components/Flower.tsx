import React from "react";

type FlowerProps = {
  position: [number, number, number];
  color?: string;
  scale?: number;
};

export const Flower: React.FC<FlowerProps> = ({
  position,
  color = "#F5B8C4",
  scale = 1,
}) => {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.018, 0.025, 0.3, 5]} />
        <meshStandardMaterial color="#478A4E" />
      </mesh>
      {Array.from({ length: 5 }, (_, i) => {
        const angle = (i / 5) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * 0.105,
              0.34,
              Math.sin(angle) * 0.105,
            ]}
          >
            <sphereGeometry args={[0.09, 7, 6]} />
            <meshStandardMaterial color={color} roughness={1} />
          </mesh>
        );
      })}
      <mesh position={[0, 0.35, 0]}>
        <sphereGeometry args={[0.07, 7, 6]} />
        <meshStandardMaterial color="#F3D66C" />
      </mesh>
    </group>
  );
};