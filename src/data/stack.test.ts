import { describe, expect, it } from 'vitest'
import { STACK, hoverColor } from './stack'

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
