/*
  HERO — nom géant qui se révèle lettre par lettre au chargement,
  puis s'écarte quand on scrolle. Le blob 3D vit derrière (voir Scene.jsx).
*/
import { useRef } from 'react'
import { gsap, SplitText, useGSAP } from '../../lib/gsap'
import { prefersReducedMotion } from '../../lib/env'
import Magnetic from '../ui/Magnetic'
import { LocalTime } from '../ui/Bits'

export default function Hero({ ready }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const lines = gsap.utils.toArray('[data-hero-line]')
      const split = SplitText.create(lines, { type: 'chars', mask: 'chars', charsClass: 'hero-char' })

      gsap.set(split.chars, { yPercent: 115 })
      gsap.set('[data-hero-fade]', { autoAlpha: 0, y: 24 })
      if (!ready) return

      gsap
        .timeline({ delay: 0.1 })
        .to(split.chars, { yPercent: 0, duration: 1.5, stagger: 0.045, ease: 'expo.out' })
        .to('[data-hero-fade]', { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08, ease: 'power3.out' }, 0.6)

      // Au scroll : les deux lignes s'écartent, le contenu s'efface
      const scrub = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to(lines[0], { xPercent: -18, ease: 'none', scrollTrigger: scrub })
      gsap.to(lines[1], { xPercent: 12, ease: 'none', scrollTrigger: scrub })
      gsap.to('[data-hero-content]', { yPercent: -30, autoAlpha: 0, ease: 'none', scrollTrigger: { ...scrub, end: '70% top' } })
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true }
  )

  return (
    <section
      id="top"
      ref={root}
      className="relative z-10 min-h-[100svh] flex flex-col justify-between gutter pt-28 pb-8 overflow-hidden"
    >
      <div data-hero-fade className="grid grid-cols-2 md:grid-cols-4 gap-4 mono-label text-bone/70">
        <span>(Portfolio)</span>
        <span>Développeur Full Stack</span>
        <span className="hidden md:block">Basé au Luxembourg</span>
        <span className="hidden md:block text-right">
          LUX — <LocalTime />
        </span>
      </div>

      <h1 className="font-display font-bold uppercase leading-[0.86] tracking-[-0.045em] text-[clamp(2.6rem,13vw,15rem)] my-10 select-none">
        <span data-hero-line className="block whitespace-nowrap will-change-transform">Said</span>
        <span data-hero-line className="block whitespace-nowrap text-right will-change-transform">Kraimbah</span>
      </h1>

      <div data-hero-content className="grid md:grid-cols-12 gap-8 items-end">
        <p data-hero-fade className="md:col-span-5 text-lg md:text-xl leading-snug text-bone/75 max-w-md">
          Développeur spécialisé <span className="text-bone">.NET &amp; React</span>. Passionné par le
          clean code, la performance et les architectures robustes.
        </p>

        <div data-hero-fade className="md:col-span-4 flex flex-wrap gap-3">
          <Magnetic>
            <a href="#projects" className="btn btn-solid">
              <span>Voir mes projets</span>
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" className="btn">
              <span>Me contacter</span>
            </a>
          </Magnetic>
        </div>

        <div data-hero-fade className="hidden md:flex md:col-span-3 justify-end">
          <a href="#about" className="flex items-center gap-3 mono-label text-bone/70" aria-label="Défiler vers la suite">
            Scroll
            <span className="scroll-line" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
