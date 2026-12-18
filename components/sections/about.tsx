"use client";

import { usePreferences } from "@/components/providers/preferences-provider";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  ABOUT_PARAGRAPHS,
  ABOUT_TITLE,
  EDUCATION,
  SKILL_CHIPS_BOTTOM,
  SKILL_CHIPS_TOP,
  SKILLS_TITLE,
} from "@/constants/about-constants";
import { pick } from "@/helpers/localize";

export function About() {
  const { language } = usePreferences();

  return (
    <section id="about" aria-labelledby="about-title" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading id="about-title">{pick(ABOUT_TITLE, language)}</SectionHeading>
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              {pick(ABOUT_PARAGRAPHS, language).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <aside className="self-start rounded-2xl border border-line bg-card p-6">
              <h3 className="text-sm uppercase tracking-widest text-accent-2">{pick(EDUCATION.title, language)}</h3>
              <p className="mt-3 text-lg font-semibold">{pick(EDUCATION.degree, language)}</p>
              <p className="mt-1 text-muted">{EDUCATION.school}</p>
              <p className="mt-1 text-sm text-muted">{pick(EDUCATION.period, language)}</p>
            </aside>
          </div>
        </Reveal>

        <div className="mt-16">
          <h3 className="mb-5 text-sm uppercase tracking-widest text-muted">{pick(SKILLS_TITLE, language)}</h3>
          <div className="space-y-3">
            <Marquee items={SKILL_CHIPS_TOP} />
            <Marquee items={SKILL_CHIPS_BOTTOM} reverse />
          </div>
        </div>
      </div>
    </section>
  );
}
