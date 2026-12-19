"use client";

import type { CSSProperties } from "react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { ProjectPreview } from "@/components/projects/project-preview";
import { projectTint } from "@/constants/projects-constants";
import { pick } from "@/helpers/localize";
import type { Project } from "@/types/portfolio-types";

interface Props {
  project: Project;
  index: number;
  total: number;
  live: boolean;
}

/** One full-screen slide: the story on the left, the live preview on the right. */
export function ProjectPanel({ project, index, total, live }: Props) {
  const { language } = usePreferences();
  const [from, to] = projectTint(project.id);
  const tint = { "--t1": from, "--t2": to } as CSSProperties;

  return (
    <li style={tint} className="flex h-screen w-screen shrink-0 items-center justify-center px-6 pt-16 md:px-20">
      <div className="grid w-full max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <h3 className="text-4xl font-bold leading-tight xl:text-5xl">{project.title}</h3>
          <p className="mt-5 text-lg leading-relaxed text-muted">{pick(project.summary, language)}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted">
                {tag}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <ProjectPreview project={project} index={index} total={total} live={live} />
        </div>
      </div>
    </li>
  );
}
