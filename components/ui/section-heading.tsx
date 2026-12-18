import type { ReactNode } from "react";

export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mb-10 text-3xl font-bold tracking-tight sm:text-4xl">
      {children}
      <span className="mt-3 block h-1 w-16 rounded-full bg-gradient-to-r from-accent to-accent-2" />
    </h2>
  );
}
