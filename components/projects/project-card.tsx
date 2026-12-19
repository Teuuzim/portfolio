"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { PROJECT_LINK_LABEL, projectTint } from "@/constants/projects-constants";
import { pick } from "@/helpers/localize";
import type { Project } from "@/types/portfolio-types";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { language } = usePreferences();
  const [from, to] = projectTint(project.id);
  const tint = { "--t1": from, "--t2": to } as CSSProperties;

  return (
    <article
      style={tint}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(160deg,color-mix(in_srgb,var(--t1)_20%,#0b0d1c),#0b0d1c_55%,color-mix(in_srgb,var(--t2)_14%,#0b0d1c))] transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--t1)_60%,transparent)] hover:shadow-[0_24px_60px_-24px_var(--t1)]"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-3 right-5 z-10 font-display text-7xl font-bold text-white/[0.06]"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="relative aspect-[16/10] overflow-hidden">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            width={800}
            height={500}
            className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div aria-hidden className="flex size-full items-center justify-center bg-gradient-to-br from-accent/30 to-accent-2/20 text-5xl">
            🤖
          </div>
        )}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b0d1c] via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6 pt-4">
        <h3 className="text-2xl font-bold">{project.title}</h3>
        <p className="mt-2 flex-1 text-muted">{pick(project.summary, language)}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted">
              {tag}
            </li>
          ))}
        </ul>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[var(--t1)] hover:underline"
          >
            {pick(PROJECT_LINK_LABEL, language)} ↗
          </a>
        )}
      </div>
    </article>
  );
}
