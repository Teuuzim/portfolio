"use client";

import { usePreferences } from "@/components/providers/preferences-provider";
import { FlipWords } from "@/components/portfolio/flip-words";
import {
  FLIP_INTRO,
  FLIP_WORDS,
  HERO_ACTIONS,
  HERO_GREETING,
  HERO_LOCATION,
  HERO_NAME,
  HERO_ROLE,
  HERO_TAGLINE,
  STATS,
} from "@/constants/hero-constants";
import { HeroScene } from "@/components/sections/hero-scene";
import { pick } from "@/helpers/localize";

const PRIMARY = "bg-gradient-to-r from-accent to-accent-2 text-white hover:opacity-90";
const SECONDARY = "border border-line hover:border-accent";

export function Hero() {
  const { language } = usePreferences();
  const intro = pick(FLIP_INTRO, language);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28">
      <HeroScene />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-accent/25 blur-[120px]" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-accent-2/20 blur-[120px]" />
      </div>

      <div className="mx-auto w-full max-w-6xl">
        <p className="mb-4 text-sm uppercase tracking-[0.25em] text-accent-2">{HERO_LOCATION}</p>
        <p className="text-lg text-muted">{pick(HERO_GREETING, language)}</p>
        <h1 className="mt-1 text-5xl font-extrabold tracking-tight sm:text-7xl">{HERO_NAME}</h1>
        <p className="mt-4 max-w-2xl text-xl font-medium sm:text-2xl">{pick(HERO_ROLE, language)}</p>

        <p className="mt-6 text-2xl font-semibold sm:text-3xl" aria-live="off">
          {intro.before} <FlipWords words={pick(FLIP_WORDS, language)} />
          {intro.after && ` ${intro.after}`}
        </p>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {pick(HERO_TAGLINE, language)}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#work" className={`rounded-full px-6 py-3 text-sm font-semibold transition ${PRIMARY}`}>
            {pick(HERO_ACTIONS.projects, language)}
          </a>
          <a href="#contact" className={`rounded-full px-6 py-3 text-sm font-semibold transition ${SECONDARY}`}>
            {pick(HERO_ACTIONS.contact, language)}
          </a>
        </div>

        <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.value + stat.label.en}>
              <dd className="text-3xl font-bold">{stat.value}</dd>
              <dt className="mt-1 text-sm text-muted">{pick(stat.label, language)}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
