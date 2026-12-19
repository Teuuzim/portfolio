/** Which panel is nearest to the screen, given how far (0 to 1) the pinned track has been scrolled. */
export function activeIndex(progress: number, total: number): number {
  if (total <= 1) return 0;
  const clamped = Math.min(1, Math.max(0, progress));
  return Math.round(clamped * (total - 1));
}
