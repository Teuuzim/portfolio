"use client";

import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { fadeUp, REVEAL_VIEWPORT, stagger } from "@/animations/ui-animations";
import { STACK, STACK_GROUPS, hoverColor, logoColor } from "@/constants/stack-constants";
import { pick } from "@/helpers/localize";

type Group = (typeof STACK_GROUPS)[number];

/** One category: a glass card whose technologies light up in their own brand color. */
export function StackGroup({ group, index, className = "" }: { group: Group; index: number; className?: string }) {
  const { language } = usePreferences();
  const items = STACK.filter((item) => item.group === group.id);

  return (
    <motion.section
      aria-labelledby={`stack-${group.id}`}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={REVEAL_VIEWPORT}
      transition={{ delay: index * 0.07 }}
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(160deg,rgba(139,124,255,0.10),rgba(13,16,32,0.6)_55%)] p-5 backdrop-blur-sm ${className}`}
    >
      <h3 id={`stack-${group.id}`} className="text-lg font-bold">
        {pick(group.title, language)}
      </h3>
      <p className="mt-1 text-sm text-muted">{pick(group.note, language)}</p>
      <motion.ul
        variants={stagger(0.05)}
        initial="hidden"
        whileInView="show"
        viewport={REVEAL_VIEWPORT}
        className="mt-4 flex flex-wrap gap-2"
      >
        {items.map((item) => (
          <motion.li
            key={item.name}
            variants={fadeUp}
            style={{ "--brand": hoverColor(item.icon.hex) } as CSSProperties}
            className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-3.5 text-sm transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[0_8px_24px_-10px_var(--brand)]"
          >
            <span className="grid size-7 place-items-center rounded-full bg-white/[0.06]">
              <svg viewBox="0 0 24 24" className="size-4" fill={logoColor(item.icon.hex)} aria-hidden>
                <path d={item.icon.path} />
              </svg>
            </span>
            {item.name}
          </motion.li>
        ))}
      </motion.ul>
    </motion.section>
  );
}
