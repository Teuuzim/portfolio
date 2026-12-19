import type { SimpleIcon } from 'simple-icons'
import type { Localized } from '@/types/portfolio-types'
import {
  siAngular,
  siC,
  siCss,
  siDocker,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLaravel,
  siMysql,
  siOpenjdk,
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siWhatsapp,
} from 'simple-icons'

export type StackGroupId = 'frontend' | 'backend' | 'data' | 'automation' | 'tools'

export interface StackItem {
  /** Lowercase tag shown on the 3D globe. */
  label: string
  /** Proper name shown on the cards. */
  name: string
  group: StackGroupId
  /** Brand icon from simple-icons, or a neutral glyph when the brand has none. */
  icon: Pick<SimpleIcon, 'path' | 'hex'>
}

/** A plain speech bubble for tools without a logo in simple-icons; not any brand's mark. */
const CHAT_GLYPH = {
  path: 'M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z',
  hex: '8B7CFF',
}

export const STACK_GROUPS: readonly { id: StackGroupId; title: Localized<string>; note: Localized<string> }[] = [
  {
    id: 'frontend',
    title: { pt: 'Front-end', en: 'Front-end' },
    note: { pt: 'Interfaces rápidas, acessíveis e bem acabadas.', en: 'Fast, accessible, polished interfaces.' },
  },
  {
    id: 'backend',
    title: { pt: 'Back-end', en: 'Back-end' },
    note: { pt: 'APIs e regras de negócio que sustentam o produto.', en: 'APIs and business rules behind the product.' },
  },
  {
    id: 'data',
    title: { pt: 'Dados', en: 'Data' },
    note: { pt: 'Bancos relacionais e backend gerenciado.', en: 'Relational databases and managed backend.' },
  },
  {
    id: 'automation',
    title: { pt: 'Automação', en: 'Automation' },
    note: { pt: 'Fluxos e integrações que tiram trabalho manual.', en: 'Flows and integrations that remove manual work.' },
  },
  {
    id: 'tools',
    title: { pt: 'Ferramentas', en: 'Tooling' },
    note: { pt: 'Versionamento, deploy e design no dia a dia.', en: 'Versioning, deploys and design every day.' },
  },
]

export const STACK: StackItem[] = [
  { label: 'react', name: 'React', group: 'frontend', icon: siReact },
  { label: 'next.js', name: 'Next.js', group: 'frontend', icon: siNextdotjs },
  { label: 'angular', name: 'Angular', group: 'frontend', icon: siAngular },
  { label: 'typescript', name: 'TypeScript', group: 'frontend', icon: siTypescript },
  { label: 'javascript', name: 'JavaScript', group: 'frontend', icon: siJavascript },
  { label: 'html-5', name: 'HTML5', group: 'frontend', icon: siHtml5 },
  { label: 'css', name: 'CSS', group: 'frontend', icon: siCss },
  { label: 'tailwind', name: 'Tailwind CSS', group: 'frontend', icon: siTailwindcss },
  { label: 'node.js', name: 'Node.js', group: 'backend', icon: siNodedotjs },
  { label: 'express', name: 'Express', group: 'backend', icon: siExpress },
  { label: 'python', name: 'Python', group: 'backend', icon: siPython },
  { label: 'java', name: 'Java', group: 'backend', icon: siOpenjdk },
  { label: 'c', name: 'C', group: 'backend', icon: siC },
  { label: 'php', name: 'PHP', group: 'backend', icon: siPhp },
  { label: 'laravel', name: 'Laravel', group: 'backend', icon: siLaravel },
  { label: 'mysql', name: 'MySQL', group: 'data', icon: siMysql },
  { label: 'postgresql', name: 'PostgreSQL', group: 'data', icon: siPostgresql },
  { label: 'supabase', name: 'Supabase', group: 'data', icon: siSupabase },
  { label: 'n8n', name: 'n8n', group: 'automation', icon: siN8n },
  { label: 'whatsapp', name: 'WhatsApp', group: 'automation', icon: siWhatsapp },
  { label: 'uchat', name: 'uChat', group: 'automation', icon: CHAT_GLYPH },
  { label: 'git', name: 'Git', group: 'tools', icon: siGit },
  { label: 'github', name: 'GitHub', group: 'tools', icon: siGithub },
  { label: 'docker', name: 'Docker', group: 'tools', icon: siDocker },
  { label: 'vercel', name: 'Vercel', group: 'tools', icon: siVercel },
  { label: 'figma', name: 'Figma', group: 'tools', icon: siFigma },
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
