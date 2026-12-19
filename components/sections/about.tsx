"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { AboutStatCard } from "@/components/about/about-stat-card";
import { usePreferences } from "@/components/providers/preferences-provider";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import {
  ABOUT_EYEBROW,
  ABOUT_HEADLINE,
  ABOUT_PARAGRAPHS,
  EDUCATION,
  SKILL_CHIPS_BOTTOM,
  SKILL_CHIPS_TOP,
  SKILLS_TITLE,
} from "@/constants/about-constants";
import { STATS } from "@/constants/hero-constants";
import { pick } from "@/helpers/localize";

export function About() {
  const { language } = usePreferences();
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const auroraY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const auroraOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 0.7, 0.2]);
  const headline = pick(ABOUT_HEADLINE, language);

  return (
    <section ref={section} id="about" aria-labelledby="about-title" className="c-space section-spacing relative overflow-hidden">
      <motion.div aria-hidden style={{ y: auroraY, opacity: auroraOpacity }} className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/3 h-72 w-72 glow [--glow:color-mix(in_srgb,var(--color-accent)_30%,transparent)]" />
        <div className="absolute bottom-1/4 right-1/4 h-80 w-80 glow [--glow:color-mix(in_srgb,var(--color-coral)_20%,transparent)]" />
      </motion.div>

      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeader
            id="about-title"
            eyebrow={pick(ABOUT_EYEBROW, language)}
            title={
              <>
                {headline.plain} <span className="text-gradient">{headline.highlight}</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="glass gradient-border p-7 md:p-9">
              <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
                {pick(ABOUT_PARAGRAPHS, language).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 border-t border-line pt-6">
                <h3 className="text-xs uppercase tracking-[0.3em] text-accent-2">{pick(EDUCATION.title, language)}</h3>
                <p className="mt-3 text-lg font-semibold">{pick(EDUCATION.degree, language)}</p>
                <p className="mt-1 text-muted">
                  {EDUCATION.school} · {pick(EDUCATION.period, language)}
                </p>
              </div>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {STATS.map((stat, index) => (
              <AboutStatCard key={stat.value + stat.label.en} {...stat} index={index} />
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h3 className="mb-5 text-xs uppercase tracking-[0.3em] text-muted">{pick(SKILLS_TITLE, language)}</h3>
          <div className="space-y-3">
            <Marquee items={SKILL_CHIPS_TOP} />
            <Marquee items={SKILL_CHIPS_BOTTOM} reverse />
          </div>
        </div>
      </div>
    </section>
  );
}
