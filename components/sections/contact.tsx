"use client";

import { usePreferences } from "@/components/providers/preferences-provider";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { CONTACT_COPY } from "@/constants/contact-constants";
import { CONTACT_EMAIL, MY_SOCIALS, RESUME } from "@/constants/social-constants";
import { pick } from "@/helpers/localize";

export function Contact() {
  const { language } = usePreferences();

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-5 py-24">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <SectionHeading id="contact-title">{pick(CONTACT_COPY.title, language)}</SectionHeading>
          <p className="max-w-2xl text-lg text-muted">{pick(CONTACT_COPY.text, language)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="rounded-full bg-gradient-to-r from-accent to-accent-2 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              {CONTACT_EMAIL}
            </a>
            {MY_SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line px-6 py-3 text-sm font-semibold transition-colors hover:border-accent"
              >
                {social.name}
              </a>
            ))}
            <a
              href={pick(RESUME, language)}
              download
              className="rounded-full border border-line px-6 py-3 text-sm font-semibold transition-colors hover:border-accent"
            >
              {pick(CONTACT_COPY.resume, language)}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
