/*
  HERO - Section d'accueil avec animations subtiles
*/

function Hero() {
  return (
    <section className="min-h-[90vh] flex items-center relative overflow-hidden">
      {/* Blobs décoratifs */}
      <div className="gradient-blob blob-blue w-72 h-72 top-20 -right-20 animate-float" />
      <div className="gradient-blob blob-purple w-96 h-96 -bottom-20 -left-20 animate-float delay-200" style={{ animationDelay: '2s' }} />

      <div className="section-container relative z-10">
        <div className="max-w-3xl">
          {/* Intro text */}
          <p className="text-sm mb-6 opacity-60 animate-fade-in-up">
            Développeur Logiciel
          </p>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.9] mb-8 animate-fade-in-up delay-100">
            Créer des solutions
            <span className="opacity-50"> élégantes </span>
            et performantes.
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl max-w-xl mb-12 opacity-70 animate-fade-in-up delay-200">
            Spécialisé en C#, .NET et React. Je conçois des applications
            robustes avec une attention particulière à la qualité du code.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300">
            <a href="#projects" className="btn-primary">
              Voir mes projets
            </a>
            <a href="#contact" className="btn-secondary">
              Me contacter
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden md:block animate-fade-in delay-500">
          <a href="#about" className="opacity-40 hover:opacity-70 transition-opacity">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
