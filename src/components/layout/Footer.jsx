/*
  FOOTER — nom géant qui se dessine, heure locale, retour en haut.
*/
import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { scrollToTarget } from '../../lib/scroll'
import { LocalTime, RollText, LINKEDIN_URL, GITHUB_URL } from '../ui/Bits'

export default function Footer() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-footer-name]', {
          yPercent: 60,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
        })
      })
    },
    { scope: root }
  )

  return (
    <footer ref={root} className="relative z-10 gutter pt-24 pb-8 overflow-hidden">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mono-label border-t border-bone/15 pt-8">
        <div className="flex flex-col gap-2">
          <span className="text-mute">Heure locale</span>
          <span>
            Luxembourg — <LocalTime />
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-mute">Réseaux</span>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><RollText>LinkedIn</RollText></a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer"><RollText>GitHub</RollText></a>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-mute">Crédits</span>
          <span>© {new Date().getFullYear()} Said Kraimbah</span>
        </div>
        <div className="flex md:justify-end items-start">
          <button type="button" onClick={() => scrollToTarget(0)} className="mono-label">
            <RollText>Retour en haut ↑</RollText>
          </button>
        </div>
      </div>

      <p
        data-footer-name
        aria-hidden="true"
        className="font-display font-bold uppercase leading-[0.8] tracking-[-0.06em] text-[clamp(3rem,15.5vw,18rem)] mt-16 md:mt-24 text-center whitespace-nowrap select-none footer-name"
      >
        Kraimbah
      </p>
    </footer>
  )
}
