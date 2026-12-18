"use client";

import { motion } from "motion/react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { pick } from "@/helpers/localize";
import type { Stat } from "@/types/portfolio-types";

export function AboutStatCard({ value, label, index }: Stat & { index: number }) {
  const { language } = usePreferences();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="glass gradient-border p-6 md:p-7"
    >
      <p className="text-gradient text-4xl font-extrabold md:text-5xl">{value}</p>
      <p className="mt-2 text-sm text-muted md:text-base">{pick(label, language)}</p>
    </motion.div>
  );
}
