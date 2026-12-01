/*
  Détection de l'environnement du visiteur.
  Sert à adapter l'expérience : mouvements réduits, écrans tactiles, WebGL absent…
*/
const mq = (query) => typeof window !== 'undefined' && window.matchMedia(query).matches

export const prefersReducedMotion = () => mq('(prefers-reduced-motion: reduce)')
export const isTouch = () => mq('(hover: none), (pointer: coarse)')
export const isSmallScreen = () => mq('(max-width: 767px)')

// Test léger (pas de contexte jetable : en créer un coûte plus de 100 ms sur mobile).
// Si le vrai contexte échoue ensuite, la 3D reprend ses formes CSS (SafeBoundary).
export function hasWebGL() {
  return typeof window !== 'undefined' && !!(window.WebGL2RenderingContext || window.WebGLRenderingContext)
}
