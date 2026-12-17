import { describe, expect, it } from 'vitest'
import { STACK, hoverColor, logoColor } from './stack'

describe('hoverColor', () => {
  it('keeps brand colors that stand out', () => {
    expect(hoverColor('61DAFB')).toBe('#61DAFB')
  })

  it('follows the text color for near-black brands', () => {
    expect(hoverColor('000000')).toBe('rgb(var(--color-fg))')
  })
})

describe('STACK', () => {
  it('has a unique label and an icon path for each technology', () => {
    expect(new Set(STACK.map((item) => item.label)).size).toBe(STACK.length)
    for (const { icon } of STACK) expect(icon.path.length).toBeGreaterThan(0)
  })
})

describe('logoColor', () => {
  it('keeps the brand color in 3D', () => {
    expect(logoColor('61DAFB', true)).toBe('#61DAFB')
  })

  it('swaps near-black brands for a color that shows on each theme', () => {
    expect(logoColor('000000', true)).toBe('#ffffff')
    expect(logoColor('000000', false)).toBe('#1c1f2b')
  })
})
