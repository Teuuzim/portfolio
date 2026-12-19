"use client";

import type { CSSProperties } from "react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { FlipWords } from "@/components/portfolio/flip-words";
import { HeroAstronaut } from "@/components/portfolio/hero-astronaut";
import { ParallaxBackground } from "@/components/portfolio/parallax-background";
import {
  FLIP_INTRO,
  FLIP_WORDS,
  HERO_ACTIONS,
  HERO_AVAILABLE,
  HERO_GREETING,
  HERO_LOCATION,
  HERO_NAME,
  HERO_ROLE,
  HERO_TAGLINE,
  SCROLL_LABEL,
} from "@/constants/hero-constants";
import { HeroScene } from "@/components/sections/hero-scene";
import { pick } from "@/helpers/localize";

/** Each line enters a beat after the previous one, once the intro loader is gone. */
const delay = (seconds: number): CSSProperties => ({ animationDelay: `calc(var(--intro-delay) + ${seconds}s)` });

export function Hero() {
  const { language } = usePreferences();
  const intro = pick(FLIP_INTRO, language);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden c-space pb-[60vh] pt-28 md:pb-24">
      <HeroScene />
      <ParallaxBackground />
      <HeroAstronaut />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="max-w-3xl text-center md:text-left">
          <div
            className="reveal mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card/60 px-3 py-1.5 backdrop-blur-md"
            style={delay(0.05)}
          >
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-mint opacity-75" />
              <span className="relative size-2 rounded-full bg-mint" />
            </span>
            <span className="text-[11px] uppercase tracking-[0.25em] text-muted">{pick(HERO_AVAILABLE, language)}</span>
          </div>

          <p className="reveal text-sm uppercase tracking-[0.25em] text-accent-2" style={delay(0.1)}>
            {HERO_LOCATION}
          </p>
          <p className="reveal mt-3 text-2xl font-light text-muted sm:text-3xl" style={delay(0.15)}>
            {pick(HERO_GREETING, language)} <span className="font-semibold text-fg">{HERO_NAME}</span>
          </p>
          <h1 className="reveal text-gradient mt-3 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl" style={delay(0.22)}>
            {pick(HERO_ROLE, language)}
          </h1>

          <p className="reveal mt-6 font-display text-2xl font-semibold sm:text-4xl" style={delay(0.3)} aria-live="off">
            {intro.before} <FlipWords words={pick(FLIP_WORDS, language)} className="font-black" />
            {intro.after && ` ${intro.after}`}
          </p>
          <p className="reveal mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg md:max-w-xl" style={delay(0.37)}>
            {pick(HERO_TAGLINE, language)}
          </p>

          <div className="reveal mt-9 flex flex-wrap justify-center gap-4 md:justify-start" style={delay(0.44)}>
            <a href="#contact" className="btn-primary">
              <span>{pick(HERO_ACTIONS.contact, language)}</span>
              <span aria-hidden>→</span>
            </a>
            <a href="#work" className="btn-ghost">
              {pick(HERO_ACTIONS.projects, language)}
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label={pick(SCROLL_LABEL, language)}
        className="reveal absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-muted transition-colors hover:text-fg md:flex"
        style={delay(1.2)}
      >
        <span>{pick(SCROLL_LABEL, language)}</span>
        <span className="relative block h-10 w-px overflow-hidden bg-line">
          <span className="scroll-hint-sweep absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-coral to-transparent" />
        </span>
      </a>
    </section>
  );
}
