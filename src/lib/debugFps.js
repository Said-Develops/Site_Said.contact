/*
  Compteur de fluidité — affiché seulement avec ?debug dans l'adresse.
  Montre les fps (moyenne sur 0,5 s), l'image la plus lente des 2 dernières
  secondes, le mode 3D (partagé / local), le nombre de canvas WebGL, et l'environnement
  (rendu logiciel, carte graphique, tactile, mouvements réduits, scroll lissé, erreurs).
*/
import { isSharedStage } from './views'
import { isSoftwareRendering, isTouch, prefersReducedMotion } from './env'

function gpuName() {
  try {
    const gl = document.createElement('canvas').getContext('webgl')
    if (!gl) return 'aucun WebGL'
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    const name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return String(name).replace(/^ANGLE \(|\)$/g, '').slice(0, 70)
  } catch {
    return 'inconnu'
  }
}

export function startFpsMeter() {
  const box = document.createElement('div')
  box.style.cssText =
    'position:fixed;left:8px;bottom:8px;z-index:9999;padding:8px 10px;border-radius:10px;' +
    'background:rgba(15,23,42,.85);color:#fff;font:12px/1.4 ui-monospace,monospace;pointer-events:none;white-space:pre;user-select:text'
  document.body.appendChild(box)

  const gpu = gpuName()
  const errors = []
  addEventListener('error', (e) => errors.push(e.message))
  addEventListener('unhandledrejection', (e) => errors.push(String(e.reason?.message || e.reason)))

  let frames = 0
  let acc = 0
  let last = performance.now()
  const worst = []
  const loop = (now) => {
    const dt = now - last
    last = now
    frames++
    acc += dt
    worst.push([now, dt])
    while (worst.length && now - worst[0][0] > 2000) worst.shift()
    if (acc >= 500) {
      const fps = (frames * 1000) / acc
      const max = Math.max(...worst.map((w) => w[1]))
      box.textContent =
        `${fps.toFixed(0)} fps\n` +
        `pire image : ${max.toFixed(0)} ms\n` +
        `3D : ${isSharedStage() ? 'partagée' : 'locale'} · ${document.querySelectorAll('canvas').length} canvas
` +
        `rendu logiciel : ${isSoftwareRendering() ? 'oui' : 'non'} · allégé : ${document.documentElement.classList.contains('lite-gfx') ? 'oui' : 'non'}
` +
        `GPU : ${gpu}
` +
        `tactile : ${isTouch() ? 'oui' : 'non'} · mvts réduits : ${prefersReducedMotion() ? 'oui' : 'non'} · lenis : ${document.documentElement.classList.contains('lenis') ? 'oui' : 'non'}
` +
        `écran ${innerWidth}×${innerHeight} · dpr ${devicePixelRatio.toFixed(2)}
` +
        `erreurs : ${errors.length ? errors.slice(-2).join(' | ').slice(0, 120) : 'aucune'}`
      box.style.color = fps < 50 || max > 50 ? '#fca5a5' : '#86efac'
      frames = 0
      acc = 0
    }
    requestAnimationFrame(loop)
  }
  requestAnimationFrame(loop)
}
