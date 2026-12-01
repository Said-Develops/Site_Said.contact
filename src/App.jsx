/*
  APP — orchestrator.
  - Loading screen (lib/loading.js): waits for fonts and the 3D to be ready
  - Smooth scroll (Lenis + GSAP) on desktop only: on touch, native scroll
    is the smoothest; disabled if the user prefers reduced motion
  - Shared 3D canvas (Stage) on desktop, loaded lazily
*/
import { lazy, Suspense, useEffect, useState } from 'react'
import { initSmoothScroll, lockScroll } from './lib/scroll'
import { isTouch, prefersReducedMotion, hasWebGL } from './lib/env'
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

// Fails the shared canvas: the views fall back to their CSS shapes
function StageFailed() {
  useEffect(() => markStageFailed(), [])
  return null
}

export default function App() {
  const [reduced] = useState(prefersReducedMotion)
  const [shared] = useState(isSharedStage)

  useEffect(() => {
    if (!reduced && !isTouch()) initSmoothScroll()
    lockScroll(true)

    // Loading: fonts + 3D (or nothing to wait for without WebGL)
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve()
    const scene = hasWebGL() ? sceneReady : Promise.resolve()
    startLoading([
      [fonts, 30],
      [scene, 50],
    ])
    // ScrollTrigger refreshes itself on load and on resize: no manual refresh
    // (each refresh recomputes every trigger, expensive on mobile)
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
