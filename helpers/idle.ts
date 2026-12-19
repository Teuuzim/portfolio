const FALLBACK_DELAY = 200;

/**
 * Runs `callback` once the browser has nothing better to do, so heavy work (like downloading
 * three.js) starts after the first paint. `timeout` is the longest it may wait. Returns a cancel function.
 */
export function whenIdle(callback: () => void, timeout: number): () => void {
  if (typeof requestIdleCallback === "function") {
    const id = requestIdleCallback(callback, { timeout });
    return () => cancelIdleCallback(id);
  }
  const id = setTimeout(callback, FALLBACK_DELAY);
  return () => clearTimeout(id);
}
