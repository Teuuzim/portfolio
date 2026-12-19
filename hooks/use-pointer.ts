"use client";

import { useEffect, useRef, type RefObject } from "react";
import { normalizePointer, type Pointer } from "@/helpers/pointer";

/** Live pointer position (-1..1) in a ref, so the render loop can read it without re-rendering React. */
export function usePointer(): RefObject<Pointer> {
  const pointer = useRef<Pointer>({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current = normalizePointer(event.clientX, event.clientY, window.innerWidth, window.innerHeight);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return pointer;
}
