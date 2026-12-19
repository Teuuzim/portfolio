"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { PROJECT_LINK_LABEL } from "@/constants/projects-constants";
import { pick } from "@/helpers/localize";
import type { Project } from "@/types/portfolio-types";

/** Each project borrows the colors of its own brand, so the row reads as a collection and not one repeated card. */
const TINTS: Record<string, readonly [string, string]> = {
  "eco-gold": ["#e6b84a", "#3ddc97"],
  "in-and-out-beauty": ["#f472b6", "#c9a27e"],
  "casa-do-fiat": ["#ff5a5f", "#ff9f43"],
  "jota-auto-pecas": ["#9aa4b8", "#2fd4ee"],
  "crm-autopecas": ["#2fd4ee", "#8b7cff"],
  chatbots: ["#8b7cff", "#ec4899"],
};
const DEFAULT_TINT = ["#8b7cff", "#2fd4ee"] as const;

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { language } = usePreferences();
  const [from, to] = TINTS[project.id] ?? DEFAULT_TINT;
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
