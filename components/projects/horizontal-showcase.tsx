"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ProjectCard } from "@/components/projects/project-card";
import { PROJECTS } from "@/constants/projects-constants";

/** Vertical scroll slides the cards sideways while the section stays pinned to the screen. */
export function HorizontalShowcase({ heading }: { heading: React.ReactNode }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  // Reads the real widths on every frame, so a resize never leaves the last card cut off.
  const x = useTransform(scrollYProgress, (progress) => {
    const node = track.current;
    if (!node) return 0;
    const overflow = Math.max(0, node.scrollWidth - window.innerWidth + 48);
    return -progress * overflow;
  });

  return (
    <div ref={section} style={{ height: `${PROJECTS.length * 55 + 45}vh` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden px-5 pt-20">
        <div className="mx-auto w-full max-w-6xl">{heading}</div>
        <motion.ul ref={track} style={{ x }} className="flex w-max gap-6 pl-[max(1.25rem,calc((100vw-72rem)/2))] pr-6">
          {PROJECTS.map((project, index) => (
            <li key={project.id} className="w-[26rem] shrink-0">
              <ProjectCard project={project} index={index} />
            </li>
          ))}
        </motion.ul>
      </div>
    </div>
  );
}
