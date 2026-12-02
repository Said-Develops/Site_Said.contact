/*
  Registre des vues 3D — bundle principal, sans dépendance à three.js.

  Chaque forme 3D de la page est une « vue » : un élément HTML (ancre) qui donne
  sa position et sa taille, plus le contenu à y dessiner (kind + props).

  Deux modes d'affichage :
  - partagé (ordinateur, scroll lissé actif) : une seule zone de dessin fixe derrière
    la page dessine chaque vue à la position de son ancre (Stage.jsx). Un seul contexte
    WebGL, shaders compilés une fois, rendu synchronisé avec le scroll (même tick GSAP).
  - local   (tactile, mouvements réduits) : chaque vue garde son canvas dans la page
    (LocalView.jsx). Le scroll natif déplace le canvas avec le contenu : aucun décalage
    visuel, ce qu'une zone fixe ne pourrait pas garantir.
*/
import { hasWebGL, isTouch, prefersReducedMotion } from './env'

let shared = null
export function isSharedStage() {
  if (shared === null) shared = hasWebGL() && !isTouch() && !prefersReducedMotion()
  return shared
}

/* --------------------------------------------------------------- Caméras */

function cam(fov, position, target) {
  const d = Math.hypot(position[0] - target[0], position[1] - target[1], position[2] - target[2])
  return { fov, position, target, dist: d }
}
export const BLOB_CAMERA = cam(35, [0, 0, 5], [0, 0, 0])
export const RING_CAMERA = cam(30, [0, 3.2, 10], [0, -0.2, 0])

/* -------------------------------------------------------------- Registre */

let nextId = 1
const views = new Map()
const listeners = new Set()
let snapshot = []

function emit() {
  snapshot = [...views.values()]
  listeners.forEach((l) => l())
}
export function subscribeViews(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export const getViews = () => snapshot

const allViews = new Map()
// Accès par id : les composants reçoivent l'id et travaillent sur l'objet partagé
export const getView = (id) => allViews.get(id)

export function createView({ kind, camera, primary = false, maxDpr = 1.5 }) {
  const view = {
    id: nextId++,
    kind,
    camera,
    primary,
    maxDpr,
    props: {},
    anchor: null,
    near: false, // proche de l'écran (IntersectionObserver)
    visible: false, // réellement à l'écran (mesuré à chaque image)
    warmed: false,
    rect: { left: 0, top: 0, width: 1, height: 1 },
    aspect: 1,
    vw: 1,
    vh: 1,
  }
  allViews.set(view.id, view)
  return view
}
// Garde la vue accessible tant que son composant est monté (oubliée au démontage)
export function trackView(view) {
  allViews.set(view.id, view)
  return () => allViews.delete(view.id)
}

// Observateur partagé : marque les vues proches de l'écran
let io = null
function observer() {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target.__view
          if (v) v.near = e.isIntersecting
        }
      },
      { rootMargin: '300px 0px' }
    )
  }
  return io
}

export function registerView(view) {
  views.set(view.id, view)
  view.anchor.__view = view
  observer().observe(view.anchor)
  emit()
  return () => {
    observer().unobserve(view.anchor)
    views.delete(view.id)
    emit()
  }
}
export function updateViewProps(view, props) {
  view.props = props
  if (views.has(view.id)) emit()
}

// Position / taille d'une vue, et dimensions du plan visible (z = 0) pour sa caméra
export function measureView(v) {
  const r = v.anchor.getBoundingClientRect()
  v.rect = { left: r.left, top: r.top, width: r.width || 1, height: r.height || 1 }
  v.aspect = v.rect.width / v.rect.height
  v.vh = 2 * v.camera.dist * Math.tan(((v.camera.fov * Math.PI) / 180) / 2)
  v.vw = v.vh * v.aspect
  v.visible = r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth
}

/* ---------------------------------------- Échec de la 3D (contexte non créé…) */

let stageFailed = false
const failListeners = new Set()
export function markStageFailed() {
  stageFailed = true
  // Sans 3D (souvent : pas d'accélération graphique), la page allège aussi ses flous
  document.documentElement.classList.add('no-3d')
  markSceneReady() // l'écran de chargement n'attend pas une 3D qui ne viendra pas
  failListeners.forEach((l) => l())
}
export const subscribeStageFailed = (l) => (failListeners.add(l), () => failListeners.delete(l))
export const getStageFailed = () => stageFailed

/* ----------------------------------------------------------- 3D prête */

let resolveScene
export const sceneReady = new Promise((r) => (resolveScene = r))
export const markSceneReady = () => resolveScene()
