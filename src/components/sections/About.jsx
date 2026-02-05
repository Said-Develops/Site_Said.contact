/*
  ABOUT - Section À propos avec photo ronde et animations
*/

import photoMoi from '../../assets/photo-moi-large.jpeg'

function About() {
  return (
    <section id="about" className="relative">
      <div className="divider" />

      {/* Blob décoratif */}
      <div className="gradient-blob blob-cyan w-64 h-64 top-40 right-10" />

      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Image avec contour gradient */}
          <div className="order-2 lg:order-1 flex justify-center">
            <div className="photo-container animate-fade-in-up">
              <img
                src={photoMoi}
                alt="Said Kraimbah"
                className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <p className="section-title animate-fade-in-up">À propos</p>
            <h2 className="section-heading animate-fade-in-up delay-100">
              Passionné par le code propre et les solutions efficaces.
            </h2>

            <div className="space-y-6 opacity-70 animate-fade-in-up delay-200">
              <p>
                Développeur logiciel spécialisé en <strong className="opacity-100">C#</strong> et <strong className="opacity-100">.NET</strong>,
                je m'efforce de créer des applications robustes et maintenables.
              </p>
              <p>
                Mon parcours m'a appris la rigueur, l'organisation et l'importance
                de la communication claire dans les projets techniques.
              </p>
              <p>
                Je consacre du temps chaque jour à la veille technologique
                pour rester à la pointe des bonnes pratiques.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
