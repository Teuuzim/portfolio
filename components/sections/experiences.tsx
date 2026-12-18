"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { HeadlineText } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { EXPERIENCES, EXPERIENCE_EYEBROW, EXPERIENCE_HEADLINE } from "@/constants/experience-constants";
import { pick } from "@/helpers/localize";

export function Experiences() {
  const { language } = usePreferences();
  const list = useRef<HTMLOListElement>(null);
  // The gradient line fills as the visitor reads down the timeline.
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 50%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="c-space section-spacing">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <SectionHeader
            id="experience-title"
            eyebrow={pick(EXPERIENCE_EYEBROW, language)}
            title={<HeadlineText headline={pick(EXPERIENCE_HEADLINE, language)} />}
          />
        </Reveal>
        <ol ref={list} className="relative mt-14 space-y-10 pl-9 sm:pl-12">
          <span aria-hidden className="absolute bottom-0 left-[11px] top-2 w-px bg-line sm:left-[15px]" />
          <motion.span
            aria-hidden
            style={{ scaleY: fill }}
            className="absolute bottom-0 left-[11px] top-2 w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-coral sm:left-[15px]"
          />
          {EXPERIENCES.map((experience) => (
            <li key={experience.id} className="relative">
              <span
                aria-hidden
                className="absolute -left-9 top-6 flex size-6 items-center justify-center rounded-full bg-bg sm:-left-12 sm:size-8"
              >
                <span className="size-3 rounded-full bg-gradient-to-br from-accent to-coral shadow-lg shadow-accent/40 sm:size-4" />
              </span>
              <Reveal>
                <article className="glass gradient-border p-6 md:p-8">
                  <p className="text-gradient text-sm font-semibold">{pick(experience.period, language)}</p>
                  <h3 className="mt-2 text-xl font-bold sm:text-2xl">{pick(experience.title, language)}</h3>
                  <p className="text-muted">
                    {experience.company} · {pick(experience.place, language)}
                  </p>
                  <ul className="mt-5 space-y-3 text-muted">
                    {pick(experience.contents, language).map((line) => (
                      <li key={line} className="flex gap-3">
                        <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-coral" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
