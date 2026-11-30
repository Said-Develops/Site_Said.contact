/*
  SKILLS — bandeau défilant de l'écosystème (vitesse liée au scroll),
  technos principales en cartes 3D, soft skills numérotés avec icônes.
*/
import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { isTouch, prefersReducedMotion } from '../../lib/env'
import { useReveal } from '../../lib/useReveal'
import { Blob, SectionHeader } from '../ui/Bits'

import csharpLogo from '../../assets/c--4.svg'
import dotnetLogo from '../../assets/dotnet-tile.svg'
import reactLogo from '../../assets/react.svg'
import jsLogo from '../../assets/javascript-logo.svg'
import dbLogo from '../../assets/database.svg'
import tsLogo from '../../assets/typescript.svg'
import dockerLogo from '../../assets/docker-logo.svg'
import linuxLogo from '../../assets/linux-logo.svg'
import phpLogo from '../../assets/php-logo.svg'
import mysqlLogo from '../../assets/mysql-logo.svg'
import githubLogo from '../../assets/github-logo.svg'

const TECHNOLOGIES = [
  { name: 'C#', logo: csharpLogo, level: 'Principal' },
  { name: '.NET', logo: dotnetLogo, level: 'Principal' },
  { name: 'React', logo: reactLogo, level: 'Courant' },
  { name: 'TypeScript', logo: tsLogo, level: 'Courant' },
  { name: 'JavaScript', logo: jsLogo, level: 'Courant' },
  { name: 'SQL', logo: dbLogo, level: 'Courant' },
]

const ECOSYSTEM = [
  { name: 'C#', logo: csharpLogo },
  { name: '.NET', logo: dotnetLogo },
  { name: 'React', logo: reactLogo },
  { name: 'TypeScript', logo: tsLogo },
  { name: 'JavaScript', logo: jsLogo },
  { name: 'SQL', logo: dbLogo },
  { name: 'Docker', logo: dockerLogo },
  { name: 'Linux', logo: linuxLogo },
  { name: 'PHP', logo: phpLogo },
  { name: 'MySQL', logo: mysqlLogo },
  { name: 'GitHub', logo: githubLogo },
]

const SOFT_SKILLS = [
  { name: 'Pédagogie', desc: 'Expliquer simplement les concepts complexes' },
  { name: "Travail d'équipe", desc: 'Collaboration et communication efficace' },
  { name: 'Autonomie', desc: 'Initiative et gestion de projet indépendante' },
  { name: 'Organisation', desc: 'Rigueur dans la gestion des priorités' },
  { name: 'Curiosité', desc: 'Veille technologique et apprentissage continu' },
]

function Marquee({ items, reverse = false }) {
  return (
    <div data-marquee={reverse ? 'reverse' : 'forward'} className="flex w-max">
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0" aria-hidden={copy === 1 ? 'true' : undefined}>
          {items.map((t) => (
            <span key={t.name} className="marquee-pill">
              <img src={t.logo} alt="" />
              {t.name}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

function TechCard({ tech }) {
  const card = useRef(null)

  const onMove = (e) => {
    if (isTouch() || prefersReducedMotion()) return
    const r = card.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    gsap.to(card.current, { rotateY: (px - 0.5) * 14, rotateX: (0.5 - py) * 14, duration: 0.5, ease: 'power3.out' })
  }
  const onLeave = () => gsap.to(card.current, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'power3.out' })

  return (
    <div className="[perspective:800px]">
      <div ref={card} onPointerMove={onMove} onPointerLeave={onLeave} className="tech-card">
        <span
          className={`absolute top-3 right-3 text-[11px] font-medium rounded-full px-2 py-0.5 ${
            tech.level === 'Principal' ? 'bg-accent-light text-blue-700' : 'bg-paper-3 text-ink-2'
          }`}
        >
          {tech.level}
        </span>
        <img src={tech.logo} alt="" className="w-14 h-14 object-contain mb-4" loading="lazy" />
        <h4 className="font-semibold text-center">{tech.name}</h4>
      </div>
    </div>
  )
}

export default function Skills() {
  const root = useRef(null)
  useReveal(root)

  // Bandeaux : défilement continu, accéléré et inversé selon le scroll
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const rows = gsap.utils.toArray('[data-marquee]', root.current)
        const tweens = rows.map((row) => {
          const reverse = row.dataset.marquee === 'reverse'
          const t = gsap.fromTo(row, { xPercent: reverse ? -50 : 0 }, { xPercent: reverse ? 0 : -50, ease: 'none', duration: 35, repeat: -1 })
          t.totalTime(t.duration() * 50)
          return t
        })

        let boost = 0
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            boost = Math.min(Math.abs(self.getVelocity()) / 400, 5) * self.direction
          },
        })
        const tick = () => {
          boost *= 0.92
          tweens.forEach((t) => t.timeScale(1 + boost))
        }
        gsap.ticker.add(tick)
        return () => gsap.ticker.remove(tick)
      })
    },
    { scope: root }
  )

  return (
    <section id="skills" ref={root} className="section">
      <Blob color="purple" size={320} style={{ top: -80, left: -160 }} />
      <Blob color="blue" size={260} style={{ bottom: 40, right: -80 }} />

      <div className="section-container !pb-10">
        <SectionHeader className="max-w-3xl">
          Les outils et qualités que j&apos;apporte à chaque projet.
        </SectionHeader>
      </div>

      <div data-reveal="fade" className="marquee relative z-10 space-y-3 py-2" aria-label="Écosystème technique">
        <Marquee items={ECOSYSTEM} />
        <Marquee items={[...ECOSYSTEM].reverse()} reverse />
      </div>

      <div className="section-container !pt-16">
        <h3 className="section-subtitle">Technologies principales</h3>
        <div data-reveal="stagger" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {TECHNOLOGIES.map((tech) => (
            <TechCard key={tech.name} tech={tech} />
          ))}
        </div>

        <h3 className="section-subtitle mt-24">Soft skills</h3>
        <dl data-reveal="stagger" className="border-t border-line">
          {SOFT_SKILLS.map((skill) => (
            <div key={skill.name} className="soft-row">
              <dt className="text-2xl md:text-3xl font-semibold tracking-tight">{skill.name}</dt>
              <dd className="text-ink-2 md:text-right">{skill.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
