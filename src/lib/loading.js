/*
  Loading screen — drives the #preloader element written in index.html
  (visible immediately, even before the JavaScript: never a blank screen).

  The progress follows real steps (app started, fonts, 3D ready);
  it is never an artificial delay:
  - on a repeat visit (sessionStorage) the counter runs much faster
  - a safety cap forces the opening after a few seconds
  At the end, a curtain lifts and `siteReady` is resolved:
  the home page intro animations wait for this signal.
*/
import { prefersReducedMotion } from './env'

let resolveSite
export const siteReady = new Promise((r) => (resolveSite = r))

const el = typeof document !== 'undefined' ? document.getElementById('preloader') : null
const MAX_WAIT = 4500 // ms since navigation start

let target = 0
let shown = 0
let started = false
let finished = false

function render() {
  if (!el) return
  const pct = Math.round(shown)
  el.querySelector('[data-pct]').textContent = String(pct).padStart(2, '0')
  el.style.setProperty('--progress', shown / 100)
}

function finish() {
  if (finished) return
  finished = true
  try {
    sessionStorage.setItem('sk-visited', '1')
  } catch {
    /* private browsing: nothing to remember */
  }
  if (!el) return resolveSite()
  el.dataset.done = '1'
  el.classList.add('is-done')
  // Hero animations start while the curtain lifts
  setTimeout(resolveSite, prefersReducedMotion() ? 0 : 250)
  const remove = () => el.remove()
  if (prefersReducedMotion()) remove()
  else el.addEventListener('transitionend', remove, { once: true })
  setTimeout(remove, 1500) // safety
}

/**
 * Starts tracking. `tasks`: list of [promise, weight] (weights summed with the base 20).
 */
export function startLoading(tasks) {
  if (started) return
  started = true
  if (!el) {
    const cap = new Promise((r) => setTimeout(r, MAX_WAIT))
    Promise.race([Promise.all(tasks.map(([p]) => p)), cap]).then(finish)
    return
  }
  const repeat = (() => {
    try {
      return sessionStorage.getItem('sk-visited') === '1'
    } catch {
      return false
    }
  })()

  target = 20 // the application has started
  for (const [p, weight] of tasks) p.then(() => (target += weight))

  const speed = repeat ? 400 : 120 // percent per second, max
  let last = performance.now()
  const tick = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    if (performance.now() > MAX_WAIT) target = 100
    shown = Math.min(target, shown + Math.max(speed * 0.15, (target - shown) * 6) * dt)
    if (target - shown < 0.2) shown = target
    render()
    if (shown >= 100) finish()
    else requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}
