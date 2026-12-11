import React from "react";

type CharacterProps = {
  position?: [number, number, number];
  frame: number;
  action?: "idle" | "walk" | "wave";
  scale?: number;
  facing?: number;
};

export const Character: React.FC<CharacterProps> = ({
  position = [0, 0.37, 0],
  frame,
  action = "idle",
  scale = 1,
  facing = 0,
}) => {
  const walking = action === "walk";
  const waving = action === "wave";

  // Deterministic Remotion walk cycle
  const cycle = frame * 0.22;
  const step = Math.sin(cycle);

  // Legs alternate in opposite phases
  const leftHip = walking ? step * 0.58 : 0;
  const rightHip = walking ? -step * 0.58 : 0;

  // Knees bend during the swing phase
  const leftKnee = walking ? Math.max(0, -step) * 0.72 : 0.035;
  const rightKnee = walking ? Math.max(0, step) * 0.72 : 0.035;

  // Arms counter-swing against the legs
  const leftArm = walking ? rightHip * 0.82 : 0.025;
  const rightArm = waving
    ? 2.35 + Math.sin(frame * 0.36) * 0.22
    : walking
      ? leftHip * 0.82
      : 0.025;

  const rightElbow = waving
    ? -0.48 + Math.sin(frame * 0.36 + 0.5) * 0.18
    : walking
      ? 0.12
      : 0.04;

  // Small body movement follows the gait
  const bounce = walking
    ? Math.abs(Math.sin(cycle * 2)) * 0.035
    : 0.012 + Math.sin(frame * 0.07) * 0.012;

  const bodySway = walking
    ? Math.sin(cycle) * 0.035
    : Math.sin(frame * 0.055) * 0.012;

  const headTilt = waving
    ? Math.sin(frame * 0.055) * 0.035
    : Math.sin(frame * 0.045) * 0.018;

  return (
    <group
      position={position}
      rotation={[0, facing, 0]}
      scale={scale}
    >
      {/* Contact shadow */}
      <mesh
        position={[0, 0.012, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[0.38, 0.24, 1]}
      >
        <circleGeometry args={[1, 20]} />
        <meshBasicMaterial
          color="#344B43"
          transparent
          opacity={0.2}
          depthWrite={false}
        />
      </mesh>

      <group position={[0, bounce, 0]}>
        {/* Torso */}
        <group rotation={[0, 0, bodySway]}>
          <mesh position={[0, 1.12, 0]} castShadow>
            <capsuleGeometry args={[0.235, 0.42, 5, 10]} />
            <meshStandardMaterial
              color="#397DA9"
              roughness={0.82}
            />
          </mesh>

          {/* Shirt detail */}
          <mesh position={[0, 0.91, 0.218]}>
            <boxGeometry args={[0.27, 0.045, 0.025]} />
            <meshStandardMaterial color="#D7E8EC" />
          </mesh>
        </group>

        {/* Neck and head */}
        <mesh position={[0, 1.48, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.11, 0.18, 8]} />
          <meshStandardMaterial color="#E8B990" />
        </mesh>

        <group
          position={[0, 1.57, 0]}
          rotation={[0, waving ? Math.sin(frame * 0.045) * 0.1 : 0, headTilt]}
        >
          <mesh position={[0, 0.12, 0]} castShadow>
            <sphereGeometry args={[0.29, 14, 12]} />
            <meshStandardMaterial
              color="#F1C69F"
              roughness={0.9}
            />
          </mesh>

          {/* Hair */}
          <mesh position={[0, 0.29, -0.015]} castShadow>
            <sphereGeometry
              args={[0.295, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]}
            />
            <meshStandardMaterial color="#49352D" roughness={1} />
          </mesh>

          {/* Eyes */}
          <mesh position={[-0.105, 0.14, 0.263]}>
            <sphereGeometry args={[0.033, 8, 8]} />
            <meshBasicMaterial color="#292521" />
          </mesh>

          <mesh position={[0.105, 0.14, 0.263]}>
            <sphereGeometry args={[0.033, 8, 8]} />
            <meshBasicMaterial color="#292521" />
          </mesh>

          {/* Nose */}
          <mesh position={[0, 0.085, 0.285]}>
            <sphereGeometry args={[0.035, 8, 8]} />
            <meshStandardMaterial color="#D99F7E" />
          </mesh>
        </group>

        {/* Left arm: upper arm and forearm */}
        <group
          position={[-0.27, 1.34, 0]}
          rotation={walking ? [leftArm, 0, 0] : [0, 0, leftArm]}
        >
          <mesh position={[0, -0.18, 0]} castShadow>
            <capsuleGeometry args={[0.085, 0.22, 4, 8]} />
            <meshStandardMaterial color="#397DA9" />
          </mesh>

          <group position={[0, -0.36, 0]} rotation={[0, 0, 0.12]}>
            <mesh position={[0, -0.14, 0]} castShadow>
              <capsuleGeometry args={[0.075, 0.20, 4, 8]} />
              <meshStandardMaterial color="#397DA9" />
            </mesh>

            <mesh position={[0, -0.29, 0]}>
              <sphereGeometry args={[0.085, 8, 8]} />
              <meshStandardMaterial color="#F1C69F" />
            </mesh>
          </group>
        </group>

        {/* Right arm: wave gesture */}
        <group
          position={[0.27, 1.34, 0]}
          rotation={walking ? [rightArm, 0, 0] : [0, 0, rightArm]}
        >
          <mesh position={[0, -0.18, 0]} castShadow>
            <capsuleGeometry args={[0.085, 0.22, 4, 8]} />
            <meshStandardMaterial color="#397DA9" />
          </mesh>

          <group
            position={[0, -0.36, 0]}
            rotation={[0, 0, rightElbow]}
          >
            <mesh position={[0, -0.14, 0]} castShadow>
              <capsuleGeometry args={[0.075, 0.20, 4, 8]} />
              <meshStandardMaterial color="#397DA9" />
            </mesh>

            <mesh position={[0, -0.29, 0]}>
              <sphereGeometry args={[0.085, 8, 8]} />
              <meshStandardMaterial color="#F1C69F" />
            </mesh>
          </group>
        </group>

        {/* Left leg */}
        <group
          position={[-0.13, 0.72, 0]}
          rotation={[leftHip, 0, 0]}
        >
          <mesh position={[0, -0.17, 0]} castShadow>
            <capsuleGeometry args={[0.095, 0.22, 4, 8]} />
            <meshStandardMaterial color="#37475C" />
          </mesh>

          <group
            position={[0, -0.36, 0]}
            rotation={[leftKnee, 0, 0]}
          >
            <mesh position={[0, -0.14, 0]} castShadow>
              <capsuleGeometry args={[0.085, 0.20, 4, 8]} />
              <meshStandardMaterial color="#37475C" />
            </mesh>

            <group position={[0, -0.29, 0.07]}>
              <mesh castShadow>
                <boxGeometry args={[0.19, 0.11, 0.29]} />
                <meshStandardMaterial color="#E5E3DB" />
              </mesh>
            </group>
          </group>
        </group>

        {/* Right leg */}
        <group
          position={[0.13, 0.72, 0]}
          rotation={[rightHip, 0, 0]}
        >
          <mesh position={[0, -0.17, 0]} castShadow>
            <capsuleGeometry args={[0.095, 0.22, 4, 8]} />
            <meshStandardMaterial color="#37475C" />
          </mesh>

          <group
            position={[0, -0.36, 0]}
            rotation={[rightKnee, 0, 0]}
          >
            <mesh position={[0, -0.14, 0]} castShadow>
              <capsuleGeometry args={[0.085, 0.20, 4, 8]} />
              <meshStandardMaterial color="#37475C" />
            </mesh>

            <group position={[0, -0.29, 0.07]}>
              <mesh castShadow>
                <boxGeometry args={[0.19, 0.11, 0.29]} />
                <meshStandardMaterial color="#E5E3DB" />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};