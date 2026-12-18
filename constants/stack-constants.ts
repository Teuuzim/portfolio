import type { SimpleIcon } from 'simple-icons'
import {
  siCss,
  siExpress,
  siGit,
  siHtml5,
  siJavascript,
  siLaravel,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siReact,
  siTailwindcss,
} from 'simple-icons'

export const STACK: { label: string; icon: SimpleIcon }[] = [
  { label: 'react', icon: siReact },
  { label: 'next.js', icon: siNextdotjs },
  { label: 'javascript', icon: siJavascript },
  { label: 'html-5', icon: siHtml5 },
  { label: 'css', icon: siCss },
  { label: 'tailwind', icon: siTailwindcss },
  { label: 'node.js', icon: siNodedotjs },
  { label: 'express', icon: siExpress },
  { label: 'php', icon: siPhp },
  { label: 'laravel', icon: siLaravel },
  { label: 'mysql', icon: siMysql },
  { label: 'git', icon: siGit },
]

/** Near-black brand colors would vanish on the dark background, so those follow the text color instead. */
export function hoverColor(hex: string) {
  const value = parseInt(hex, 16)
  const luminance = (0.299 * (value >> 16) + 0.587 * ((value >> 8) & 255) + 0.114 * (value & 255)) / 255
  return luminance < 0.2 ? 'var(--fg)' : `#${hex}`
}

/** Near-black brands would vanish on the dark background, same rule as the 2D icons. */
export function logoColor(hex: string) {
  const color = hoverColor(hex)
  return color.startsWith('#') ? color : '#ffffff'
}
