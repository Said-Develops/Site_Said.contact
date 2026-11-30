/*
  ABOUT — photo dans un anneau dégradé qui tourne lentement, texte qui se révèle.
*/
import { useRef } from 'react'
import { useReveal } from '../../lib/useReveal'
import { Blob } from '../ui/Bits'
import photoMoiWebP from '../../assets/photo-moi-optimized.webp'
import photoMoiJpg from '../../assets/photo-moi-optimized.jpg'

const QUALITIES = ['Rigoureux', 'Autonome', 'Curieux', 'Organisé']

export default function About() {
  const root = useRef(null)
  useReveal(root)

  return (
    <section id="about" ref={root} className="section">
      <Blob color="cyan" size={260} style={{ top: 160, right: 40 }} />

      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div data-reveal="fade" className="order-2 lg:order-1 flex justify-center">
            <div className="photo-container">
              <picture>
                <source srcSet={photoMoiWebP} type="image/webp" />
                <img
                  src={photoMoiJpg}
                  alt="Portrait de Said Kraimbah"
                  className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover"
                  loading="lazy"
                  width="800"
                  height="1012"
                />
              </picture>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p data-reveal="fade" className="section-title">À propos</p>
            <h2 data-reveal="lines" className="section-heading">
              Passionné par le code propre et les solutions efficaces.
            </h2>

            <div data-reveal="stagger" className="space-y-6 text-ink-2">
              <p>
                Développeur logiciel spécialisé en <strong className="text-ink">C# .NET</strong> et{' '}
                <strong className="text-ink">React</strong>, je m&apos;efforce de créer des applications robustes et
                maintenables.
              </p>
              <p>
                Mon parcours m&apos;a appris la rigueur, l&apos;organisation et l&apos;importance de la communication
                claire dans les projets techniques.
              </p>
              <p>
                Je consacre du temps chaque jour à la veille technologique pour rester à la pointe des bonnes
                pratiques.
              </p>
            </div>

            <div data-reveal="stagger" className="flex flex-wrap gap-2 mt-8">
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
