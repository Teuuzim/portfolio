"use client";

import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

/** The painted sky, which slides slower than the page while the first screen scrolls away. */
export function ParallaxBackground() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { damping: 50 });
  const y = useTransform(progress, [0, 0.4], ["0%", "18%"]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden bg-bg">
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        <Image
          src="/art/hero-bg-left.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[28%_center]"
        />
      </motion.div>
      {/* Darkens the left so the text stays readable, and melts the bottom into the page. */}
      <div className="absolute inset-0 bg-gradient-to-r from-bg/60 via-bg/10 to-transparent md:from-bg/55 md:via-bg/5" />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-transparent via-55% to-bg" />
    </div>
  );
}
