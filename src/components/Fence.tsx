import React from "react";

export const Fence: React.FC = () => {
  return (
    <group>
      {Array.from({ length: 7 }, (_, i) => {
        const x = -2.5 + i * 0.55;
        return (
          <group key={i} position={[x, 0.48, 2.65]}>
            <mesh position={[0, 0.3, 0]} castShadow>
              <boxGeometry args={[0.09, 0.65, 0.09]} />
              <meshStandardMaterial color="#B88755" />
            </mesh>
            <mesh position={[0, 0.62, 0]}>
              <coneGeometry args={[0.07, 0.15, 4]} />
              <meshStandardMaterial color="#D2A16A" />
            </mesh>
          </group>
        );
      })}

      <mesh position={[0, 0.65, 2.65]}>
        <boxGeometry args={[3.35, 0.09, 0.08]} />
        <meshStandardMaterial color="#D2A16A" />
      </mesh>
    </group>
  );
};