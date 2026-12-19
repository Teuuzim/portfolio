import { describe, expect, it } from 'vitest'
import { STACK, STACK_GROUPS, hoverColor, logoColor } from './stack-constants'

describe('hoverColor', () => {
  it('keeps brand colors that stand out', () => {
    expect(hoverColor('61DAFB')).toBe('#61DAFB')
  })

  it('follows the text color for near-black brands', () => {
    expect(hoverColor('000000')).toBe('var(--fg)')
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
    expect(logoColor('61DAFB')).toBe('#61DAFB')
  })

  it('swaps near-black brands for white so they show on the dark background', () => {
    expect(logoColor('000000')).toBe('#ffffff')
  })
})

describe('STACK_GROUPS', () => {
  it('gives every technology a group that exists', () => {
    const ids = new Set(STACK_GROUPS.map((group) => group.id))
    for (const item of STACK) expect(ids.has(item.group)).toBe(true)
  })

  it('has no empty group and no technology listed twice', () => {
    for (const group of STACK_GROUPS) {
      expect(STACK.some((item) => item.group === group.id)).toBe(true)
    }
    expect(new Set(STACK.map((item) => item.name)).size).toBe(STACK.length)
  })

  it('covers the technologies the site promises', () => {
    const names = STACK.map((item) => item.name)
    for (const expected of ['React', 'TypeScript', 'Python']) expect(names).toContain(expected)
  })
})
