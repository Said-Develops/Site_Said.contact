/*
  APP — chef d'orchestre.
  - Préchargement → révélation du site
  - Scroll fluide (Lenis + GSAP)
  - Scène WebGL fixée derrière le contenu (chargée en différé)
  - Curseur personnalisé, grain, puis les sections
*/
import { lazy, Suspense, useEffect, useState } from 'react'
import { ScrollTrigger } from './lib/gsap'
import { initSmoothScroll, lockScroll } from './lib/scroll'
import { hasWebGL, isTouch, prefersReducedMotion } from './lib/env'

import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Marquee from './components/ui/Marquee'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Parcours from './components/sections/Parcours'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'

const Scene = lazy(() => import('./components/canvas/Scene'))

export default function App() {
  const [env] = useState(() => ({
    reduced: prefersReducedMotion(),
    webgl: hasWebGL(),
    touch: isTouch(),
  }))
  const [ready, setReady] = useState(env.reduced)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    if (!env.reduced) {
      initSmoothScroll()
      lockScroll(true)
    }
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [env.reduced])

  useEffect(() => {
    if (!ready) return
    lockScroll(false)
    ScrollTrigger.refresh()
  }, [ready])

  return (
    <>
      <a href="#about" className="skip-link">Aller au contenu</a>

      {!env.reduced && <Preloader onReveal={() => setReady(true)} />}

      {env.webgl ? (
        <Suspense fallback={null}>
          <Scene reduced={env.reduced} touch={env.touch} />
        </Suspense>
      ) : (
        <div className="bg-fallback" aria-hidden="true" />
      )}

      {!env.touch && !env.reduced && <Cursor />}
      <div className="grain" aria-hidden="true" />

      <Header />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Skills />
        <Parcours />
        <Projects hoverImages={env.webgl && !env.touch} />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
