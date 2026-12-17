export type Point3 = [number, number, number]

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))

/** Spreads `count` points evenly over a sphere, so nothing clumps at the poles. */
export function fibonacciSphere(count: number, radius: number): Point3[] {
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - ((i + 0.5) / count) * 2
    const ring = Math.sqrt(1 - y * y)
    const angle = GOLDEN_ANGLE * i
    return [Math.cos(angle) * ring * radius, y * radius, Math.sin(angle) * ring * radius]
  })
}
