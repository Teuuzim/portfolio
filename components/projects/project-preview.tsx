"use client";

import Image from "next/image";
import type { CSSProperties, MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { usePreferences } from "@/components/providers/preferences-provider";
import {
  PROJECT_LINK_LABEL,
  PROJECT_LIVE_LABEL,
  PROJECT_PREVIEW_LABEL,
  TILT_RANGE,
  TILT_SPRING,
} from "@/constants/projects-constants";
import { pick } from "@/helpers/localize";
import type { Project } from "@/types/portfolio-types";

const BADGE = "rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] backdrop-blur-md";

interface Props {
  project: Project;
  index: number;
  total: number;
  /** Mounts the live site; false keeps only the screenshot underneath. */
  live: boolean;
}

/** A browser-like window that leans toward the pointer and shows the real site when it is near the screen. */
export function ProjectPreview({ project, index, total, live }: Props) {
  const { language } = usePreferences();
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(pointerY, [0, 1], TILT_RANGE.x), TILT_SPRING);
  const rotateY = useSpring(useTransform(pointerX, [0, 1], TILT_RANGE.y), TILT_SPRING);
  const showSite = live && Boolean(project.demo);

  const lean = (event: MouseEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - box.left) / box.width);
    pointerY.set((event.clientY - box.top) / box.height);
  };
  const settle = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <div style={{ perspective: "1400px" }} className="relative">
      <motion.div
        onMouseMove={lean}
        onMouseLeave={settle}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d1c] shadow-2xl shadow-black/50"
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-50"
          style={{ background: "linear-gradient(135deg, var(--t1), transparent 55%, var(--t2))" } as CSSProperties}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[12rem] font-black leading-none text-white/10"
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        {project.image && (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="pointer-events-none select-none object-cover object-top"
          />
        )}

        {showSite && (
          <iframe
            src={project.demo}
            title={project.title}
            loading="lazy"
            tabIndex={-1}
            sandbox="allow-scripts allow-same-origin"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute left-0 top-0 select-none border-0 bg-white"
            style={{ width: "180%", height: "180%", transform: "scale(0.5556)", transformOrigin: "top left" }}
          />
        )}

        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.07),transparent_45%)]" />

        <div style={{ transform: "translateZ(70px)" }} className="pointer-events-none absolute left-5 right-5 top-5 flex items-center justify-between">
          <span className={`${BADGE} inline-flex items-center gap-2 text-white`}>
            {showSite && (
              <span className="relative flex size-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-mint opacity-75" />
                <span className="relative size-1.5 rounded-full bg-mint" />
              </span>
            )}
            {pick(showSite ? PROJECT_LIVE_LABEL : PROJECT_PREVIEW_LABEL, language)}
          </span>
          <span className={`${BADGE} text-white/70`}>
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            style={{ transform: "translateZ(80px)" }}
            className={`${BADGE} absolute bottom-5 right-5 px-4 py-2 text-xs text-white hover:border-white/40`}
          >
            {pick(PROJECT_LINK_LABEL, language)} ↗
          </a>
        )}
      </motion.div>
    </div>
  );
}
