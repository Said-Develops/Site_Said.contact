/*
  PARCOURS — deux colonnes (expériences / formations) en frise verticale.
  Le trait de chaque colonne se dessine au fil du scroll.
*/
import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReveal } from '../../lib/useReveal'
import Magnetic from '../ui/Magnetic'
import Orb from '../canvas/Orb'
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
        {/* Rail gris + trait de progression qui se dessine au scroll */}
        <span className="absolute left-0 top-0 bottom-0 w-px bg-line" aria-hidden="true" />
        <span data-progress className="absolute left-0 top-0 bottom-0 w-px bg-accent origin-top" aria-hidden="true" />
        <div className="space-y-12">
          {items.map((item) => (
            <div key={item.title} data-reveal="fade" className="timeline-item">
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
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-10">
          {/* Colonne fixe pendant que le parcours défile à droite */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 data-reveal="lines" className="display display-sm">
                <span className="text-ink/55">Mon évolution</span> professionnelle.
              </h2>
              <div data-reveal="fade" className="mt-10">
                <Magnetic>
                  <a href={cvPdf} download className="btn-primary">
                    Télécharger CV
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" />
                    </svg>
                  </a>
                </Magnetic>
              </div>
              <Orb
                size={300}
                shift={0.05}
                seed={11}
                minWidth={1024}
                className="mt-16 -ml-10"
                style={{ position: 'relative' }}
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 space-y-20">
            <Timeline title="Expériences" items={EXPERIENCES} />
            <Timeline title="Formations" items={FORMATIONS} />
          </div>
        </div>
      </div>
    </section>
  )
}
