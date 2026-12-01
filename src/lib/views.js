/*
  3D view registry — main chunk, no dependency on three.js.

  Each 3D shape on the page is a "view": an HTML element (anchor) that gives
  its position and size, plus the content to draw there (kind + props).

  Two display modes:
  - shared  (desktop, smooth scroll active): a single fixed canvas behind the page
    draws every view at its anchor's position (Stage.jsx). One WebGL context,
    shaders compiled once, rendering synced with the scroll (same GSAP tick).
  - local   (touch, reduced motion): each view keeps its own canvas inside the page
    (LocalView.jsx). Native scroll moves the canvas with the content:
    no visual lag, which a fixed canvas couldn't guarantee.
*/
import { hasWebGL, isTouch, prefersReducedMotion } from './env'

let shared = null
export function isSharedStage() {
  if (shared === null) shared = hasWebGL() && !isTouch() && !prefersReducedMotion()
  return shared
}

/* --------------------------------------------------------------- Cameras */

function cam(fov, position, target) {
  const d = Math.hypot(position[0] - target[0], position[1] - target[1], position[2] - target[2])
  return { fov, position, target, dist: d }
}
export const BLOB_CAMERA = cam(35, [0, 0, 5], [0, 0, 0])
export const RING_CAMERA = cam(30, [0, 3.2, 10], [0, -0.2, 0])

/* --------------------------------------------------------------- Registry */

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
// Access by id: components receive the id and work on the shared object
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
    near: false, // close to the viewport (IntersectionObserver)
    visible: false, // actually on screen (measured each frame)
    warmed: false,
    rect: { left: 0, top: 0, width: 1, height: 1 },
    aspect: 1,
    vw: 1,
    vh: 1,
  }
  allViews.set(view.id, view)
  return view
}
// Keeps the view accessible while its component is mounted (forgotten on unmount)
export function trackView(view) {
  allViews.set(view.id, view)
  return () => allViews.delete(view.id)
}

// Shared observer: marks the views that are close to the screen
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

// Position / size of a view, and dimensions of the visible plane (z = 0) for its camera
export function measureView(v) {
  const r = v.anchor.getBoundingClientRect()
  v.rect = { left: r.left, top: r.top, width: r.width || 1, height: r.height || 1 }
  v.aspect = v.rect.width / v.rect.height
  v.vh = 2 * v.camera.dist * Math.tan(((v.camera.fov * Math.PI) / 180) / 2)
  v.vw = v.vh * v.aspect
  v.visible = r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth
}

/* ------------------------------------------------- 3D failure (context not created…) */

let stageFailed = false
const failListeners = new Set()
export function markStageFailed() {
  stageFailed = true
  markSceneReady() // don't keep the loading screen waiting for a 3D that won't come
  failListeners.forEach((l) => l())
}
export const subscribeStageFailed = (l) => (failListeners.add(l), () => failListeners.delete(l))
export const getStageFailed = () => stageFailed

/* ------------------------------------------------------- 3D ready */

let resolveScene
export const sceneReady = new Promise((r) => (resolveScene = r))
export const markSceneReady = () => resolveScene()
