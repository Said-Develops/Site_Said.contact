/*
  Fluidity counter — displayed only with ?debug in the address.
  Shows the fps (averaged over 0.5 s), the slowest frame of the last
  2 seconds, the 3D mode (shared / local) and the number of WebGL canvases.
*/
import { isSharedStage } from './views'

export function startFpsMeter() {
  const box = document.createElement('div')
  box.style.cssText =
    'position:fixed;left:8px;bottom:8px;z-index:9999;padding:8px 10px;border-radius:10px;' +
    'background:rgba(15,23,42,.85);color:#fff;font:12px/1.4 ui-monospace,monospace;pointer-events:none;white-space:pre'
  document.body.appendChild(box)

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
        `3D : ${isSharedStage() ? 'partagée' : 'locale'} · ${document.querySelectorAll('canvas').length} canvas`
      box.style.color = fps < 50 || max > 50 ? '#fca5a5' : '#86efac'
      frames = 0
      acc = 0
    }
    requestAnimationFrame(loop)
  }
  requestAnimationFrame(loop)
}
