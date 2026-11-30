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

const ICONS = {
  lightbulb: 'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  compass: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z',
  list: 'M3 17l2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
}

const SOFT_SKILLS = [
  { name: 'Pédagogie', desc: 'Expliquer simplement les concepts complexes', icon: 'lightbulb' },
  { name: "Travail d'équipe", desc: 'Collaboration et communication efficace', icon: 'users' },
  { name: 'Autonomie', desc: 'Initiative et gestion de projet indépendante', icon: 'compass' },
  { name: 'Organisation', desc: 'Rigueur dans la gestion des priorités', icon: 'list' },
  { name: 'Curiosité', desc: 'Veille technologique et apprentissage continu', icon: 'search' },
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
      <div ref={card} onPointerMove={onMove} onPointerLeave={onLeave} className="tech-card spot">
        <span
          className={`absolute top-3 right-3 text-[11px] font-medium rounded-full px-2 py-0.5 ${
            tech.level === 'Principal' ? 'bg-accent-light text-accent' : 'bg-paper-3 text-ink-2'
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
        <SectionHeader index="02" label="Compétences" className="max-w-3xl">
          Les outils et qualités que j&apos;apporte à <span className="text-gradient">chaque projet</span>.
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

        <h3 className="section-subtitle mt-20">Soft skills</h3>
        <div data-reveal="stagger" className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SOFT_SKILLS.map((skill, i) => (
            <div key={skill.name} className="bento spot p-6 flex flex-col gap-10">
              <div className="flex items-start justify-between">
                <span className="w-11 h-11 rounded-xl grid place-items-center bg-accent-light text-accent">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d={ICONS[skill.icon]} />
                  </svg>
                </span>
                <span className="text-3xl font-semibold text-gradient opacity-80">0{i + 1}</span>
              </div>
              <div>
                <h4 className="font-semibold mb-1">{skill.name}</h4>
                <p className="text-sm text-ink-2">{skill.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
