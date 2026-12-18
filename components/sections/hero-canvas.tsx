"use client";

import { Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, Stars } from "@react-three/drei";
import { easing } from "maath";
import type { RefObject } from "react";
import { Astronaut } from "@/components/portfolio/astronaut";
import { HeroPlanet } from "@/components/portfolio/hero-planet";
import { useMediaQuery } from "@/hooks/use-media-query";
import type { Pointer } from "@/helpers/pointer";

interface HeroCanvasProps {
  active: boolean;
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

export default function HeroCanvas({ active, pointer }: HeroCanvasProps) {
  const mobile = useMediaQuery("(max-width: 853px)");

  return (
    <Canvas
      camera={{ position: [0, 1, 3], fov: 60 }}
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 3]} intensity={2.4} />
      <pointLight position={[-3, 1, -2]} intensity={25} color="#2fd4ee" />
      <pointLight position={[2, -2, 2]} intensity={12} color="#8b7cff" />
      <Stars radius={60} depth={40} count={2500} factor={3.5} fade speed={0.6} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={3} color="#8b7cff" position={[-4, 2, 3]} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={2.2} color="#2fd4ee" position={[4, 1, -3]} scale={[5, 4, 1]} />
        <Lightformer form="ring" intensity={2.5} color="#ff8fb0" position={[0, 4, 1]} scale={4} />
      </Environment>
      <HeroPlanet position={mobile ? [1.5, 2.5, -5] : [7.8, 1.6, -6]} scale={mobile ? 0.42 : 0.8} />
      <Suspense fallback={null}>
        <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.8}>
          <Astronaut
            target={mobile ? [0, -1.7, 0] : [1.7, -0.5, 0]}
            scale={mobile ? 0.62 : 1.15}
          />
        </Float>
      </Suspense>
      <Rig pointer={pointer} />
    </Canvas>
  );
}
