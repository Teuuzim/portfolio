"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "motion/react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { SceneBoundary } from "@/components/ui/scene-boundary";
import { useScene3D } from "@/hooks/use-scene-3d";
import { usePointer } from "@/hooks/use-pointer";

// three.js only downloads for visitors who can actually run the scene.
const HeroCanvas = dynamic(() => import("./hero-canvas"), { ssr: false });

/** Full-bleed 3D layer behind the hero text. Renders nothing for reduced motion or no WebGL. */
export function HeroScene() {
  const { theme } = usePreferences();
  const enabled = useScene3D();
  const frame = useRef<HTMLDivElement>(null);
  const visible = useInView(frame);
  const pointer = usePointer();

  return (
    <div ref={frame} aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-60 md:opacity-100">
      {enabled && (
        <SceneBoundary>
          <HeroCanvas active={visible} theme={theme} pointer={pointer} />
        </SceneBoundary>
      )}
    </div>
  );
}
