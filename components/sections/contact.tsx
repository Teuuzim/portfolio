"use client";

import { useState } from "react";
import { ContactAstronaut, type AstronautMood } from "@/components/contact/contact-astronaut";
import { usePreferences } from "@/components/providers/preferences-provider";
import { HeadlineText } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { CONTACT_COPY } from "@/constants/contact-constants";
import { CONTACT_EMAIL, MY_SOCIALS, RESUME } from "@/constants/social-constants";
import { pick } from "@/helpers/localize";

export function Contact() {
  const { language } = usePreferences();
  const [mood, setMood] = useState<AstronautMood>("calm");
  /** The astronaut reacts to the button under the pointer or the keyboard focus. */
  const reactWith = (reaction: AstronautMood) => ({
    onPointerEnter: () => setMood(reaction),
    onPointerLeave: () => setMood("calm"),
    onFocus: () => setMood(reaction),
    onBlur: () => setMood("calm"),
  });

  return (
    <section id="contact" aria-labelledby="contact-title" className="c-space section-spacing relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/3 top-1/3 h-80 w-80 glow [--glow:color-mix(in_srgb,var(--color-accent)_25%,transparent)]" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 glow [--glow:color-mix(in_srgb,var(--color-coral)_15%,transparent)]" />
      </div>
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="glass gradient-border p-8 text-center sm:p-14">
            <ContactAstronaut mood={mood} />
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent-2">
              {pick(CONTACT_COPY.eyebrow, language)}
            </p>
            <h2 id="contact-title" className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              <HeadlineText headline={pick(CONTACT_COPY.headline, language)} />
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base text-muted sm:text-lg">{pick(CONTACT_COPY.text, language)}</p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a href={`mailto:${CONTACT_EMAIL}`} className="btn-primary" {...reactWith("happy")}>
                <span>{pick(CONTACT_COPY.emailCta, language)}</span>
                <span aria-hidden>→</span>
              </a>
              <a href={pick(RESUME, language)} download className="btn-ghost" {...reactWith("down")}>
                {pick(CONTACT_COPY.resume, language)}
              </a>
            </div>
            <p className="mt-5 text-sm text-muted">{CONTACT_EMAIL}</p>

            <ul className="mt-8 flex flex-wrap justify-center gap-3">
              {MY_SOCIALS.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-accent"
                  >
                    {social.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
