/*
  Détection de l'environnement du visiteur.
  Sert à adapter l'expérience : mouvements réduits, écrans tactiles, WebGL absent…
*/
const mq = (query) => typeof window !== 'undefined' && window.matchMedia(query).matches

export const prefersReducedMotion = () => mq('(prefers-reduced-motion: reduce)')
export const isTouch = () => mq('(hover: none), (pointer: coarse)')
export const isSmallScreen = () => mq('(max-width: 767px)')

// Tested only once: each test creates a WebGL context, which we release right away
let webglSupport = null
export function hasWebGL() {
  if (webglSupport !== null) return webglSupport
  try {
    const canvas = document.createElement('canvas')
    const gl = window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    webglSupport = !!gl
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    webglSupport = false
  }
  return webglSupport
}
