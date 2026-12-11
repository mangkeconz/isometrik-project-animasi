import React from "react";
import { ThreeCanvas } from "@remotion/three";
import {
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

import { FloatingIsland } from "../components/FloatingIsland";
import { Cloud } from "../components/Clouds";
import { Character } from "../components/Character";

export const IsometricScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const progress = frame / 300;

  const zoom = interpolate(
    frame,
    [0, 150, 300],
    [76, 83, 79],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const islandY = Math.sin(frame * 0.045) * 0.045;
  const islandRotation = Math.sin(frame * 0.018) * 0.018;

  const cloudX1 = -5 + progress * 3;
  const cloudX2 = 5 - progress * 2.5;

  // Character timeline
  const characterAction =
    frame < 95 ? "walk" : frame < 205 ? "wave" : "walk";

  const characterX = interpolate(
    frame,
    [0, 95, 205, 300],
    [-0.9, -0.2, -0.2, 0.65],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Local forward direction is +Z.
  // During walking the character faces the +X travel direction.
  // During waving the character turns toward the camera.
  const characterFacing =
    characterAction === "walk" ? Math.PI / 2 : 0.78;

  return (
    <ThreeCanvas
      width={width}
      height={height}
      orthographic
      camera={{
        position: [8, 9, 8],
        zoom,
        near: 0.1,
        far: 100,
      }}
      style={{
        backgroundColor: "#B9DCEB",
      }}
    >
      <ambientLight intensity={1.35} />

      <directionalLight
        position={[6, 10, 5]}
        intensity={2}
      />

      <directionalLight
        position={[-5, 4, -4]}
        intensity={0.5}
      />

      {/* Floating island */}
      <group
        position={[0, islandY, 0]}
        rotation={[0, islandRotation, 0]}
      >
        <FloatingIsland />
      </group>

      {/* Character with procedural rig */}
      <Character
        position={[characterX, 0.37, 1.25]}
        frame={frame}
        action={characterAction}
        scale={0.82}
        facing={characterFacing}
      />

      {/* Clouds */}
      <Cloud
        position={[cloudX1, 4.0, -1.5]}
        scale={1.15}
      />

      <Cloud
        position={[cloudX2, 3.0, 1.5]}
        scale={0.85}
      />

      {/* Floating island shadow */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.8, 0]}
      >
        <circleGeometry args={[5.3, 32]} />
        <meshBasicMaterial
          color="#759EAD"
          transparent
          opacity={0.2}
        />
      </mesh>
    </ThreeCanvas>
  );
};