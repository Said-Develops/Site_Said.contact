/*
  Écran de chargement — pilote l'élément #preloader écrit dans index.html
  (visible tout de suite, avant même le JavaScript : jamais d'écran blanc).

  La progression suit de vraies étapes (application démarrée, polices, 3D prête),
  ce n'est jamais une attente artificielle :
  - à une visite suivante (sessionStorage), le compteur avance beaucoup plus vite
  - un plafond de sécurité force l'ouverture après quelques secondes
  À la fin, un rideau se lève et `siteReady` est résolu :
  les animations d'entrée de l'accueil attendent ce signal.
*/
import { prefersReducedMotion } from './env'

let resolveSite
export const siteReady = new Promise((r) => (resolveSite = r))

const el = typeof document !== 'undefined' ? document.getElementById('preloader') : null
const MAX_WAIT = 4500 // ms depuis le début de la navigation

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
    /* navigation privée : rien à retenir */
  }
  if (!el) return resolveSite()
  el.dataset.done = '1'
  el.classList.add('is-done')
  // Les animations de l'accueil démarrent pendant que le rideau se lève
  setTimeout(resolveSite, prefersReducedMotion() ? 0 : 250)
  const remove = () => el.remove()
  if (prefersReducedMotion()) remove()
  else el.addEventListener('transitionend', remove, { once: true })
  setTimeout(remove, 1500) // sécurité
}

/**
 * Démarre le suivi. `tasks` : liste de [promesse, poids] (poids ajoutés à la base de 20).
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

  target = 20 // l'application a démarré
  for (const [p, weight] of tasks) p.then(() => (target += weight))

  const speed = repeat ? 400 : 120 // pourcents par seconde, au maximum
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
