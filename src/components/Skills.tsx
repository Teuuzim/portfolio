import { lazy } from 'react'
import type { Language } from '../hooks/useLanguage'
import type { Theme } from '../hooks/useTheme'
import { translations } from '../data/translations'
import { STACK, hoverColor } from '../data/stack'
import skillsScene from '../assets/scenes/skills.webp'
import floatBrowser from '../assets/scenes/float-browser.webp'
import floatCode from '../assets/scenes/float-code.webp'
import floatDatabase from '../assets/scenes/float-database.webp'
import { FloatingScene, type Floater } from './FloatingScene'
import { Reveal } from './Reveal'
import { Scene3D } from './three/Scene3D'

const SKILLS_FLOATERS: Floater[] = [
  { src: floatBrowser, x: -6, y: 30, width: 18, depth: 1.3, period: 6, sway: -4 },
  { src: floatCode, x: 84, y: 4, width: 14, depth: 1.6, period: 5, sway: 6 },
  { src: floatDatabase, x: 86, y: 70, width: 11, depth: 1, period: 7, sway: 3 },
]

const SkillsGlobe3D = lazy(() => import('./three/SkillsGlobe3D'))

export function Skills({ language, theme }: { language: Language; theme: Theme }) {
  const { skills } = translations[language]

  return (
    <section id="skills" className="shell section grid items-center gap-12 lg:grid-cols-2">
      <Reveal from="left" className="order-2 lg:order-1">
        <Scene3D
          className="mx-auto w-full max-w-[480px]"
          aspect={904 / 885}
          fallback={<FloatingScene src={skillsScene} width={904} height={885} floaters={SKILLS_FLOATERS} />}
        >
          {(scene) => <SkillsGlobe3D {...scene} theme={theme} />}
        </Scene3D>
      </Reveal>

      <Reveal from="right" className="order-1 lg:order-2">
        <h2 className="section-title">{skills.whatIDo}</h2>
        <p className="section-subtitle">{skills.title}</p>

        <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-4" aria-label={skills.kicker}>
          {STACK.map(({ label, icon }) => (
            <li
              key={label}
              className="group flex w-14 flex-col items-center gap-1.5 text-muted transition-colors duration-200"
              style={{ '--brand': hoverColor(icon.hex) } as React.CSSProperties}
            >
              <svg
                role="img"
                aria-label={icon.title}
                viewBox="0 0 24 24"
                className="h-10 w-10 fill-current transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:text-[var(--brand)]"
              >
                <path d={icon.path} />
              </svg>
              <span className="text-[11px] leading-none" aria-hidden="true">
                {label}
              </span>
            </li>
          ))}
        </ul>

        <ul className="mt-10 space-y-4">
          {skills.groups.map((group) => (
            <li key={group.title} className="text-lg leading-snug text-muted">
              <span aria-hidden="true">⚡ </span>
              <span className="font-semibold text-fg">{group.title}:</span> {group.items.join(', ')}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
