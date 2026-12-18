"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import type { MotionValue } from "motion/react";
import { Color, type Group, type Mesh, type ShaderMaterial } from "three";
import { globeFragment, globeVertex } from "@/components/globe/globe-shader";
import { STACK, logoColor } from "@/constants/stack-constants";
import { fibonacciSphere } from "@/lib/sphere";
import type { Theme } from "@/types/portfolio-types";

const RADIUS = 2.2;
const POSITIONS = fibonacciSphere(STACK.length, RADIUS);

interface GlobeProps {
  theme: Theme;
  /** 0..1 while the section crosses the screen; each full scroll adds turns to the globe. */
  progress: MotionValue<number>;
}

function Planet({ theme, progress }: GlobeProps) {
  const group = useRef<Group>(null);
  const core = useRef<Mesh>(null!);
  const material = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({ uColor: { value: new Color("#8b7cff") }, uGlow: { value: new Color("#2fd4ee") } }),
    [],
  );

  useFrame((state, delta) => {
    if (group.current) {
      // Scroll sets the base angle; a slow drift keeps it alive while the page is still.
      const target = progress.get() * Math.PI * 3 + state.clock.elapsedTime * 0.12;
      group.current.rotation.y += (target - group.current.rotation.y) * Math.min(1, delta * 4);
      group.current.rotation.x = 0.25;
    }
    if (material.current) {
      material.current.uniforms.uColor.value.set(theme === "dark" ? "#8b7cff" : "#5a4bd6");
      material.current.uniforms.uGlow.value.set(theme === "dark" ? "#2fd4ee" : "#0b8fb0");
    }
  });

  return (
    <group ref={group}>
      <mesh ref={core}>
        <sphereGeometry args={[RADIUS * 0.8, 64, 64]} />
        <shaderMaterial
          ref={material}
          vertexShader={globeVertex}
          fragmentShader={globeFragment}
          uniforms={uniforms}
          transparent
        />
      </mesh>
      {STACK.map((item, index) => (
        <Html key={item.label} position={POSITIONS[index]} center occlude={[core]} zIndexRange={[10, 0]}>
          <span
            title={item.label}
            className="flex size-11 items-center justify-center rounded-full border border-line bg-card shadow-lg"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill={logoColor(item.icon.hex, theme === "dark")} aria-hidden>
              <path d={item.icon.path} />
            </svg>
          </span>
        </Html>
      ))}
    </group>
  );
}

export default function SkillsGlobeCanvas({ active, theme, progress }: GlobeProps & { active: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.2], fov: 45 }}
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      gl={{ alpha: true, antialias: true }}
    >
      <Planet theme={theme} progress={progress} />
    </Canvas>
  );
}
