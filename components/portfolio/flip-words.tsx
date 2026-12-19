"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const INTERVAL_MS = 2400;

/**
 * Cycles through the words. The box is exactly as wide as the word on screen and glides to the next
 * width, so the text after it never sits far from a short word. Reduced-motion users get a plain swap.
 */
export function FlipWords({ words, className = "" }: { words: readonly string[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const [node, setNode] = useState<HTMLElement | null>(null);
  const [width, setWidth] = useState<number | null>(null);
  const reduced = useReducedMotion() ?? false;

  useEffect(() => {
    const timer = setInterval(() => setIndex((value) => (value + 1) % words.length), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [words.length]);

  // Measures the word that is on screen; during the exit the old word stays mounted, so the width holds until the next one arrives.
  useEffect(() => {
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(entry.borderBoxSize?.[0]?.inlineSize ?? node.offsetWidth);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [node]);

  const word = words[index % words.length];

  return (
    <motion.span
      className="relative inline-block whitespace-nowrap text-left align-bottom"
      animate={{ width: width ?? "auto" }}
      transition={{ duration: reduced ? 0 : 0.35, ease: "easeOut" }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          ref={setNode}
          className={`text-gradient inline-block ${className}`}
          initial={{ opacity: 0, y: reduced ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduced ? 0 : -12 }}
          transition={{ duration: reduced ? 0 : 0.35 }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}
