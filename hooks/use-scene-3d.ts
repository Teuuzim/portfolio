"use client";

import { useSyncExternalStore } from "react";
import { canUseWebGL, shouldUse3D } from "@/lib/webgl";

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeReduced(callback: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

const noopSubscribe = () => () => {};

/** True when the 3D scene may run: WebGL works and the visitor did not ask for less motion. */
export function useScene3D(): boolean {
  // On the server (and during hydration) this is false, so the page ships the 2D hero first.
  const reducedMotion = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => true,
  );
  const webgl = useSyncExternalStore(noopSubscribe, canUseWebGL, () => false);
  return shouldUse3D({ reducedMotion, webgl });
}
