"use client";

import { usePreferences } from "@/components/providers/preferences-provider";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { EXPERIENCES, EXPERIENCE_TITLE } from "@/constants/experience-constants";
import { pick } from "@/helpers/localize";

export function Experiences() {
  const { language } = usePreferences();

  return (
    <section id="experience" aria-labelledby="experience-title" className="px-5 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading id="experience-title">{pick(EXPERIENCE_TITLE, language)}</SectionHeading>
        <ol className="relative space-y-10 border-l border-line pl-8">
          {EXPERIENCES.map((experience) => (
            <li key={experience.id} className="relative">
              <span
                aria-hidden
                className="absolute -left-[39px] top-2 h-3 w-3 rounded-full bg-gradient-to-r from-accent to-accent-2 ring-4 ring-bg"
              />
              <Reveal>
                <p className="text-sm text-accent-2">{pick(experience.period, language)}</p>
                <h3 className="mt-1 text-xl font-semibold">{pick(experience.title, language)}</h3>
                <p className="text-muted">
                  {experience.company} · {pick(experience.place, language)}
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-accent">
                  {pick(experience.contents, language).map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
