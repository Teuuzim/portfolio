"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { easing } from "maath";
import type { RefObject } from "react";
import type { Pointer } from "@/helpers/pointer";

interface HeroCanvasProps {
  active: boolean;
  pointer: RefObject<Pointer>;
}

/** The camera drifts a little toward the pointer, so the stars shift with depth over the painting. */
function Rig({ pointer }: { pointer: RefObject<Pointer> }) {
  useFrame((state, delta) => {
    easing.damp3(state.camera.position, [pointer.current.x / 3, pointer.current.y / 3, 3], 0.6, delta);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroCanvas({ active, pointer }: HeroCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 60 }}
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
    >
      <Stars radius={60} depth={50} count={1800} factor={4} fade speed={0.5} />
      <Rig pointer={pointer} />
    </Canvas>
  );
}
