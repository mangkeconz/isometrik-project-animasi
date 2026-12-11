import React from "react";
import { House } from "./House";
import { Tree } from "./Tree";
import { Flower } from "./Flower";
import { Fence } from "./Fence";

export const FloatingIsland: React.FC = () => {
  return (
    <group>
      {/* Earth */}
      <mesh position={[0, -0.12, 0]} castShadow>
        <cylinderGeometry args={[4.15, 3.55, 0.75, 8]} />
        <meshStandardMaterial
          color="#8A6047"
          roughness={1}
          flatShading
        />
      </mesh>

      {/* Grass */}
      <mesh position={[0, 0.28, 0]} receiveShadow>
        <cylinderGeometry args={[4.16, 4.16, 0.18, 8]} />
        <meshStandardMaterial
          color="#80B86E"
          roughness={1}
          flatShading
        />
      </mesh>

      <House />

      {/* Trees */}
      <Tree position={[-2.25, 0.38, -1.65]} scale={0.9} />
      <Tree position={[2.25, 0.38, -1.65]} scale={1.0} />
      <Tree position={[-2.55, 0.38, 1.2]} scale={0.75} />
      <Tree position={[2.5, 0.38, 1.2]} scale={0.9} />

      {/* Fence */}
      <Fence />

      {/* Flowers */}
      <Flower position={[-1.8, 0.39, 0.3]} color="#F5A9BB" />
      <Flower position={[-1.5, 0.39, 0.65]} color="#F5D77B" scale={0.8} />
      <Flower position={[1.7, 0.39, 0.6]} color="#C6A5E8" />
      <Flower position={[2.0, 0.39, 0.2]} color="#F5A9BB" scale={0.8} />
      <Flower position={[-2.8, 0.39, -0.3]} color="#F5D77B" />
      <Flower position={[2.8, 0.39, -0.3]} color="#F5A9BB" />

      {/* Bushes */}
      <mesh position={[-1.4, 0.52, -0.3]} castShadow>
        <dodecahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial color="#4D9657" flatShading />
      </mesh>

      <mesh position={[1.8, 0.52, 0.1]} castShadow>
        <dodecahedronGeometry args={[0.34, 0]} />
        <meshStandardMaterial color="#579D5C" flatShading />
      </mesh>

      {/* Path */}
      {[-1.9, -1.35, -0.8, -0.25, 0.3].map((x, i) => (
        <mesh
          key={i}
          position={[x, 0.39, 0.95 + i * 0.04]}
          rotation={[-Math.PI / 2, 0, 0.2]}
        >
          <circleGeometry args={[0.22, 7]} />
          <meshStandardMaterial color="#D9C6A5" roughness={1} />
        </mesh>
      ))}

      {/* Rocks */}
      <mesh position={[-3.0, 0.47, 0]} castShadow>
        <dodecahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial color="#A29F91" flatShading />
      </mesh>

      <mesh position={[3.0, 0.46, 0.25]} castShadow>
        <dodecahedronGeometry args={[0.26, 0]} />
        <meshStandardMaterial color="#AAA18E" flatShading />
      </mesh>
    </group>
  );
};