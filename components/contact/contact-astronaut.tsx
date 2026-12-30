"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, type Variants } from "motion/react";
import { lookToward } from "@/helpers/look";

export type AstronautMood = "calm" | "happy" | "down";

/** Pointer distance, in pixels, at which the astronaut looks as far as it can. */
const LOOK_REACH = 420;
const LOOK_SPRING = { stiffness: 90, damping: 18 };
const MOOD_SPRING = { type: "spring", stiffness: 170, damping: 16 } as const;

/** Rotate around the group's own 0,0 (a shoulder, the neck). Motion ignores `transformOrigin` on SVG; it reads originX/Y. */
const PIVOT = { transformBox: "view-box", originX: "0px", originY: "0px" } as const;

const HEAD: Variants = {
  calm: { rotate: 0, y: 0, transition: MOOD_SPRING },
  happy: { rotate: -4, y: -5, transition: MOOD_SPRING },
  down: { rotate: 6, y: 4, transition: MOOD_SPRING },
};
const LEFT_ARM: Variants = {
  calm: { rotate: 28, transition: MOOD_SPRING },
  happy: { rotate: 58, transition: MOOD_SPRING },
  down: { rotate: 20, transition: MOOD_SPRING },
};
const RIGHT_ARM: Variants = {
  calm: { rotate: -28, transition: MOOD_SPRING },
  happy: { rotate: -128, transition: MOOD_SPRING },
  down: { rotate: -50, transition: MOOD_SPRING },
};
const WAVE: Variants = {
  calm: { rotate: 0 },
  happy: { rotate: [0, 16, -16, 0], transition: { duration: 0.75, repeat: Infinity, ease: "easeInOut" } },
  down: { rotate: 0 },
};
const WHEN_HAPPY: Variants = { calm: { opacity: 0 }, happy: { opacity: 1 }, down: { opacity: 0 } };
const UNLESS_HAPPY: Variants = { calm: { opacity: 1 }, happy: { opacity: 0 }, down: { opacity: 1 } };

function Arm() {
  return (
    <>
      <rect x="-13" y="-10" width="26" height="62" rx="13" fill="url(#astro-suit)" />
      <rect x="-13" y="38" width="26" height="9" rx="3" fill="#6a5be0" />
      <circle cy="57" r="14" fill="#8b7cff" />
    </>
  );
}

function Leg() {
  return (
    <>
      <rect x="-15" y="-10" width="30" height="42" rx="14" fill="url(#astro-suit)" />
      <path d="M-17 38a13 13 0 0 1 13-13h8a13 13 0 0 1 13 13v1a5 5 0 0 1-5 5h-24a5 5 0 0 1-5-5z" fill="#6a5be0" />
    </>
  );
}

/** Decorative mascot of the contact card: it follows the pointer and reacts to the buttons. */
export function ContactAstronaut({ mood }: { mood: AstronautMood }) {
  const slot = useRef<HTMLDivElement>(null);
  const visible = useInView(slot);
  const reducedMotion = useReducedMotion();
  const moving = visible && !reducedMotion;
  const [hovered, setHovered] = useState(false);

  const lookX = useMotionValue(0);
  const lookY = useMotionValue(0);
  const x = useSpring(lookX, LOOK_SPRING);
  const y = useSpring(lookY, LOOK_SPRING);
  const headX = useTransform(x, (value) => value * 5);
  const headY = useTransform(y, (value) => value * 3);
  const headTilt = useTransform(x, (value) => value * 3);
  // The face travels further than the helmet: that difference is what reads as depth.
  const faceX = useTransform(x, (value) => value * 15);
  const faceY = useTransform(y, (value) => value * 9);

  useEffect(() => {
    if (!moving) return;
    const onMove = (event: PointerEvent) => {
      if (!slot.current) return;
      const look = lookToward(event.clientX, event.clientY, slot.current.getBoundingClientRect(), LOOK_REACH);
      lookX.set(look.x);
      lookY.set(look.y);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [moving, lookX, lookY]);

  return (
    <div
      ref={slot}
      aria-hidden
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="mx-auto -mt-2 mb-4 aspect-[29/32] w-40 sm:-mt-6 sm:w-52"
    >
      <motion.svg viewBox="0 0 290 320" className="size-full overflow-visible" initial={false} animate={hovered ? "happy" : mood}>
        <defs>
          <linearGradient id="astro-suit" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ffffff" />
            <stop offset="1" stopColor="#c9c2ff" />
          </linearGradient>
          <linearGradient id="astro-helmet" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#dcd7ff" />
            <stop offset="1" stopColor="#9d90ff" />
          </linearGradient>
          <linearGradient id="astro-visor" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop stopColor="#2a1f6b" />
            <stop offset="1" stopColor="#0a0722" />
          </linearGradient>
          <linearGradient id="astro-cable" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#2fd4ee" stopOpacity="0" />
            <stop offset="1" stopColor="#2fd4ee" />
          </linearGradient>
        </defs>

        {[
          { cx: 34, cy: 62, r: 2.5, delay: 0 },
          { cx: 262, cy: 40, r: 2, delay: 0.9 },
          { cx: 248, cy: 268, r: 2.5, delay: 1.7 },
        ].map((star) => (
          <motion.circle
            key={star.cx}
            cx={star.cx}
            cy={star.cy}
            r={star.r}
            fill="#f2f4ff"
            initial={{ opacity: 0.7 }}
            animate={moving ? { opacity: [0.7, 0.15, 0.7] } : { opacity: 0.7 }}
            transition={moving ? { duration: 2.6, delay: star.delay, repeat: Infinity, ease: "easeInOut" } : undefined}
          />
        ))}

        <motion.g
          animate={moving ? { y: [0, -9, 0], rotate: [0, 1.5, 0] } : { y: 0, rotate: 0 }}
          transition={moving ? { duration: 4.2, repeat: Infinity, ease: "easeInOut" } : undefined}
        >
          <path d="M-10 262C30 300 62 226 98 232" fill="none" stroke="url(#astro-cable)" strokeWidth="4" strokeLinecap="round" />

          <g transform="translate(145 116)">
            {/* life-support backpack */}
            <rect x="-62" y="66" width="124" height="80" rx="22" fill="#4a3fb0" />

            {[-22, 22].map((hip) => (
              <g key={hip} transform={`translate(${hip} 146)`}>
                <Leg />
              </g>
            ))}

            <rect x="-48" y="62" width="96" height="92" rx="34" fill="url(#astro-suit)" />
            <rect x="-48" y="132" width="96" height="7" fill="#8b7cff" />
            <rect x="-25" y="92" width="50" height="30" rx="9" fill="#1b1546" />
            <circle cx="-12" cy="107" r="4.5" fill="#3ddc97" />
            <circle cx="1" cy="107" r="4.5" fill="#2fd4ee" />
            <circle cx="14" cy="107" r="4.5" fill="#ff7a6b" />

            <g transform="translate(-42 88)">
              <motion.g variants={LEFT_ARM} style={PIVOT}>
                <Arm />
              </motion.g>
            </g>
            <g transform="translate(42 88)">
              <motion.g variants={RIGHT_ARM} style={PIVOT}>
                <motion.g variants={moving ? WAVE : undefined} style={PIVOT}>
                  <Arm />
                </motion.g>
              </motion.g>
            </g>

            <motion.g style={{ x: headX, y: headY, rotate: headTilt, ...PIVOT }}>
              <motion.g variants={HEAD} style={PIVOT}>
                <path d="M62-52 74-88" stroke="#c9c2ff" strokeWidth="5" strokeLinecap="round" />
                <circle cx="75" cy="-91" r="13" fill="#ff7a6b" opacity="0.25" />
                <circle cx="75" cy="-91" r="7" fill="#ff7a6b" />
                <rect x="-101" y="-24" width="24" height="48" rx="12" fill="#6a5be0" />
                <rect x="77" y="-24" width="24" height="48" rx="12" fill="#6a5be0" />
                <rect x="-91" y="-78" width="182" height="156" rx="76" fill="url(#astro-helmet)" />
                <rect x="-71" y="-52" width="142" height="106" rx="50" fill="url(#astro-visor)" stroke="#6a5be0" strokeWidth="4" />

                <motion.g style={{ x: faceX, y: faceY }}>
                  <motion.g variants={UNLESS_HAPPY}>
                    <motion.g
                      animate={moving ? { scaleY: [1, 1, 0.08, 1, 1, 0.08, 1, 0.08, 1] } : { scaleY: 1 }}
                      transition={
                        moving
                          ? { duration: 6.5, times: [0, 0.38, 0.395, 0.415, 0.84, 0.855, 0.872, 0.888, 0.906], repeat: Infinity }
                          : undefined
                      }
                    >
                      <rect x="-37" y="-23" width="20" height="32" rx="10" fill="#2fd4ee" />
                      <rect x="17" y="-23" width="20" height="32" rx="10" fill="#2fd4ee" />
                    </motion.g>
                    <path d="M-10 20Q0 32 10 20" fill="none" stroke="#2fd4ee" strokeWidth="5" strokeLinecap="round" />
                  </motion.g>
                  <motion.g variants={WHEN_HAPPY}>
                    <path
                      d="M-41 0Q-27-26-13 0M13 0Q27-26 41 0"
                      fill="none"
                      stroke="#2fd4ee"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path d="M-14 15H14A14 15 0 0 1-14 15z" fill="#2fd4ee" stroke="#2fd4ee" strokeWidth="3" strokeLinejoin="round" />
                    <ellipse cx="-46" cy="15" rx="9" ry="5" fill="#ff7a6b" opacity="0.8" />
                    <ellipse cx="46" cy="15" rx="9" ry="5" fill="#ff7a6b" opacity="0.8" />
                  </motion.g>
                </motion.g>

                {/* reflection on the glass: it stays still while the face moves behind it */}
                <path d="M-54-14C-52-32-40-42-22-43" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="6" strokeLinecap="round" />
              </motion.g>
            </motion.g>
          </g>
        </motion.g>
      </motion.svg>
    </div>
  );
}
