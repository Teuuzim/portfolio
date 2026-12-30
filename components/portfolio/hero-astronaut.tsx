"use client";

import Image from "next/image";
import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/** The hero portrait: it rises from the bottom edge, floats on its own and leans a little toward the pointer. */
export function HeroAstronaut() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(y, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      x.set((event.clientX / window.innerWidth - 0.5) * -14);
      y.set((event.clientY / window.innerHeight - 0.5) * -10);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-0 right-[4%] z-0 h-[min(80vh,34vw)] max-md:hidden xl:right-[7%] xl:h-[min(80vh,46vw)]"
    >
      <motion.div style={{ x: smoothX, y: smoothY }} className="relative h-full">
        <div className="absolute inset-x-[-12%] bottom-0 top-[-12%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(47_212_238/0.28),rgb(139_124_255/0.16)_55%,transparent)] blur-2xl" />
        <div className="hero-float h-full">
          <Image
            src="/art/portrait-v13.webp"
            alt=""
            width={601}
            height={1074}
            priority
            sizes="(min-width: 768px) 26vw, 1px"
            className="h-full w-auto max-w-none [mask-image:linear-gradient(to_bottom,black_68%,transparent_97%)]"
          />
        </div>
      </motion.div>
    </div>
  );
}
