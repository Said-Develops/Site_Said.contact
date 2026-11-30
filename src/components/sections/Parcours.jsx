/*
  PARCOURS — sur grand écran, la section se fige et les étapes défilent
  horizontalement au rythme du scroll. Sur mobile : simple liste verticale.
*/
import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReveal } from '../../lib/useReveal'
import { SectionLabel } from '../ui/Bits'
import Magnetic from '../ui/Magnetic'
import cvPdf from '../../assets/Cv_Said_Kraimbah.pdf'

const STEPS = [
  {
    type: 'Expérience',
    period: "Sept. 2025 — Aujourd'hui",
    title: 'Développeur Full Stack',
    org: 'Technology Partner, Luxembourg',
    desc: 'C#, .NET, TypeScript, React. Domain Driven Design.',
  },
  {
    type: 'Formation',
    period: '2025 — 2027',
    title: 'Master Développement Ingénierie Informatique',
    org: 'Metz Numeric School',
    desc: 'Architecture microservices, Deep Learning, Cloud.',
  },
  {
    type: 'Expérience',
    period: 'Févr. 2025 — Juin 2025',
    title: 'Stage Développeur',
    org: 'Cegid, Boulogne-Billancourt',
    desc: "C#, .NET, développement d'applications métier.",
  },
  {
    type: 'Formation',
    period: '2024 — 2025',
    title: "Bac+3 Concepteur Développeur d'Applications",
    org: 'Metz Numeric School',
    desc: 'Développement logiciel, bases de données, méthodologies agiles.',
  },
  {
    type: 'Expérience',
    period: 'Sept. 2023 — Juil. 2024',
    title: 'Adjoint Manager de Rayon',
    org: 'Grand Frais, Évreux',
    desc: "Management d'équipe, gestion des stocks, relation fournisseurs.",
  },
  {
    type: 'Formation',
    period: '2019 — 2022',
    title: 'Licence Management et Marketing Digital',
    org: 'Université de Rouen',
    desc: "Management d'équipe, pilotage de projets, gestion budgétaire.",
  },
]

export default function Parcours() {
  const root = useRef(null)
  useReveal(root)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const pin = root.current.querySelector('[data-pin]')
        const track = root.current.querySelector('[data-track]')
        const distance = () => track.scrollWidth - track.clientWidth + parseFloat(getComputedStyle(track).paddingRight)

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pin,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })
        tl.to(track, { x: () => -distance(), ease: 'none' }, 0)
        tl.fromTo('[data-progress]', { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)
      })
    },
    { scope: root }
  )

  return (
    <section id="parcours" ref={root} className="relative z-10">
      <div data-pin className="section lg:min-h-screen lg:flex lg:flex-col lg:justify-center lg:py-24">
        <div className="gutter">
          <SectionLabel index="03">Parcours</SectionLabel>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12 lg:mb-16">
            <h2 data-reveal="lines" className="heading max-w-[14ch]">
              Mon évolution professionnelle.
            </h2>
            <div data-reveal="fade">
              <Magnetic>
                <a href={cvPdf} download className="btn">
                  <span>Télécharger le CV ↓</span>
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        <div data-track className="gutter flex flex-col lg:flex-row gap-4 lg:gap-5 lg:overflow-visible">
          {STEPS.map((step, i) => (
            <article key={step.title} data-reveal="fade" className="step-card">
              <div className="flex items-start justify-between gap-4">
                <span className={`mono-label px-3 py-1.5 rounded-full border ${step.type === 'Formation' ? 'border-bone/25 text-bone/70' : 'border-acid/60 text-acid'}`}>
                  {step.type}
                </span>
                <span className="font-display font-bold text-6xl lg:text-7xl leading-none outline-text text-bone/40">
                  0{i + 1}
                </span>
              </div>
              <div className="mt-10 lg:mt-auto">
                <p className="mono-label text-mute mb-3">{step.period}</p>
                <h3 className="font-display font-bold text-2xl lg:text-[1.9rem] leading-[1.05] tracking-tight">{step.title}</h3>
                <p className="mt-2 text-bone/80">{step.org}</p>
                <p className="mt-4 text-bone/55 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="gutter hidden lg:block mt-10">
          <div className="h-px bg-bone/15">
            <div data-progress className="h-full bg-acid origin-left" />
          </div>
        </div>
      </div>
    </section>
  )
}
