/*
  HERO — accueil.
  Le titre se révèle ligne par ligne, la forme 3D pastel flotte à droite
  et suit doucement la souris. Au scroll, le contenu remonte légèrement.
*/
import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReveal } from '../../lib/useReveal'
import { siteReady } from '../../lib/loading'
import Magnetic from '../ui/Magnetic'
import { Blob } from '../ui/Bits'

import Orb from '../canvas/Orb'

export default function Hero({ reduced }) {
  const root = useRef(null)
  // Parallax of the blurred shape (data-parallax)
  useReveal(root)

  useGSAP(
    () => {
      if (reduced) return
      // Ready in the hidden state, played when the loading screen lifts
      const intro = gsap
        .timeline({ paused: true })
        .from('[data-hero-line]', { yPercent: 105, duration: 1.1, stagger: 0.1, ease: 'power4.out' })
        .from('[data-hero-fade]', { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, 0.4)
      let alive = true
      siteReady.then(() => alive && intro.play())

      gsap.to('[data-hero-content]', {
        yPercent: -12,
        autoAlpha: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      return () => {
        alive = false
      }
    },
    { scope: root }
  )

  return (
    <section id="top" ref={root} className="relative min-h-[100svh] flex items-center overflow-hidden pt-16">
      <Blob color="purple" size={380} style={{ bottom: -120, left: -140 }} />

      <Orb mode="hero" />

      <div className="section-container w-full !py-24">
        <div data-hero-content className="max-w-3xl">
          <p data-hero-fade className="text-xl mb-6 text-ink-2">
            Said Kraimbah
          </p>

          <h1 className="text-[clamp(2.6rem,12.5vw,3rem)] md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95] mb-8">
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block">Développeur</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block">
                <span className="text-ink/55">Spécialisé</span> .NET
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block">&amp; React.</span>
            </span>
          </h1>

          <p data-hero-fade className="text-lg md:text-xl max-w-xl mb-12 text-ink-2">
            Passionné par le développement logiciel. Focus clean code, performance et architecture robuste.
          </p>

          <div data-hero-fade className="flex flex-wrap gap-5">
            <Magnetic>
              <a href="#projects" className="btn-primary">Voir mes projets</a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn-secondary">Me contacter</a>
            </Magnetic>
          </div>
        </div>
      </div>

      <a
        href="#about"
        data-hero-fade
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block scroll-hint text-ink/40 hover:text-ink/70 transition-colors"
        aria-label="Défiler vers la suite"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </a>
    </section>
  )
}
