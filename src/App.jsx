/*
  APP — chef d'orchestre.
  - Écran de chargement (lib/loading.js) : attend les polices et la 3D
  - Scroll lissé (Lenis + GSAP) sur ordinateur seulement : sur tactile, le scroll
    natif est le plus fluide ; désactivé si l'utilisateur préfère réduire les animations
  - Zone 3D partagée (Stage) sur ordinateur, chargée en différé
*/
import { lazy, Suspense, useEffect, useState } from 'react'
import { initSmoothScroll, lockScroll } from './lib/scroll'
import { isTouch, prefersReducedMotion, hasWebGL, isSoftwareRendering } from './lib/env'
import { isSharedStage, sceneReady, markStageFailed } from './lib/views'
import { startLoading, siteReady } from './lib/loading'
import SafeBoundary from './components/ui/SafeBoundary'

import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Parcours from './components/sections/Parcours'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'

const Stage = lazy(() => import('./components/canvas/Stage'))

// Échec de la zone 3D partagée : les vues reprennent leurs formes CSS
function StageFailed() {
  useEffect(() => markStageFailed(), [])
  return null
}

export default function App() {
  const [reduced] = useState(prefersReducedMotion)
  const [shared] = useState(isSharedStage)

  useEffect(() => {
    if (!reduced && !isTouch()) initSmoothScroll()
    // Rendu logiciel (carte graphique non utilisée) : effets CSS allégés
    if (hasWebGL() && isSoftwareRendering()) document.documentElement.classList.add('lite-gfx')
    lockScroll(true)

    // Chargement : polices + 3D (rien à attendre sans WebGL)
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve()
    const scene = hasWebGL() ? sceneReady : Promise.resolve()
    startLoading([
      [fonts, 30],
      [scene, 50],
    ])
    // ScrollTrigger se recalcule seul au chargement et au redimensionnement : pas de
    // recalcul manuel (chacun recalcule tous les déclencheurs, coûteux sur mobile)
    siteReady.then(() => lockScroll(false))
  }, [reduced])

  return (
    <>
      <a href="#about" className="skip-link">Aller au contenu</a>
      {shared && (
        <SafeBoundary fallback={<StageFailed />}>
          <Suspense fallback={null}>
            <Stage />
          </Suspense>
        </SafeBoundary>
      )}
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
