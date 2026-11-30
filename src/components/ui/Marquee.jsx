/*
  MARQUEE — deux bandeaux de texte qui défilent en boucle, en sens opposés.
  La vitesse (et le sens) suivent la vitesse du scroll.
*/
import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'

const WORDS = ['C#', '.NET', 'React', 'TypeScript', 'SQL', 'Docker', 'Linux', 'Domain Driven Design', 'Clean Code']

function Row({ outline = false }) {
  return (
    <div data-track className="flex w-max">
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1 ? 'true' : undefined}>
          {WORDS.map((word) => (
            <span key={word} className="flex items-center">
              <span
                className={`font-display font-bold uppercase tracking-[-0.03em] text-[clamp(2.5rem,7vw,6.5rem)] leading-none px-[0.35em] ${outline ? 'outline-text' : ''}`}
              >
                {word}
              </span>
              <span className="text-[clamp(1.5rem,3vw,3rem)] leading-none" aria-hidden="true">✳</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

export default function Marquee() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const [a, b] = gsap.utils.toArray('[data-track]', root.current)
        const tweenA = gsap.to(a, { xPercent: -50, ease: 'none', duration: 40, repeat: -1 })
        const tweenB = gsap.fromTo(b, { xPercent: -50 }, { xPercent: 0, ease: 'none', duration: 40, repeat: -1 })
        // Tête de lecture avancée : permet de jouer à l'envers sans bloquer à 0
        tweenA.totalTime(tweenA.duration() * 100)
        tweenB.totalTime(tweenB.duration() * 100)

        let target = 1
        let current = 1
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            target = self.direction * (1 + Math.min(Math.abs(self.getVelocity()) / 200, 10))
          },
        })
        const tick = () => {
          current += (target - current) * 0.08
          target += ((Math.sign(target) || 1) - target) * 0.04
          tweenA.timeScale(current)
          tweenB.timeScale(current)
        }
        gsap.ticker.add(tick)
        return () => gsap.ticker.remove(tick)
      })
    },
    { scope: root }
  )

  return (
    <section ref={root} aria-label="Technologies" className="relative z-10 py-16 md:py-28 overflow-hidden">
      <div className="-rotate-2 bg-acid text-ink py-3 md:py-5 relative z-10 w-[110%] -ml-[5%]">
        <Row />
      </div>
      <div className="rotate-[1.5deg] text-bone/50 py-3 md:py-5 -mt-4 md:-mt-8 w-[110%] -ml-[5%]">
        <Row outline />
      </div>
    </section>
  )
}
