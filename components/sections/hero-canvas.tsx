"use client";

import { Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import { easing } from "maath";
import type { RefObject } from "react";
import { Astronaut } from "@/components/portfolio/astronaut";
import { useMediaQuery } from "@/hooks/use-media-query";
import type { Pointer } from "@/helpers/pointer";
import type { Theme } from "@/types/portfolio-types";

interface HeroCanvasProps {
  active: boolean;
  theme: Theme;
  pointer: RefObject<Pointer>;
}

/** The camera drifts a little toward the pointer, so the scene feels alive without any click. */
function Rig({ pointer }: { pointer: RefObject<Pointer> }) {
  useFrame((state, delta) => {
    easing.damp3(state.camera.position, [pointer.current.x / 5, 1 + pointer.current.y / 5, 3], 0.5, delta);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroCanvas({ active, theme, pointer }: HeroCanvasProps) {
  const mobile = useMediaQuery("(max-width: 853px)");

  return (
    <Canvas
      camera={{ position: [0, 1, 3], fov: 60 }}
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={theme === "dark" ? 0.7 : 1.1} />
      <directionalLight position={[3, 4, 3]} intensity={theme === "dark" ? 2.4 : 2} />
      <pointLight position={[-3, 1, -2]} intensity={25} color="#2fd4ee" />
      <pointLight position={[2, -2, 2]} intensity={12} color="#8b7cff" />
      {theme === "dark" && <Stars radius={60} depth={40} count={2500} factor={3.5} fade speed={0.6} />}
      <Suspense fallback={null}>
        <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.8}>
          <Astronaut
            theme={theme}
            target={mobile ? [0, -1.7, 0] : [1.7, -0.5, 0]}
            scale={mobile ? 0.62 : 1.15}
          />
        </Float>
      </Suspense>
      <Rig pointer={pointer} />
    </Canvas>
  );
}
