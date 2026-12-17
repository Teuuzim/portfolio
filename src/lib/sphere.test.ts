import { describe, expect, it } from 'vitest'
import { fibonacciSphere } from './sphere'

describe('fibonacciSphere', () => {
  it('returns one point per item', () => {
    expect(fibonacciSphere(12, 2)).toHaveLength(12)
  })

  it('puts every point on the sphere', () => {
    for (const [x, y, z] of fibonacciSphere(12, 2)) {
      expect(Math.hypot(x, y, z)).toBeCloseTo(2)
    }
  })

  it('never stacks two points', () => {
    const points = fibonacciSphere(12, 1)
    points.forEach(([x, y, z], i) => {
      points.slice(i + 1).forEach(([a, b, c]) => {
        expect(Math.hypot(x - a, y - b, z - c)).toBeGreaterThan(0.5)
      })
    })
  })
})
