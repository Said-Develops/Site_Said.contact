/*
  SKILLS — soft skills en cartes de verre, technos en tuiles
  qui s'inclinent légèrement en 3D sous la souris.
*/
import { useRef } from 'react'
import { useReveal } from '../../lib/useReveal'
import { Blob } from '../ui/Bits'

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

function TechCard({ tech }) {
  return (
    <div className="tech-card">
      <img src={tech.logo} alt="" className="w-12 h-12 object-contain mb-4" loading="lazy" />
      <h4 className="font-medium text-center">{tech.name}</h4>
    </div>
  )
}

export default function Skills() {
  const root = useRef(null)
  useReveal(root)

  return (
    <section id="skills" ref={root} className="section">
      <Blob color="purple" size={320} style={{ top: -80, left: -160 }} />
      <Blob color="blue" size={260} style={{ bottom: 40, right: -80 }} />

      <div className="section-container">
        <h2 data-reveal="lines" className="section-heading max-w-2xl">
          Les outils et qualités que j&apos;apporte à chaque projet.
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 mt-16">
          <div>
            <h3 className="section-subtitle">Soft skills</h3>
            <dl data-reveal="stagger" className="border-t border-line">
              {SOFT_SKILLS.map((skill) => (
                <div key={skill.name} className="soft-row">
                  <dt className="font-medium">{skill.name}</dt>
                  <dd className="text-sm text-ink-2">{skill.desc}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="section-subtitle">Technologies</h3>
            <div data-reveal="stagger" className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {TECHNOLOGIES.map((tech) => (
                <TechCard key={tech.name} tech={tech} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
