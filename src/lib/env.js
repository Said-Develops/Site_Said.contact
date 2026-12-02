/*
  Détection de l'environnement du visiteur.
  Sert à adapter l'expérience : mouvements réduits, écrans tactiles, WebGL absent…
*/
const mq = (query) => typeof window !== 'undefined' && window.matchMedia(query).matches

export const prefersReducedMotion = () => mq('(prefers-reduced-motion: reduce)')
export const isTouch = () => mq('(hover: none), (pointer: coarse)')
export const isSmallScreen = () => mq('(max-width: 767px)')

export const GL_OPTIONS = { alpha: true, powerPreference: 'high-performance' }

// Rendu logiciel : le navigateur n'utilise pas la carte graphique (accélération désactivée,
// pilote de secours de Windows, SwiftShader…) et le processeur dessine tout, page comprise.
// Détecté une fois, sur ordinateur seulement (sur mobile, créer un contexte de test coûte
// plus de 100 ms, et les téléphones dessinent toujours avec leur puce graphique).
// Un contexte qui refuse failIfMajorPerformanceCaveat alors qu'un contexte normal
// s'ouvre = rendu logiciel.
let software = null
export function isSoftwareRendering() {
  if (software !== null) return software
  software = false
  if (typeof document === 'undefined' || isTouch()) return software
  const open = (opts) => document.createElement('canvas').getContext('webgl', opts)
  const release = (gl) => gl?.getExtension('WEBGL_lose_context')?.loseContext()
  const fast = open({ failIfMajorPerformanceCaveat: true })
  if (fast) release(fast)
  else {
    const any = open()
    software = !!any
    release(any)
  }
  return software
}

// Test léger (pas de contexte jetable : en créer un coûte plus de 100 ms sur mobile).
// Si le vrai contexte échoue ensuite, la 3D reprend ses formes CSS (SafeBoundary).
export function hasWebGL() {
  return typeof window !== 'undefined' && !!(window.WebGL2RenderingContext || window.WebGLRenderingContext)
}
