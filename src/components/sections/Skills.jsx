/*
  SKILLS — technos en tuiles qui s'inclinent en 3D sous la souris,
  soft skills en liste numérotée avec un balayage au survol.
*/
import { useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { isTouch, prefersReducedMotion } from '../../lib/env'
import { useReveal } from '../../lib/useReveal'
import { SectionLabel } from '../ui/Bits'

import csharpLogo from '../../assets/c--4.svg'
import dotnetLogo from '../../assets/dotnet-tile.svg'
import reactLogo from '../../assets/react.svg'
import jsLogo from '../../assets/javascript-logo.svg'
import dbLogo from '../../assets/database.svg'
import tsLogo from '../../assets/typescript.svg'

const TECHNOLOGIES = [
  { name: 'C#', logo: csharpLogo, note: 'Langage principal' },
  { name: '.NET', logo: dotnetLogo, note: 'API, DDD, métier' },
  { name: 'TypeScript', logo: tsLogo, note: 'Typage du front' },
  { name: 'React', logo: reactLogo, note: 'Interfaces web' },
  { name: 'JavaScript', logo: jsLogo, note: 'Web moderne' },
  { name: 'SQL', logo: dbLogo, note: 'Modélisation & requêtes' },
]

const SOFT_SKILLS = [
  { name: 'Pédagogie', desc: 'Expliquer simplement les concepts complexes' },
  { name: "Travail d'équipe", desc: 'Collaboration et communication efficace' },
  { name: 'Autonomie', desc: 'Initiative et gestion de projet indépendante' },
  { name: 'Organisation', desc: 'Rigueur dans la gestion des priorités' },
  { name: 'Curiosité', desc: 'Veille technologique et apprentissage continu' },
]

function TiltCard({ tech, index }) {
  const card = useRef(null)

  const onMove = (e) => {
    if (isTouch() || prefersReducedMotion()) return
    const r = card.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    card.current.style.setProperty('--mx', `${px * 100}%`)
    card.current.style.setProperty('--my', `${py * 100}%`)
    gsap.to(card.current, { rotateY: (px - 0.5) * 16, rotateX: (0.5 - py) * 16, duration: 0.6, ease: 'power3.out' })
  }
  const onLeave = () => gsap.to(card.current, { rotateX: 0, rotateY: 0, duration: 1, ease: 'elastic.out(1, 0.5)' })

  return (
    <div data-reveal="fade" data-delay={index * 0.06} className="[perspective:900px]">
      <div ref={card} onPointerMove={onMove} onPointerLeave={onLeave} className="tilt-card">
        <span className="mono-label text-mute">0{index + 1}</span>
        <img src={tech.logo} alt="" className="tilt-logo" loading="lazy" />
        <div>
          <h4 className="font-display font-bold text-2xl md:text-3xl tracking-tight">{tech.name}</h4>
          <p className="mono-label text-mute mt-2">{tech.note}</p>
        </div>
      </div>
    </div>
  )
}

export default function Skills() {
  const root = useRef(null)
  useReveal(root)

  return (
    <section id="skills" ref={root} className="section">
      <div className="gutter">
        <SectionLabel index="02">Compétences</SectionLabel>

        <h2 data-reveal="lines" className="heading max-w-[16ch]">
          Les outils et qualités que j&apos;apporte à chaque projet.
        </h2>

        <div className="mt-16 md:mt-24">
          <h3 className="mono-label text-mute mb-6">Technologies</h3>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {TECHNOLOGIES.map((tech, i) => (
              <TiltCard key={tech.name} tech={tech} index={i} />
            ))}
          </div>
        </div>

        <div className="mt-24 md:mt-32">
          <h3 className="mono-label text-mute mb-6">Soft skills</h3>
          <ul className="border-t border-bone/15">
            {SOFT_SKILLS.map((skill, i) => (
              <li key={skill.name} className="skill-row">
                <span className="mono-label text-mute w-10 shrink-0">0{i + 1}</span>
                <span data-reveal="lines" className="font-display font-semibold tracking-tight text-[clamp(1.8rem,4.5vw,4rem)] leading-none flex-1">
                  {skill.name}
                </span>
                <span className="hidden md:block max-w-xs text-right text-bone/60">{skill.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
