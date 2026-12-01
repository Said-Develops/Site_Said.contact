/*
  STAGE — single WebGL canvas, fixed behind the page (desktop, smooth scroll active).

  - Each view (lib/views.js) is drawn in the rectangle of its anchor element
    (scissor + viewport): a single context, shaders compiled once.
  - Rendering is driven by the GSAP tick, right after Lenis: the positions
    read are those of the scroll in the same frame, no lag between the shape and the page.
  - Warm-up: each scene is compiled and sent to the GPU during the loading screen,
    so no stutter when a shape appears while scrolling.
  - When no shape is near the screen, nothing is computed anymore.
*/
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { Canvas, createPortal, useFrame, useThree, advance } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from '../../lib/gsap'
import { getViews, getView, subscribeViews, measureView, markSceneReady } from '../../lib/views'
import { useAdaptiveQuality, dprRange } from './useAdaptiveDpr'
import { CONTENT, makeCamera } from './content'

function ViewScene({ id }) {
  const view = getView(id)
  const scene = useMemo(() => new THREE.Scene(), [])
  const camera = useMemo(() => makeCamera(getView(id).camera), [id])
  useEffect(() => {
    const view = getView(id)
    view.scene = scene
    view.cam = camera
    return () => {
      view.scene = null
      view.warmed = false
    }
  }, [id, scene, camera])
  const Content = CONTENT[view.kind]
  return createPortal(<Content {...view.props} view={view} />, scene, { camera })
}

function Compositor({ quality, onQuality }) {
  const gl = useThree((s) => s.gl)
  useAdaptiveQuality(quality, onQuality)

  // 1. Before the content: positions measured + warm-up of new scenes
  useFrame(() => {
    let allWarm = true
    for (const v of getViews()) {
      if (v.anchor && v.near) measureView(v)
      else v.visible = false
      if (v.scene && !v.warmed) {
        // Compiles the shaders and sends geometries/textures to the GPU
        // with a 1-pixel render: nothing visible, but the first real display is instant
        gl.compile(v.scene, v.cam)
        gl.setScissorTest(true)
        gl.setViewport(0, 0, 1, 1)
        gl.setScissor(0, 0, 1, 1)
        gl.render(v.scene, v.cam)
        gl.setScissorTest(false)
        v.warmed = true
      }
      if (!v.warmed) allWarm = false
    }
    if (allWarm && getViews().length) markSceneReady()
  }, -1)

  // 2. After the content: each view drawn in its rectangle
  useFrame((state) => {
    const H = state.size.height
    gl.setScissorTest(false)
    gl.clear(true, true, false)
    gl.setScissorTest(true)
    for (const v of getViews()) {
      if (!v.visible || !v.scene) continue
      const { left, top, width, height } = v.rect
      const y = H - (top + height)
      gl.setViewport(left, y, width, height)
      gl.setScissor(left, y, width, height)
      if (v.cam.aspect !== v.aspect) {
        v.cam.aspect = v.aspect
        v.cam.updateProjectionMatrix()
      }
      gl.clearDepth()
      gl.render(v.scene, v.cam)
    }
    gl.setScissorTest(false)
  }, 1)

  return null
}

// Rendering driven by the GSAP tick (Lenis has already updated the scroll in this tick)
function Driver() {
  const get = useThree((s) => s.get)
  useEffect(() => {
    let drawn = false
    const tick = (time) => {
      const views = getViews()
      const active = views.some((v) => v.near || (v.scene && !v.warmed))
      // One last frame after the last view leaves the screen, to clear the canvas
      if (!active && !drawn) return
      drawn = active
      advance(time, true, get())
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [get])
  return null
}

export default function Stage() {
  const views = useSyncExternalStore(subscribeViews, getViews)
  const [quality, setQuality] = useState(1)

  return (
    <Canvas
      frameloop="never"
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh', // desktop only: no address bar that shows / hides
        pointerEvents: 'none',
        // Above the decorative halos and blurred shapes (z-index 0),
        // below the page layers (band, tech name, text containers)
        zIndex: 1,
      }}
      dpr={dprRange(1.5, quality)}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        // In production, no shader error checking: it forces waiting for each
        // compilation (blocking) instead of letting the driver compile in parallel
        gl.debug.checkShaderErrors = import.meta.env.DEV
        gl.autoClear = false
        gl.setClearColor(0x000000, 0)
      }}
    >
      <Driver />
      <Compositor quality={quality} onQuality={setQuality} />
      {views.map((v) => (
        <ViewScene key={v.id} id={v.id} />
      ))}
    </Canvas>
  )
}
