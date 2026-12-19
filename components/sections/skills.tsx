"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView, useScroll } from "motion/react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { SceneBoundary } from "@/components/ui/scene-boundary";
import { Reveal } from "@/components/ui/reveal";
import { HeadlineText } from "@/components/ui/headline";
import { SectionHeader } from "@/components/ui/section-header";
import { StackGroup } from "@/components/skills/stack-group";
import { STACK_GROUPS } from "@/constants/stack-constants";
import { STACK_HEADLINE, STACK_HINT, STACK_LIST_LABEL, STACK_TITLE } from "@/constants/skills-constants";
import { pick } from "@/helpers/localize";
import { useScene3D } from "@/hooks/use-scene-3d";

const SkillsGlobeCanvas = dynamic(() => import("@/components/globe/skills-globe-canvas"), { ssr: false });

export function Skills() {
  const { language } = usePreferences();
  const enabled = useScene3D();
  const frame = useRef<HTMLDivElement>(null);
  const visible = useInView(frame);
  // The globe code only downloads when the section is about to scroll into view.
  const near = useInView(frame, { once: true, margin: "400px 0px" });
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });

  return (
    <section aria-labelledby="stack-title" className="c-space section-spacing">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeader
            id="stack-title"
            eyebrow={pick(STACK_TITLE, language)}
            title={<HeadlineText headline={pick(STACK_HEADLINE, language)} />}
          />
          <p className="mb-10 mt-6 max-w-xl text-muted">{pick(STACK_HINT, language)}</p>
        </Reveal>

        <div className={enabled ? "grid items-center gap-10 lg:grid-cols-12" : ""}>
          {enabled && (
            <div ref={frame} aria-hidden className="h-[24rem] w-full sm:h-[30rem] lg:col-span-5">
              {near && (
                <SceneBoundary>
                  <SkillsGlobeCanvas active={visible} progress={scrollYProgress} />
                </SceneBoundary>
              )}
            </div>
          )}
          {/* The cards are always in the page: they are the 2D version and what crawlers and screen readers read. */}
          <div
            role="group"
            aria-label={pick(STACK_LIST_LABEL, language)}
            className={enabled ? "grid gap-4 sm:grid-cols-2 lg:col-span-7" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}
          >
            {STACK_GROUPS.map((group, index) => (
              <StackGroup
                key={group.id}
                group={group}
                index={index}
                className={enabled && STACK_GROUPS.length % 2 === 1 && index === STACK_GROUPS.length - 1 ? "sm:col-span-2" : ""}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
