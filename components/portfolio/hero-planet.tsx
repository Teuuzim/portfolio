"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector3, type ShaderMaterial } from "three";
import { planetFragment, planetVertex, ringFragment, ringVertex } from "@/components/portfolio/planet-shader";

interface HeroPlanetProps {
  position: [number, number, number];
  scale: number;
}

/** A ringed gas giant behind the astronaut. It turns slowly, so the sky never feels frozen. */
export function HeroPlanet({ position, scale }: HeroPlanetProps) {
  const material = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uLight: { value: new Vector3(-1, 0.6, 1) } }), []);

  useFrame((state) => {
    if (material.current) material.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <group position={position} scale={scale} rotation={[0.95, 0, -0.4]}>
      <mesh rotation={[0, 0, 0]}>
        <sphereGeometry args={[1, 64, 64]} />
        <shaderMaterial ref={material} uniforms={uniforms} vertexShader={planetVertex} fragmentShader={planetFragment} />
      </mesh>
      <mesh rotation={[Math.PI / 2 - 0.15, 0, 0]}>
        <ringGeometry args={[1.35, 2.25, 128]} />
        <shaderMaterial
          vertexShader={ringVertex}
          fragmentShader={ringFragment}
          transparent
          depthWrite={false}
          side={2}
        />
      </mesh>
    </group>
  );
}
