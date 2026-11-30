/*
  SKILLS — les soft skills portés par la typographie de l'accueil, en très grand,
  puis les technologies sur une bande unique séparée par des filets.
*/
import { useRef } from 'react'
import { useReveal } from '../../lib/useReveal'
import Orb from '../canvas/Orb'

import csharpLogo from '../../assets/c--4.svg'
import dotnetLogo from '../../assets/dotnet-tile.svg'
import reactLogo from '../../assets/react.svg'
import jsLogo from '../../assets/javascript-logo.svg'
import dbLogo from '../../assets/database.svg'
import tsLogo from '../../assets/typescript.svg'

const SOFT_SKILLS = [
  { name: 'Pédagogie', desc: 'Expliquer simplement les concepts complexes' },
  { name: "Travail d'équipe", desc: 'Collaboration et communication efficace' },
  { name: 'Autonomie', desc: 'Initiative et gestion de projet indépendante' },
  { name: 'Organisation', desc: 'Rigueur dans la gestion des priorités' },
  { name: 'Curiosité', desc: 'Veille technologique et apprentissage continu' },
]

const TECHNOLOGIES = [
  { name: 'C#', logo: csharpLogo },
  { name: '.NET', logo: dotnetLogo },
  { name: 'JavaScript', logo: jsLogo },
  { name: 'TypeScript', logo: tsLogo },
  { name: 'React', logo: reactLogo },
  { name: 'SQL', logo: dbLogo },
]

export default function Skills() {
  const root = useRef(null)
  useReveal(root)

  return (
    <section id="skills" ref={root} className="section">
      <Orb size={400} shift={0.3} seed={7} className="hidden md:block" style={{ top: 40, right: -90 }} />

      <div className="section-container">
        <h2 data-reveal="lines" className="display max-w-4xl">
          <span className="text-ink/55">Les outils et qualités que</span> j&apos;apporte à chaque projet.
        </h2>

        <h3 className="section-subtitle mt-20 md:mt-28">Soft skills</h3>
        <dl className="border-t border-line">
          {SOFT_SKILLS.map((skill) => (
            <div key={skill.name} className="soft-row">
              <dt data-reveal="lines" className="soft-name">{skill.name}</dt>
              <dd data-reveal="fade" className="text-ink-2 md:text-lg md:text-right">{skill.desc}</dd>
            </div>
          ))}
        </dl>

        <h3 className="section-subtitle mt-24 md:mt-32">Technologies</h3>
        <ul data-reveal="stagger" className="tech-strip">
          {TECHNOLOGIES.map((tech) => (
            <li key={tech.name}>
              <img src={tech.logo} alt="" className="w-12 h-12 md:w-14 md:h-14 object-contain" loading="lazy" />
              <span className="font-medium">{tech.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
