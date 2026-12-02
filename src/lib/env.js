/*
  Détection de l'environnement du visiteur.
  Sert à adapter l'expérience : mouvements réduits, écrans tactiles, WebGL absent…
*/
const mq = (query) => typeof window !== 'undefined' && window.matchMedia(query).matches

export const prefersReducedMotion = () => mq('(prefers-reduced-motion: reduce)')
export const isTouch = () => mq('(hover: none), (pointer: coarse)')
export const isSmallScreen = () => mq('(max-width: 767px)')

// Options communes des contextes 3D. failIfMajorPerformanceCaveat : si le navigateur
// n'a que du rendu logiciel (carte graphique non utilisée, pilote de secours de Windows,
// SwiftShader…), la création échoue et le site affiche ses formes CSS au lieu d'une 3D
// calculée par le processeur, qui ralentirait toutes les animations de la page.
export const GL_OPTIONS = { alpha: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true }

// Test léger (pas de contexte jetable : en créer un coûte plus de 100 ms sur mobile).
// Si le vrai contexte échoue ensuite, la 3D reprend ses formes CSS (SafeBoundary).
export function hasWebGL() {
  return typeof window !== 'undefined' && !!(window.WebGL2RenderingContext || window.WebGLRenderingContext)
}
