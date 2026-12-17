/** Reads a theme channel like "85 25 139" from CSS into a color three understands. */
export function cssColor(name: string) {
  const [r, g, b] = getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(/\s+/)
  return `rgb(${r}, ${g}, ${b})`
}
