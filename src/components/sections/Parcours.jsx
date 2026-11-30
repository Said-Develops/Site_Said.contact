/*
  PARCOURS — frise centrale : une ligne dégradée se remplit au scroll,
  chaque étape s'allume quand la ligne l'atteint. Les cartes alternent
  gauche / droite sur grand écran, et passent à droite de la ligne sur mobile.
*/
import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { useReveal } from '../../lib/useReveal'
import { Blob, SectionHeader } from '../ui/Bits'
import Magnetic from '../ui/Magnetic'
import cvPdf from '../../assets/Cv_Said_Kraimbah.pdf'

const STEPS = [
  {
    type: 'Expérience',
    period: "Septembre 2025 - Aujourd'hui",
    title: 'Développeur Full Stack',
    org: 'Technology Partner, Luxembourg',
    desc: 'C#, .NET, TypeScript, React. Domain Driven Design.',
    current: true,
  },
  {
    type: 'Formation',
    period: '2025 - 2027',
    title: 'Master Développement Ingénierie Informatique',
    org: 'Metz Numeric School',
    desc: 'Architecture Microservices, Deep Learning, Cloud.',
  },
  {
    type: 'Expérience',
    period: 'Février 2025 - Juin 2025',
    title: 'Stage Développeur',
    org: 'Cegid, Boulogne-Billancourt',
    desc: "C#, .NET, Développement d'applications métier.",
  },
  {
    type: 'Formation',
    period: '2024 - 2025',
    title: "Bac+3 Concepteur Développeur d'Applications",
    org: 'Metz Numeric School',
    desc: 'Développement logiciel, bases de données, méthodologies agiles.',
  },
  {
    type: 'Expérience',
    period: 'Septembre 2023 - Juillet 2024',
    title: 'Adjoint Manager de Rayon',
    org: 'Grand Frais, Évreux',
    desc: "Management d'équipe, gestion des stocks, relation fournisseurs.",
  },
  {
    type: 'Formation',
    period: '2019 - 2022',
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
      const dots = gsap.utils.toArray('[data-dot]')

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-line-fill]',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: '[data-line]', start: 'top 60%', end: 'bottom 60%', scrub: 0.4 },
          }
        )
        dots.forEach((dot) => {
          ScrollTrigger.create({
            trigger: dot,
            start: 'top 60%',
            onToggle: (self) => dot.classList.toggle('is-on', self.isActive),
            end: 'max',
          })
        })
        gsap.utils.toArray('[data-step]').forEach((card) => {
          const fromLeft = card.dataset.step === 'left'
          gsap.from(card, {
            x: window.innerWidth >= 1024 ? (fromLeft ? -40 : 40) : 24,
            autoAlpha: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 85%', once: true },
          })
        })
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        dots.forEach((dot) => dot.classList.add('is-on'))
      })
    },
    { scope: root }
  )

  return (
    <section id="parcours" ref={root} className="section">
      <Blob color="blue" size={300} style={{ top: 200, right: -100 }} />
      <Blob color="purple" size={260} style={{ bottom: 200, left: -140 }} />

      <div className="section-container">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-8 mb-16 md:mb-20">
          <SectionHeader index="03" label="Parcours">
            Mon évolution <span className="text-gradient">professionnelle</span>.
          </SectionHeader>
          <div data-reveal="fade" className="lg:mb-6">
            <Magnetic>
              <a href={cvPdf} download className="btn-primary">
                Télécharger mon CV
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" />
                </svg>
              </a>
            </Magnetic>
          </div>
        </div>

        <div data-line className="relative">
          {/* Ligne : rail gris + remplissage dégradé piloté par le scroll */}
          <div className="absolute top-0 bottom-0 left-[7px] lg:left-1/2 w-[2px] -translate-x-1/2 bg-line rounded-full" aria-hidden="true">
            <div data-line-fill className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-accent via-violet-500 to-pink-400" />
          </div>

          <ol className="space-y-10 lg:space-y-4">
            {STEPS.map((step, i) => {
              const left = i % 2 === 0
              return (
                <li key={step.title} className="relative grid lg:grid-cols-2 lg:gap-16 pl-10 lg:pl-0">
                  <span
                    data-dot
                    className="tl-dot absolute left-0 lg:left-1/2 top-7 lg:-translate-x-1/2 z-10"
                    aria-hidden="true"
                  />
                  <article
                    data-step={left ? 'left' : 'right'}
                    className={`bento spot p-6 md:p-7 ${left ? 'lg:col-start-1' : 'lg:col-start-2'}`}
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <span
                        className={`text-xs font-medium rounded-full px-2.5 py-1 ${
                          step.type === 'Expérience' ? 'bg-accent-light text-accent' : 'bg-violet-50 text-violet-600'
                        }`}
                      >
                        {step.type}
                      </span>
                      {step.current && (
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-green-700 bg-green-50 rounded-full px-2.5 py-1">
                          <span className="pulse-dot" /> Actuel
                        </span>
                      )}
                      <span className="text-sm text-mute ml-auto">{step.period}</span>
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold leading-snug">{step.title}</h3>
                    <p className="text-ink-2 mt-1">{step.org}</p>
                    <p className="text-sm text-mute mt-3">{step.desc}</p>
                  </article>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
