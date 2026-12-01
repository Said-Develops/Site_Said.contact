/*
  PARCOURS — titre et bouton CV fixés à gauche pendant que la frise défile à droite.
  Le trait de chaque colonne se dessine au fil du scroll.
*/
import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReveal } from '../../lib/useReveal'
import { EXPERIENCES, FORMATIONS } from '../../data/parcours'
import Magnetic from '../ui/Magnetic'
import SectionTitle, { Muted } from '../ui/SectionTitle'
import { DownloadIcon } from '../ui/icons'
import Orb from '../canvas/Orb'
import Timeline from './parcours/Timeline'
import cvPdf from '../../assets/Cv_Said_Kraimbah.pdf'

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
      mm.add('(prefers-reduced-motion: reduce)', () => gsap.set('[data-progress]', { scaleY: 0 }))
    },
    { scope: root }
  )

  return (
    <section id="parcours" ref={root} className="section">
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionTitle size="sm">
                <Muted>Mon évolution</Muted> professionnelle.
              </SectionTitle>
              <div data-reveal="fade" className="mt-10">
                <Magnetic>
                  <a href={cvPdf} download className="btn-primary">
                    Télécharger CV <DownloadIcon />
                  </a>
                </Magnetic>
              </div>
              <Orb size={300} shift={0.05} seed={11} minWidth={1024} className="mt-16 -ml-10" style={{ position: 'relative' }} />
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
