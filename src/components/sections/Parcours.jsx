/*
  PARCOURS — deux colonnes (expériences / formations) en frise verticale.
  Le trait de chaque colonne se dessine au fil du scroll.
*/
import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReveal } from '../../lib/useReveal'
import { Blob } from '../ui/Bits'
import Magnetic from '../ui/Magnetic'
import cvPdf from '../../assets/Cv_Said_Kraimbah.pdf'

const EXPERIENCES = [
  {
    period: "Septembre 2025 - Aujourd'hui",
    title: 'Développeur Full Stack',
    org: 'Technology Partner, Luxembourg',
    desc: 'C#, .NET, TypeScript, React. Domain Driven Design.',
  },
  {
    period: 'Février 2025 - Juin 2025',
    title: 'Stage Développeur',
    org: 'Cegid, Boulogne-Billancourt',
    desc: "C#, .NET, Développement d'applications métier.",
  },
  {
    period: 'Septembre 2023 - Juillet 2024',
    title: 'Adjoint Manager de Rayon',
    org: 'Grand Frais, Évreux',
    desc: "Management d'équipe, gestion des stocks, relation fournisseurs.",
  },
]

const FORMATIONS = [
  {
    period: '2025 - 2027',
    title: 'Master Développement Ingénierie Informatique',
    org: 'Metz Numeric School',
    desc: 'Architecture Microservices, Deep Learning, Cloud.',
  },
  {
    period: '2024 - 2025',
    title: "Bac+3 Concepteur Développeur d'Applications",
    org: 'Metz Numeric School',
    desc: 'Développement logiciel, bases de données, méthodologies agiles.',
  },
  {
    period: '2019 - 2022',
    title: 'Licence Management et Marketing Digital',
    org: 'Université de Rouen',
    desc: "Management d'équipe, pilotage de projets, gestion budgétaire.",
  },
]

function Timeline({ title, items }) {
  return (
    <div>
      <h3 className="section-subtitle">{title}</h3>
      <div className="relative">
        {/* Trait de progression qui se dessine au scroll */}
        <span className="absolute left-0 top-0 bottom-0 w-px bg-line" aria-hidden="true" />
        <span data-progress className="absolute left-0 top-0 bottom-0 w-px bg-accent origin-top" aria-hidden="true" />
        <div data-reveal="stagger" className="space-y-8">
          {items.map((item) => (
            <div key={item.title} className="timeline-item">
              <span className="timeline-period">{item.period}</span>
              <h4 className="timeline-title">{item.title}</h4>
              <p className="timeline-subtitle">{item.org}</p>
              <p className="timeline-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Parcours() {
  const root = useRef(null)
  useReveal(root)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('[data-progress]').forEach((line) => {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: { trigger: line.parentElement, start: 'top 75%', end: 'bottom 60%', scrub: true },
            }
          )
        })
      })
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('[data-progress]', { scaleY: 0 })
      })
    },
    { scope: root }
  )

  return (
    <section id="parcours" ref={root} className="section">
      <Blob color="blue" size={290} style={{ top: 160, right: -80 }} />

      <div className="section-container">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-8 mb-16">
          <div>
            <h2 data-reveal="lines" className="section-heading mb-0">
              Mon évolution professionnelle.
            </h2>
          </div>
          <div data-reveal="fade">
            <Magnetic>
              <a href={cvPdf} download className="btn-secondary">
                Télécharger CV
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" />
                </svg>
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <Timeline title="Expériences" items={EXPERIENCES} />
          <Timeline title="Formations" items={FORMATIONS} />
        </div>
      </div>
    </section>
  )
}
