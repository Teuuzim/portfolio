"use client";

import { useEffect } from "react";
import { HERO_NAME, HERO_ROLE } from "@/constants/hero-constants";
import { usePreferences } from "@/components/providers/preferences-provider";
import { pick } from "@/helpers/localize";

const SESSION_KEY = "intro-played";
const [FIRST, ...REST] = HERO_NAME.split(" ");

/** Short branded intro, shown once per tab session. CSS removes it; this only remembers it played. */
export function PageLoader() {
  const { language } = usePreferences();

  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* private mode: the intro just plays again next visit */
    }
  }, []);

  return (
    <div aria-hidden className="page-loader fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-bg">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/3 h-80 w-80 glow [--glow:color-mix(in_srgb,var(--color-accent)_30%,transparent)]" />
        <div className="absolute bottom-1/4 right-1/4 h-80 w-80 glow [--glow:color-mix(in_srgb,var(--color-coral)_20%,transparent)]" />
      </div>
      <div className="relative flex w-full max-w-3xl flex-col items-center px-6 text-center">
        <span className="reveal inline-flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 text-3xl font-black text-white shadow-2xl shadow-accent/30 md:size-20 md:text-4xl" style={{ animationDelay: "0s" }}>
          {FIRST[0]}
        </span>
        <div className="mt-7 flex items-center gap-3 text-3xl font-black tracking-tight md:text-5xl">
          <span className="reveal" style={{ animationDelay: "0.06s" }}>{FIRST}</span>
          <span className="reveal text-gradient" style={{ animationDelay: "0.12s" }}>{REST.join(" ")}</span>
        </div>
        <p className="reveal mt-3 text-[10px] uppercase tracking-[0.4em] text-muted md:text-xs" style={{ animationDelay: "0.18s" }}>
          {pick(HERO_ROLE, language)}
        </p>
        <div className="reveal mt-10 h-[2px] w-full max-w-md overflow-hidden rounded-full bg-line" style={{ animationDelay: "0.22s" }}>
          <div className="intro-fill h-full w-full bg-gradient-to-r from-coral via-accent to-accent-2" />
        </div>
      </div>
    </div>
  );
}
