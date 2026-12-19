"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { ProjectPanel } from "@/components/projects/project-panel";
import { PREVIEW_WINDOW, PROJECTS, TRACK_SPRING } from "@/constants/projects-constants";
import { activeIndex } from "@/helpers/showcase";

/** Vertical scroll slides full-screen panels sideways while the section stays pinned to the screen. */
export function HorizontalShowcase() {
  const total = PROJECTS.length;
  const section = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (value) => setActive(activeIndex(value, total)));

  const x = useSpring(useTransform(scrollYProgress, [0, 1], ["0vw", `-${(total - 1) * 100}vw`]), TRACK_SPRING);
  const bar = useSpring(scrollYProgress, TRACK_SPRING);

  return (
    <div ref={section} style={{ height: `${total * 100}vh` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-0 top-1/3 size-72 glow [--glow:color-mix(in_srgb,var(--color-accent)_10%,transparent)]" />
          <div className="absolute bottom-1/3 right-0 size-80 glow [--glow:color-mix(in_srgb,var(--color-coral)_10%,transparent)]" />
        </div>
        <motion.ul style={{ x }} className="flex h-full will-change-transform">
          {PROJECTS.map((project, index) => (
            <ProjectPanel
              key={project.id}
              project={project}
              index={index}
              total={total}
              live={Math.abs(index - active) <= PREVIEW_WINDOW}
            />
          ))}
        </motion.ul>
        <motion.div
          aria-hidden
          style={{ scaleX: bar, transformOrigin: "0% 50%" }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-coral via-accent to-accent-2"
        />
      </div>
    </div>
  );
}
