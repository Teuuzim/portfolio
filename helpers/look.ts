import type { Pointer } from "@/helpers/pointer";

type Box = Pick<DOMRect, "left" | "top" | "width" | "height">;

/** Where a face should look to follow the pointer: -1..1 from its own center (y grows downward, like the screen). */
export function lookToward(clientX: number, clientY: number, face: Box, reach: number): Pointer {
  if (reach <= 0) return { x: 0, y: 0 };
  const clamp = (value: number) => Math.max(-1, Math.min(1, value));
  return {
    x: clamp((clientX - (face.left + face.width / 2)) / reach),
    y: clamp((clientY - (face.top + face.height / 2)) / reach),
  };
}
