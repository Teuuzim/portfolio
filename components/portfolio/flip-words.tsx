"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const INTERVAL_MS = 2400;

/** Cycles through the words. Reduced-motion users get the swap without the slide. */
export function FlipWords({ words, className = "" }: { words: readonly string[]; className?: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((value) => (value + 1) % words.length), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [words.length]);

  const word = words[index % words.length];

  return (
    <span className="relative inline-block min-w-[7ch] text-left align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          className={`text-gradient inline-block ${className}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
