"use client";

import { useReducedMotion } from "motion/react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { HorizontalShowcase } from "@/components/projects/horizontal-showcase";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/ui/reveal";
import { HeadlineText } from "@/components/ui/headline";
import { SectionHeader } from "@/components/ui/section-header";
import { PROJECTS, PROJECTS_EYEBROW, PROJECTS_HEADLINE } from "@/constants/projects-constants";
import { pick } from "@/helpers/localize";
import { useMediaQuery } from "@/hooks/use-media-query";

export function Projects() {
  const { language } = usePreferences();
  const reducedMotion = useReducedMotion() ?? false;
  const wide = useMediaQuery("(min-width: 1024px)");
  const heading = (
    <div className="mx-auto mb-10 max-w-6xl">
      <SectionHeader
        id="work-title"
        eyebrow={pick(PROJECTS_EYEBROW, language)}
        title={<HeadlineText headline={pick(PROJECTS_HEADLINE, language)} />}
      />
    </div>
  );

  return (
    <section id="work" aria-labelledby="work-title">
      {wide && !reducedMotion ? (
        <>
          <div className="c-space pt-24">{heading}</div>
          <HorizontalShowcase />
        </>
      ) : (
        <div className="c-space section-spacing">
          <div className="mx-auto max-w-6xl">
            {heading}
            <ul className="grid gap-6 md:grid-cols-2">
              {PROJECTS.map((project, index) => (
                <li key={project.id}>
                  <Reveal className="h-full">
                    <ProjectCard project={project} index={index} />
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
