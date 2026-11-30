/*
  ABOUT — grand titre à l'échelle de l'accueil (même contraste gris / encre),
  portrait en grand format posé sur une forme pastel, texte en colonne.
*/
import { useRef } from 'react'
import { useReveal } from '../../lib/useReveal'
import Orb from '../canvas/Orb'
import photoMoiWebP from '../../assets/photo-moi-optimized.webp'
import photoMoiJpg from '../../assets/photo-moi-optimized.jpg'

export default function About() {
  const root = useRef(null)
  useReveal(root)

  return (
    <section id="about" ref={root} className="section">
      <div className="section-container">
        <h2 data-reveal="lines" className="display max-w-5xl">
          <span className="text-ink/55">Passionné par le</span> code propre et les solutions efficaces.
        </h2>

        <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 mt-16 md:mt-24 items-end">
          <div className="lg:col-span-5 relative">
            <Orb size={460} shift={-0.25} seed={3} style={{ top: -110, left: -170 }} />
            <div data-reveal="fade" className="portrait relative z-10">
              <picture>
                <source srcSet={photoMoiWebP} type="image/webp" />
                <img
                  data-parallax="5"
                  src={photoMoiJpg}
                  alt="Portrait de Said Kraimbah"
                  className="w-full h-[112%] -mt-[6%] object-cover object-top"
                  loading="lazy"
                  width="800"
                  height="1012"
                />
              </picture>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 space-y-8 text-lg md:text-xl leading-relaxed text-ink-2 lg:pb-6">
            <p data-reveal="words">
              Développeur logiciel spécialisé en <strong className="text-ink font-semibold">C# .NET</strong> et{' '}
              <strong className="text-ink font-semibold">React</strong>, je m&apos;efforce de créer des applications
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
