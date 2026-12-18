"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { easing } from "maath";
import type { Group } from "three";
interface AstronautProps {
  /** Where the astronaut settles, after floating in from above. */
  target: [number, number, number];
  scale: number;
}

const SUIT = "#f4f6ff";
const ACCENT = "#8b7cff";
const JOINT = "#2a2f48";

/** An astronaut built from primitives: capsules for limbs, a sphere helmet and a glossy visor. */
export function Astronaut({ target, scale }: AstronautProps) {
  const root = useRef<Group>(null);
  const leftArm = useRef<Group>(null);
  const rightArm = useRef<Group>(null);
  const leftLeg = useRef<Group>(null);
  const rightLeg = useRef<Group>(null);
  const suit = SUIT;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const group = root.current;
    if (group) {
      // Drift in from above, then keep turning slowly.
      easing.damp3(group.position, target, 0.9, delta);
      group.rotation.y = -0.5 + Math.sin(t * 0.25) * 0.35;
      group.rotation.z = Math.sin(t * 0.4) * 0.06;
    }
    if (leftArm.current) leftArm.current.rotation.z = 0.5 + Math.sin(t * 0.9) * 0.12;
    if (rightArm.current) rightArm.current.rotation.z = -0.5 - Math.sin(t * 0.9 + 1) * 0.12;
    if (leftLeg.current) leftLeg.current.rotation.x = Math.sin(t * 0.7) * 0.14;
    if (rightLeg.current) rightLeg.current.rotation.x = -Math.sin(t * 0.7) * 0.14;
  });

  return (
    <group ref={root} position={[target[0], target[1] + 3, target[2]]} scale={scale} dispose={null}>
      {/* torso */}
      <mesh position={[0, 0, 0]} scale={[1, 1, 0.8]}>
        <capsuleGeometry args={[0.34, 0.5, 8, 24]} />
        <meshStandardMaterial color={suit} roughness={0.55} />
      </mesh>
      {/* life-support backpack */}
      <RoundedBox args={[0.55, 0.7, 0.24]} radius={0.07} position={[0, 0.05, -0.34]}>
        <meshStandardMaterial color={suit} roughness={0.6} />
      </RoundedBox>
      {/* backpack nozzles and a status strip */}
      {[-0.15, 0.15].map((x) => (
        <mesh key={x} position={[x, -0.34, -0.36]}>
          <cylinderGeometry args={[0.07, 0.09, 0.14, 16]} />
          <meshStandardMaterial color={JOINT} roughness={0.4} metalness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 0.3, -0.46]}>
        <boxGeometry args={[0.36, 0.03, 0.01]} />
        <meshStandardMaterial color="#2fd4ee" emissive="#2fd4ee" emissiveIntensity={1.4} />
      </mesh>
      {/* chest control panel */}
      <RoundedBox args={[0.3, 0.2, 0.05]} radius={0.02} position={[0, 0.1, 0.27]}>
        <meshStandardMaterial color={JOINT} roughness={0.4} />
      </RoundedBox>
      {[-0.08, 0, 0.08].map((x, index) => (
        <mesh key={x} position={[x, 0.1, 0.3]}>
          <cylinderGeometry args={[0.025, 0.025, 0.02, 16]} />
          <meshStandardMaterial
            color={index === 1 ? "#ff6b6b" : ACCENT}
            emissive={index === 1 ? "#ff6b6b" : ACCENT}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
      {/* belt */}
      <mesh position={[0, -0.28, 0]} scale={[1, 1, 0.8]}>
        <torusGeometry args={[0.34, 0.045, 12, 32]} />
        <meshStandardMaterial color={ACCENT} roughness={0.4} />
      </mesh>

      {/* helmet, neck ring, visor, antenna */}
      <mesh position={[0, 0.58, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.27, 0.06, 12, 32]} />
        <meshStandardMaterial color={JOINT} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.84, 0]}>
        <sphereGeometry args={[0.39, 32, 32]} />
        <meshStandardMaterial color={suit} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.86, 0.27]} scale={[0.95, 0.72, 0.55]}>
        <sphereGeometry args={[0.31, 32, 32]} />
        <meshPhysicalMaterial
          color="#0a0f24"
          metalness={0.9}
          roughness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.03}
          iridescence={1}
          iridescenceIOR={1.6}
          envMapIntensity={1.6}
        />
      </mesh>
      {/* comms pods on both sides of the helmet */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.39, 0.84, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.1, 0.1, 0.08, 20]} />
          <meshStandardMaterial color={ACCENT} roughness={0.35} metalness={0.4} />
        </mesh>
      ))}
      <mesh position={[0.2, 1.2, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.22, 8]} />
        <meshStandardMaterial color={JOINT} />
      </mesh>
      <mesh position={[0.2, 1.32, 0]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshStandardMaterial color="#ff6b6b" emissive="#ff6b6b" emissiveIntensity={1} />
      </mesh>

      {/* arms: pivot at the shoulder so the swing looks natural */}
      <group ref={leftArm} position={[-0.42, 0.28, 0]} rotation={[0, 0, 0.5]}>
        <mesh position={[0, -0.28, 0]}>
          <capsuleGeometry args={[0.12, 0.34, 8, 16]} />
          <meshStandardMaterial color={suit} roughness={0.55} />
        </mesh>
        <mesh position={[0, -0.6, 0]}>
          <sphereGeometry args={[0.14, 16, 16]} />
          <meshStandardMaterial color={ACCENT} roughness={0.4} />
        </mesh>
      </group>
      <group ref={rightArm} position={[0.42, 0.28, 0]} rotation={[0, 0, -0.5]}>
        <mesh position={[0, -0.28, 0]}>
          <capsuleGeometry args={[0.12, 0.34, 8, 16]} />
          <meshStandardMaterial color={suit} roughness={0.55} />
        </mesh>
        <mesh position={[0, -0.6, 0]}>
          <sphereGeometry args={[0.14, 16, 16]} />
          <meshStandardMaterial color={ACCENT} roughness={0.4} />
        </mesh>
      </group>

      {/* legs: pivot at the hip */}
      <group ref={leftLeg} position={[-0.17, -0.5, 0]}>
        <mesh position={[0, -0.3, 0]}>
          <capsuleGeometry args={[0.14, 0.4, 8, 16]} />
          <meshStandardMaterial color={suit} roughness={0.55} />
        </mesh>
        <RoundedBox args={[0.26, 0.16, 0.38]} radius={0.06} position={[0, -0.66, 0.05]}>
          <meshStandardMaterial color={JOINT} roughness={0.5} />
        </RoundedBox>
      </group>
      <group ref={rightLeg} position={[0.17, -0.5, 0]}>
        <mesh position={[0, -0.3, 0]}>
          <capsuleGeometry args={[0.14, 0.4, 8, 16]} />
          <meshStandardMaterial color={suit} roughness={0.55} />
        </mesh>
        <RoundedBox args={[0.26, 0.16, 0.38]} radius={0.06} position={[0, -0.66, 0.05]}>
          <meshStandardMaterial color={JOINT} roughness={0.5} />
        </RoundedBox>
      </group>
    </group>
  );
}
