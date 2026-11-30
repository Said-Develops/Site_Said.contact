/*
  ABOUT — grand texte qui "s'allume" mot par mot au scroll,
  photo qui se dévoile, quelques repères clés.
*/
import { useRef } from 'react'
import { useReveal } from '../../lib/useReveal'
import { SectionLabel } from '../ui/Bits'
import photoMoiWebP from '../../assets/photo-moi-optimized.webp'
import photoMoiJpg from '../../assets/photo-moi-optimized.jpg'

const FACTS = [
  { label: 'Poste', value: 'Développeur Full Stack — Technology Partner' },
  { label: 'Formation', value: 'Master Développement Ingénierie Informatique' },
  { label: 'Stack', value: 'C#, .NET, TypeScript, React, SQL' },
  { label: 'Lieu', value: 'Luxembourg' },
]

export default function About() {
  const root = useRef(null)
  useReveal(root)

  return (
    <section id="about" ref={root} className="section">
      <div className="gutter">
        <SectionLabel index="01">À propos</SectionLabel>

        <p
          data-reveal="words"
          className="font-display font-semibold tracking-[-0.03em] leading-[1.05] text-[clamp(1.9rem,4.6vw,4.8rem)] max-w-[20ch] md:max-w-[24ch]"
        >
          Développeur logiciel spécialisé en C# .NET et React, je crée des applications robustes et
          maintenables — avec rigueur, organisation et une communication claire.
        </p>

        <div className="grid md:grid-cols-12 gap-12 md:gap-8 mt-20 md:mt-32 items-start">
          <div className="md:col-span-5 lg:col-span-4">
            <div data-reveal="clip" className="photo-frame overflow-hidden aspect-[4/5]">
              <picture>
                <source srcSet={photoMoiWebP} type="image/webp" />
                <img
                  src={photoMoiJpg}
                  alt="Portrait de Said Kraimbah"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width="800"
                  height="1012"
                />
              </picture>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-7 flex flex-col gap-12">
            <div className="space-y-6 text-lg leading-relaxed text-bone/70">
              <p data-reveal="lines">
                Mon parcours m&apos;a appris la rigueur, l&apos;organisation et l&apos;importance d&apos;une
                communication claire dans les projets techniques.
              </p>
              <p data-reveal="lines">
                Je consacre du temps chaque jour à la veille technologique pour rester à la pointe des
                bonnes pratiques.
              </p>
            </div>

            <dl className="border-t border-bone/15">
              {FACTS.map((fact) => (
                <div key={fact.label} data-reveal="fade" className="grid grid-cols-3 gap-4 py-4 border-b border-bone/15">
                  <dt className="mono-label text-mute pt-1">{fact.label}</dt>
                  <dd className="col-span-2">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
