"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { fadeUp, REVEAL_VIEWPORT } from "@/animations/ui-animations";

/** Fades a block in once as it scrolls into view. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={REVEAL_VIEWPORT}
    >
      {children}
    </motion.div>
  );
}
