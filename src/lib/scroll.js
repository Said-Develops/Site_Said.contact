/*
  Smooth scroll avec Lenis, synchronisé sur l'horloge de GSAP
  (sinon ScrollTrigger lit une position de scroll en retard d'une frame).
*/
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'

let lenis = null

export function initSmoothScroll() {
  if (lenis) return lenis

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    anchors: true,
    autoRaf: false,
  })

  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)

  return lenis
}

export function scrollToTarget(target) {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.6 })
    return
  }
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  if (target === 0) window.scrollTo({ top: 0, behavior })
  else document.querySelector(target)?.scrollIntoView({ behavior })
}

// Bloque / débloque le scroll (préchargement, menu mobile, fenêtre projet)
export function lockScroll(locked) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.classList.toggle('is-locked', locked)
}
