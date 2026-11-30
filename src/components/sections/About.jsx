/*
  ABOUT — grille "bento" : photo, présentation qui s'allume au scroll,
  statut actuel, localisation avec l'heure en direct, formation, qualités.
*/
import { useEffect, useRef, useState } from 'react'
import { useReveal } from '../../lib/useReveal'
import { Blob, SectionHeader } from '../ui/Bits'
import photoMoiWebP from '../../assets/photo-moi-optimized.webp'
import photoMoiJpg from '../../assets/photo-moi-optimized.jpg'

const QUALITIES = ['Rigoureux', 'Autonome', 'Curieux', 'Organisé']

const formatTime = () =>
  new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Luxembourg' }).format(new Date())

function LocalTime() {
  const [time, setTime] = useState(formatTime)
  useEffect(() => {
    const id = setInterval(() => setTime(formatTime()), 15000)
    return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">{time}</span>
}

export default function About() {
  const root = useRef(null)
  useReveal(root)

  return (
    <section id="about" ref={root} className="section">
      <Blob color="cyan" size={300} style={{ top: 120, right: -60 }} />
      <Blob color="purple" size={260} style={{ bottom: 40, left: -120 }} />

      <div className="section-container">
        <SectionHeader index="01" label="À propos" className="max-w-3xl">
          Passionné par le <span className="text-gradient">code propre</span> et les solutions efficaces.
        </SectionHeader>

        <div data-reveal="stagger" className="grid md:grid-cols-6 lg:grid-cols-12 gap-4 mt-14">
          {/* Photo */}
          <div className="bento spot overflow-hidden md:col-span-3 lg:col-span-4 lg:row-span-2 min-h-[380px] relative">
            <picture>
              <source srcSet={photoMoiWebP} type="image/webp" />
              <img
                src={photoMoiJpg}
                alt="Portrait de Said Kraimbah"
                className="absolute inset-0 w-full h-full object-cover object-top"
                loading="lazy"
                width="800"
                height="1012"
              />
            </picture>
            <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/75 backdrop-blur-md border border-white/80 px-4 py-3">
              <p className="font-semibold">Said Kraimbah</p>
              <p className="text-sm text-ink-2">Développeur Full Stack</p>
            </div>
          </div>

          {/* Présentation */}
          <div className="bento spot p-7 md:p-9 md:col-span-3 lg:col-span-8">
            <p data-reveal="words" className="text-xl md:text-2xl leading-snug font-medium tracking-tight">
              Développeur logiciel spécialisé en C# .NET et React, je m&apos;efforce de créer des applications
              robustes et maintenables. Mon parcours m&apos;a appris la rigueur, l&apos;organisation et
              l&apos;importance de la communication claire dans les projets techniques.
            </p>
          </div>

          {/* Statut */}
          <div className="bento spot p-6 md:col-span-3 lg:col-span-4 flex flex-col justify-between gap-6">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-green-700 bg-green-50 border border-green-100 rounded-full px-3 py-1 self-start">
              <span className="pulse-dot" /> En poste
            </span>
            <div>
              <p className="text-sm text-mute">Actuellement</p>
              <p className="font-semibold text-lg leading-tight">Technology Partner</p>
              <p className="text-sm text-ink-2">C#, .NET, React · Domain Driven Design</p>
            </div>
          </div>

          {/* Localisation */}
          <div className="bento spot p-6 md:col-span-3 lg:col-span-4 flex flex-col justify-between gap-6 overflow-hidden">
            <div className="flex items-center justify-between">
              <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              <span className="text-3xl font-semibold tracking-tight">
                <LocalTime />
              </span>
            </div>
            <div>
              <p className="text-sm text-mute">Basé au</p>
              <p className="font-semibold text-lg leading-tight">Luxembourg</p>
            </div>
          </div>

          {/* Formation */}
          <div className="bento spot p-6 md:col-span-3 lg:col-span-5 flex flex-col justify-between gap-6">
            <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5" />
            </svg>
            <div>
              <p className="text-sm text-mute">En cours · 2025 - 2027</p>
              <p className="font-semibold text-lg leading-tight">Master Développement Ingénierie Informatique</p>
            </div>
          </div>

          {/* Veille + qualités */}
          <div className="bento spot p-6 md:col-span-3 lg:col-span-7 flex flex-col justify-between gap-6">
            <p className="text-ink-2">
              Je consacre du temps chaque jour à la veille technologique pour rester à la pointe des bonnes pratiques.
            </p>
            <div className="flex flex-wrap gap-2">
              {QUALITIES.map((q) => (
                <span key={q} className="chip">{q}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
