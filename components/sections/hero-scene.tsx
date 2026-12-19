"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "motion/react";
import { SceneBoundary } from "@/components/ui/scene-boundary";
import { useIdle } from "@/hooks/use-idle";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useScene3D } from "@/hooks/use-scene-3d";
import { usePointer } from "@/hooks/use-pointer";

// three.js only downloads for visitors who can run the scene, on a wide screen, after the first paint.
const HeroCanvas = dynamic(() => import("./hero-canvas"), { ssr: false });

/** Full-bleed 3D layer behind the hero text. Renders nothing for reduced motion, no WebGL or phones. */
export function HeroScene() {
  const capable = useScene3D();
  const wide = useMediaQuery("(min-width: 768px)");
  const idle = useIdle();
  const enabled = capable && wide && idle;
  const frame = useRef<HTMLDivElement>(null);
  const visible = useInView(frame);
  const pointer = usePointer();

  return (
    <div ref={frame} aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {enabled && (
        <SceneBoundary>
          <HeroCanvas active={visible} pointer={pointer} />
        </SceneBoundary>
      )}
    </div>
  );
}
