/*
  SKILLS
  - Bande typographique géante : les mots-clés de l'accroche défilent avec le scroll
    (deux lignes en sens opposés, une en encre, une en contour)
  - Soft skills en très grand ; au survol une vague pastel traverse la ligne
  - Technologies : anneau d'icônes 3D (canvas/Ring.jsx) ; la techno au premier plan
    s'affiche en très grand, survoler un nom dans la liste la fait venir devant
*/
import { useRef, useState, useSyncExternalStore } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReveal } from '../../lib/useReveal'
import Orb from '../canvas/Orb'
import View3D from '../canvas/View3D'
import { RING_CAMERA, subscribeStageFailed, getStageFailed } from '../../lib/views'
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

// Words taken from the site's own copy (home and About), so the technologies aren't repeated
const BAND = ['Clean code', 'Performance', 'Architecture robuste', 'Domain Driven Design', 'Code maintenable']

export default function Skills() {
  const root = useRef(null)
  const techTarget = useRef(-1)
  const [active, setActive] = useState(0)
  const activeTech = TECHNOLOGIES[active]
  const [webglAvailable] = useState(hasWebGL)
  const failed3d = useSyncExternalStore(subscribeStageFailed, getStageFailed)
  const webgl = webglAvailable && !failed3d
  const [reduced] = useState(prefersReducedMotion)
  // Stable props: setActive and techTarget never change
  const [ringProps] = useState(() => ({ icons: TECHNOLOGIES, targetRef: techTarget, onActive: setActive, reduced }))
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
      <Orb size={400} shift={0.3} seed={7} minWidth={768} style={{ top: 40, right: -90 }} />

      <div className="section-container !pb-12">
        <h2 data-reveal="lines" className="display max-w-4xl">
          <span className="text-ink/55">Les outils et qualités que</span> j&apos;apporte à chaque projet.
        </h2>
      </div>

      {/* Bande typographique décorative : reprend les mots-clés déjà présents sur le site */}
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
      </div>

      {/* Scène : anneau d'icônes 3D, nom de la techno au premier plan en très grand */}
      <div className={`tech-stage ${webgl ? '' : 'tech-stage--flat'}`} style={{ '--brand': activeTech.brand }}>
        <div className="tech-stage-canvas">
          {webgl && <View3D kind="ring" camera={RING_CAMERA} props={ringProps} maxDpr={1.5} className="tech-scene" />}
        </div>
        <p className="tech-stage-name" aria-live="polite">
          <span key={activeTech.id} className="tech-stage-name-inner">
            {activeTech.name}
          </span>
        </p>
      </div>

      <div className="section-container !pt-10">
        <ul className="tech-names" onPointerLeave={() => (techTarget.current = -1)}>
          {TECHNOLOGIES.map((tech, i) => (
            <li key={tech.id}>
              <button
                type="button"
                className={`tech-pill ${i === active ? 'is-active' : ''}`}
                style={{ '--brand': tech.brand }}
                onPointerEnter={() => (techTarget.current = i)}
                onFocus={() => (techTarget.current = i)}
                onBlur={() => (techTarget.current = -1)}
                onClick={() => {
                  techTarget.current = i
                  setActive(i)
                }}
              >
                <TechIcon id={tech.id} className="tech-pill-icon" />
                {tech.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
