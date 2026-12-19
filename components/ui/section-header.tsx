import type { ReactNode } from "react";

/** Small uppercase label above a large title, the same rhythm for every section. */
export function SectionHeader({ id, eyebrow, title }: { id: string; eyebrow: string; title: ReactNode }) {
  return (
    <header className="max-w-3xl">
      <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent-2">
        <span aria-hidden className="h-px w-10 bg-gradient-to-r from-accent to-accent-2" />
        {eyebrow}
      </p>
      <h2 id={id} className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
        {title}
      </h2>
    </header>
  );
}
