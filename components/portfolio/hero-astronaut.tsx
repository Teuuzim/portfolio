"use client";

import Image from "next/image";
import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/** The hero illustration: it floats on its own and leans a little toward the pointer. */
export function HeroAstronaut() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(y, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      x.set((event.clientX / window.innerWidth - 0.5) * -26);
      y.set((event.clientY / window.innerHeight - 0.5) * -18);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-0 left-1/2 z-0 h-[52vh] -translate-x-1/2 md:bottom-auto md:left-auto md:right-[5%] md:top-1/2 md:h-[82vh] md:-translate-y-1/2 md:translate-x-0"
    >
      <motion.div style={{ x: smoothX, y: smoothY }} className="relative h-full">
        <div className="absolute inset-x-[-12%] bottom-0 top-[-12%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(47_212_238/0.28),rgb(139_124_255/0.16)_55%,transparent)] blur-2xl" />
        <div className="hero-float h-full">
          <Image
            src="/art/traveler.webp"
            alt=""
            width={681}
            height={1000}
            priority
            sizes="(min-width: 768px) 32vw, 60vw"
            className="h-full w-auto drop-shadow-[0_30px_60px_rgba(139,124,255,0.35)]"
          />
        </div>
      </motion.div>
    </div>
  );
}
