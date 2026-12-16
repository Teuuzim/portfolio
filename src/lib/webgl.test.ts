import { describe, expect, it } from 'vitest'
import { shouldUse3D } from './webgl'

describe('shouldUse3D', () => {
  it('uses 3D when WebGL works and motion is welcome', () => {
    expect(shouldUse3D({ reducedMotion: false, webgl: true })).toBe(true)
  })

  it('falls back for reduced motion', () => {
    expect(shouldUse3D({ reducedMotion: true, webgl: true })).toBe(false)
  })

  it('falls back without WebGL', () => {
    expect(shouldUse3D({ reducedMotion: false, webgl: false })).toBe(false)
  })
})
