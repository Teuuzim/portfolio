export interface Pointer {
  x: number;
  y: number;
}

/** Pointer position as -1..1 from the window center (y grows upward, like three.js). */
export function normalizePointer(clientX: number, clientY: number, width: number, height: number): Pointer {
  if (width <= 0 || height <= 0) return { x: 0, y: 0 };
  const clamp = (value: number) => Math.max(-1, Math.min(1, value));
  return {
    x: clamp((clientX / width) * 2 - 1),
    y: clamp(-((clientY / height) * 2 - 1)),
  };
}
