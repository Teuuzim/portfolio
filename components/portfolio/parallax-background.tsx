"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useScene3D } from "@/hooks/use-scene-3d";

/** Ridge silhouettes drawn as SVG, so the layers cost a few hundred bytes instead of images. */
const RIDGES = [
  "M0 260 L120 190 L220 230 L360 130 L470 215 L600 150 L720 220 L860 110 L990 210 L1110 160 L1240 225 L1340 175 L1440 230 L1440 400 L0 400Z",
  "M0 300 L90 250 L200 285 L330 205 L450 275 L580 225 L700 285 L830 215 L960 280 L1090 235 L1220 290 L1440 240 L1440 400 L0 400Z",
  "M0 345 L140 315 L280 340 L430 295 L580 335 L740 300 L890 340 L1040 310 L1190 345 L1330 320 L1440 340 L1440 400 L0 400Z",
];

/** Layered sky that moves at different speeds while the first screen scrolls away. */
export function ParallaxBackground() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { damping: 50 });
  const farY = useTransform(progress, [0, 0.5], ["0%", "70%"]);
  const midY = useTransform(progress, [0, 0.5], ["0%", "40%"]);
  const scene3D = useScene3D();
  const planetX = useTransform(progress, [0, 0.5], ["0%", "-22%"]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
      <div className="nebula absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#05060f]" />
      {!scene3D && (
        <motion.div style={{ x: planetX }} className="absolute right-[8%] top-[16%] hidden md:block">
          <div className="relative size-44 rounded-full bg-[radial-gradient(circle_at_30%_30%,var(--accent-2),var(--accent)_55%,transparent_75%)] opacity-70 blur-[1px]">
            <div className="absolute -inset-x-10 top-1/2 h-8 -translate-y-1/2 -rotate-12 rounded-[50%] border border-fg/20" />
          </div>
        </motion.div>
      )}
      {RIDGES.map((path, index) => (
        <motion.svg
          key={path}
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          style={{ y: index === 0 ? farY : index === 1 ? midY : undefined, fill: `var(--m${index + 1})` }}
          className="absolute inset-x-0 bottom-0 h-[42%] w-full"
        >
          <path d={path} />
        </motion.svg>
      ))}
    </div>
  );
}
