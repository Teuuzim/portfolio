"use client";

import Image from "next/image";
import { usePreferences } from "@/components/providers/preferences-provider";
import { PROJECT_LINK_LABEL } from "@/constants/projects-constants";
import { pick } from "@/helpers/localize";
import type { Project } from "@/types/portfolio-types";

export function ProjectCard({ project }: { project: Project }) {
  const { language } = usePreferences();

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition-colors hover:border-accent">
      {project.image ? (
        <Image
          src={project.image}
          alt={project.title}
          width={800}
          height={500}
          className="aspect-[16/10] w-full object-cover"
        />
      ) : (
        <div
          aria-hidden
          className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-accent/30 to-accent-2/20 text-5xl"
        >
          🤖
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <p className="mt-2 flex-1 text-muted">{pick(project.summary, language)}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
              {tag}
            </li>
          ))}
        </ul>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 text-sm font-semibold text-accent-2 hover:underline"
          >
            {pick(PROJECT_LINK_LABEL, language)} ↗
          </a>
        )}
      </div>
    </article>
  );
}
