import React from "react";

export const House: React.FC = () => {
  return (
    <group position={[0.35, 0.65, -0.35]}>
      {/* Main building */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.65, 1.5, 1.5]} />
        <meshStandardMaterial color="#F0D4A8" roughness={1} />
      </mesh>

      {/* Roof */}
      <mesh
        position={[0, 1.78, 0]}
        rotation={[0, Math.PI / 4, 0]}
        castShadow
      >
        <coneGeometry args={[1.28, 1.05, 4]} />
        <meshStandardMaterial color="#B94F42" roughness={0.9} />
      </mesh>

      {/* Door */}
      <mesh position={[0.42, 0.43, 0.756]}>
        <boxGeometry args={[0.38, 0.85, 0.045]} />
        <meshStandardMaterial color="#68452F" />
      </mesh>

      {/* Front window */}
      <mesh position={[-0.42, 0.92, 0.765]}>
        <boxGeometry args={[0.38, 0.38, 0.035]} />
        <meshStandardMaterial
          color="#83C5D5"
          metalness={0.1}
          roughness={0.25}
        />
      </mesh>

      {/* Side window */}
      <mesh position={[0.84, 0.95, -0.15]}>
        <boxGeometry args={[0.035, 0.38, 0.38]} />
        <meshStandardMaterial color="#83C5D5" />
      </mesh>

      {/* Chimney */}
      <mesh position={[-0.48, 2.05, -0.35]} castShadow>
        <boxGeometry args={[0.24, 0.85, 0.24]} />
        <meshStandardMaterial color="#9D5545" />
      </mesh>
    </group>
  );
};