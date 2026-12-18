"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView, useScroll } from "motion/react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { SceneBoundary } from "@/components/ui/scene-boundary";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { STACK, logoColor } from "@/constants/stack-constants";
import { STACK_HINT, STACK_LIST_LABEL, STACK_TITLE } from "@/constants/skills-constants";
import { pick } from "@/helpers/localize";
import { useScene3D } from "@/hooks/use-scene-3d";

const SkillsGlobeCanvas = dynamic(() => import("@/components/globe/skills-globe-canvas"), { ssr: false });

export function Skills() {
  const { language, theme } = usePreferences();
  const enabled = useScene3D();
  const frame = useRef<HTMLDivElement>(null);
  const visible = useInView(frame);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });

  return (
    <section aria-labelledby="stack-title" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading id="stack-title">{pick(STACK_TITLE, language)}</SectionHeading>
          <p className="mb-10 max-w-xl text-muted">{pick(STACK_HINT, language)}</p>
        </Reveal>

        {/* The list is always in the page: it is the 2D version and what crawlers and screen readers read. */}
        <ul aria-label={pick(STACK_LIST_LABEL, language)} className={enabled ? "sr-only" : "grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6"}>
          {STACK.map((item) => (
            <li key={item.label} className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-card p-4 text-sm">
              <svg viewBox="0 0 24 24" className="size-8" fill={logoColor(item.icon.hex, theme === "dark")} aria-hidden>
                <path d={item.icon.path} />
              </svg>
              {item.label}
            </li>
          ))}
        </ul>

        {enabled && (
          <div ref={frame} aria-hidden className="h-[26rem] w-full sm:h-[32rem]">
            <SceneBoundary>
              <SkillsGlobeCanvas active={visible} theme={theme} progress={scrollYProgress} />
            </SceneBoundary>
          </div>
        )}
      </div>
    </section>
  );
}
