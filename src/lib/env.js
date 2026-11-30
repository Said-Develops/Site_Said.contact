/*
  Détection de l'environnement du visiteur.
  Sert à adapter l'expérience : mouvements réduits, écrans tactiles, WebGL absent…
*/
const mq = (query) => typeof window !== 'undefined' && window.matchMedia(query).matches

export const prefersReducedMotion = () => mq('(prefers-reduced-motion: reduce)')
export const isTouch = () => mq('(hover: none), (pointer: coarse)')
export const isSmallScreen = () => mq('(max-width: 767px)')

export function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')))
  } catch {
    return false
  }
}
