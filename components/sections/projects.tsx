"use client";

import { useReducedMotion } from "motion/react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { HorizontalShowcase } from "@/components/projects/horizontal-showcase";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { PROJECTS, PROJECTS_TITLE } from "@/constants/projects-constants";
import { pick } from "@/helpers/localize";
import { useMediaQuery } from "@/hooks/use-media-query";

export function Projects() {
  const { language } = usePreferences();
  const reducedMotion = useReducedMotion() ?? false;
  const wide = useMediaQuery("(min-width: 1024px)");
  const heading = <SectionHeading id="work-title">{pick(PROJECTS_TITLE, language)}</SectionHeading>;

  return (
    <section id="work" aria-labelledby="work-title">
      {wide && !reducedMotion ? (
        <HorizontalShowcase heading={heading} />
      ) : (
        <div className="px-5 py-24">
          <div className="mx-auto max-w-6xl">
            {heading}
            <ul className="grid gap-6 md:grid-cols-2">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <Reveal className="h-full">
                    <ProjectCard project={project} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
