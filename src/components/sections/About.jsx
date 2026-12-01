/*
  ABOUT — grand titre à l'échelle de l'accueil (même contraste gris / encre),
  portrait en carte 3D (inclinaison, reflet holographique) posé sur une forme pastel, texte en colonne.
*/
import { useRef } from 'react'
import { useReveal } from '../../lib/useReveal'
import Orb from '../canvas/Orb'
import PortraitCard from '../ui/PortraitCard'
import SectionTitle, { Muted } from '../ui/SectionTitle'
import photoMoiWebP from '../../assets/photo-moi-optimized.webp'
import photoMoiJpg from '../../assets/photo-moi-optimized.jpg'

export default function About() {
  const root = useRef(null)
  useReveal(root)

  return (
    <section id="about" ref={root} className="section">
      <div className="section-container">
        <SectionTitle className="max-w-5xl">
          <Muted>Passionné par le</Muted> code propre et les solutions efficaces.
        </SectionTitle>

        <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 mt-16 md:mt-24 items-end">
          <div className="lg:col-span-5 relative">
            <Orb size={460} shift={-0.25} seed={3} style={{ top: -110, left: -170 }} />
            <div data-reveal="fade" className="relative z-10 max-w-sm mx-auto lg:max-w-none">
              <PortraitCard webp={photoMoiWebP} jpg={photoMoiJpg} alt="Portrait de Said Kraimbah" />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 space-y-8 text-lg md:text-xl leading-relaxed text-ink-2 lg:pb-6">
            <p data-reveal="words">
              Développeur logiciel spécialisé en <strong className="text-ink font-semibold whitespace-nowrap">C# .NET</strong> et{' '}
              <span className="whitespace-nowrap">
                <strong className="text-ink font-semibold">React</strong>,
              </span>{' '}
              je m&apos;efforce de créer des applications
              robustes et maintenables.
            </p>
            <p data-reveal="words">
              Mon parcours m&apos;a appris la rigueur, l&apos;organisation et l&apos;importance de la communication
              claire dans les projets techniques.
            </p>
            <p data-reveal="words">
              Je consacre du temps chaque jour à la veille technologique pour rester à la pointe des bonnes pratiques.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
