/*
  Détection de l'environnement du visiteur.
  Sert à adapter l'expérience : mouvements réduits, écrans tactiles, WebGL absent…
*/
const mq = (query) => typeof window !== 'undefined' && window.matchMedia(query).matches

export const prefersReducedMotion = () => mq('(prefers-reduced-motion: reduce)')
export const isTouch = () => mq('(hover: none), (pointer: coarse)')
export const isSmallScreen = () => mq('(max-width: 767px)')

// Lightweight test (no throwaway context: creating one costs > 100 ms on mobile).
// If the real context then fails to be created, the 3D falls back to its CSS shapes (SafeBoundary).
export function hasWebGL() {
  return typeof window !== 'undefined' && !!(window.WebGL2RenderingContext || window.WebGLRenderingContext)
}
