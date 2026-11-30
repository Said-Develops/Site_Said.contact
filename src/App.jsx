/*
  APP — chef d'orchestre.
  - Scroll fluide (Lenis + GSAP), sauf si l'utilisateur préfère réduire les animations
  - Header, puis les sections ; la forme 3D vit dans l'accueil (Hero)
*/
import { useEffect, useState } from 'react'
import { ScrollTrigger } from './lib/gsap'
import { initSmoothScroll } from './lib/scroll'
import { prefersReducedMotion } from './lib/env'

import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Parcours from './components/sections/Parcours'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'

export default function App() {
  const [reduced] = useState(prefersReducedMotion)

  useEffect(() => {
    if (!reduced) initSmoothScroll()
    // Les images chargées changent la hauteur de la page : on recalcule les déclencheurs
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)

    // Halo des cartes ".spot" : on transmet la position de la souris en variables CSS
    const onPointerMove = (e) => {
      const card = e.target.closest?.('.spot')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      window.removeEventListener('load', refresh)
      document.removeEventListener('pointermove', onPointerMove)
    }
  }, [reduced])

  return (
    <>
      <a href="#about" className="skip-link">Aller au contenu</a>
      <Header />
      <main>
        <Hero reduced={reduced} />
        <div className="divider" />
        <About />
        <div className="divider" />
        <Skills />
        <div className="divider" />
        <Parcours />
        <div className="divider" />
        <Projects />
        <div className="divider" />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
