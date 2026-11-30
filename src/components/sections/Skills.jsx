/*
  SKILLS
  - Bande typographique géante : les noms des technos défilent avec le scroll
    (deux lignes en sens opposés, une en encre, une en contour)
  - Soft skills en très grand ; au survol une vague pastel traverse la ligne
  - Technologies : icônes en vraie 3D (voir canvas/TechScene.jsx), icônes plates en repli
*/
import { lazy, Suspense, useRef, useState } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReveal } from '../../lib/useReveal'
import Orb from '../canvas/Orb'
import SafeBoundary from '../ui/SafeBoundary'
import { hasWebGL, prefersReducedMotion } from '../../lib/env'

import { TechIcon } from '../ui/TechIcons'
import { TECH_ICONS } from '../../data/techIcons'

const SOFT_SKILLS = [
  { name: 'Pédagogie', desc: 'Expliquer simplement les concepts complexes' },
  { name: "Travail d'équipe", desc: 'Collaboration et communication efficace' },
  { name: 'Autonomie', desc: 'Initiative et gestion de projet indépendante' },
  { name: 'Organisation', desc: 'Rigueur dans la gestion des priorités' },
  { name: 'Curiosité', desc: 'Veille technologique et apprentissage continu' },
]

const TECHNOLOGIES = ['csharp', 'dotnet', 'javascript', 'typescript', 'react', 'reactnative', 'expo', 'sql'].map(
  (id) => ({ id, ...TECH_ICONS[id] })
)

const TechScene = lazy(() => import('../canvas/TechScene'))

const BAND = TECHNOLOGIES.map((t) => t.name)

export default function Skills() {
  const root = useRef(null)
  const techList = useRef(null)
  const techHover = useRef(-1)
  const [webgl] = useState(hasWebGL)
  const [reduced] = useState(prefersReducedMotion)
  useReveal(root)

  // Les deux lignes de la bande glissent en sens opposés au fil du scroll
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const scrub = { trigger: '[data-band]', start: 'top bottom', end: 'bottom top', scrub: 0.6 }
        gsap.fromTo('[data-band-row="a"]', { xPercent: 0 }, { xPercent: -28, ease: 'none', scrollTrigger: scrub })
        gsap.fromTo('[data-band-row="b"]', { xPercent: -28 }, { xPercent: 0, ease: 'none', scrollTrigger: scrub })
      })
    },
    { scope: root }
  )

  return (
    <section id="skills" ref={root} className="section">
      <Orb size={400} shift={0.3} seed={7} className="hidden md:block" style={{ top: 40, right: -90 }} />

      <div className="section-container !pb-12">
        <h2 data-reveal="lines" className="display max-w-4xl">
          <span className="text-ink/55">Les outils et qualités que</span> j&apos;apporte à chaque projet.
        </h2>
      </div>

      {/* Bande typographique (décorative : les technos sont listées plus bas) */}
      <div data-band aria-hidden="true" className="band">
        <div data-band-row="a" className="band-row">
          {[...BAND, ...BAND].map((name, i) => (
            <span key={i} className={i % 2 ? 'band-word band-word--ghost' : 'band-word'}>
              {name}
            </span>
          ))}
        </div>
        <div data-band-row="b" className="band-row">
          {[...BAND, ...BAND].reverse().map((name, i) => (
            <span key={i} className={i % 2 ? 'band-word' : 'band-word band-word--ghost'}>
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="section-container !pt-12">
        <h3 className="section-subtitle">Soft skills</h3>
        <dl className="border-t border-line">
          {SOFT_SKILLS.map((skill) => (
            <div key={skill.name} className="soft-row">
              <dt data-reveal="lines" className="soft-name">
                {skill.name}
              </dt>
              <dd data-reveal="fade" className="soft-desc">
                {skill.desc}
              </dd>
            </div>
          ))}
        </dl>

        <h3 className="section-subtitle mt-24 md:mt-32">Technologies</h3>
        <div className="relative">
        <ul ref={techList} data-reveal="stagger" className="tech-strip" onPointerLeave={() => (techHover.current = -1)}>
          {TECHNOLOGIES.map((tech, i) => (
            <li
              key={tech.id}
              className="tech-cell"
              style={{ '--brand': tech.brand }}
              onPointerEnter={() => (techHover.current = i)}
            >
              <span className="tech-badge-icon" data-tech-anchor>
                <TechIcon id={tech.id} className="tech-logo" />
              </span>
              <span className="tech-name">{tech.name}</span>
            </li>
          ))}
        </ul>
        {webgl && (
          <SafeBoundary>
            <Suspense fallback={null}>
              <TechScene icons={TECHNOLOGIES} listRef={techList} hoverRef={techHover} reduced={reduced} />
            </Suspense>
          </SafeBoundary>
        )}
        </div>
      </div>
    </section>
  )
}
