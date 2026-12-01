/*
  LOCALVIEW — a view drawn in its own canvas, inside the page
  (touch screens and reduced motion: native scroll moves it with the content).

  - Rendering paused when the view is off screen
  - Position measured on scroll / resize only (never in the render loop)
  - Adaptive resolution based on the measured fps
*/
import { useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { getView, measureView, markSceneReady } from '../../lib/views'
import { useAdaptiveQuality, dprRange } from './useAdaptiveDpr'
import { CONTENT } from './content'

function Sync({ id, quality, onQuality }) {
  useAdaptiveQuality(quality, onQuality)
  useFrame(() => {
    const view = getView(id)
    // The primary shape (home page) has rendered its first frame: the 3D is ready
    if (view.primary && !view.warmed) {
      view.warmed = true
      markSceneReady()
    }
  })
  return null
}

export default function LocalView({ id, props }) {
  const view = getView(id)
  // true at mount: the first frame compiles the shaders during the loading screen
  const [visible, setVisible] = useState(true)
  const [quality, setQuality] = useState(1)

  useEffect(() => {
    const view = getView(id)
    const el = view.anchor
    let raf = 0
    const measure = () => {
      raf = 0
      measureView(view)
      view.visible = true // the canvas only renders while it is on screen
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const ro = new ResizeObserver(schedule)
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '150px 0px' })
    io.observe(el)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      ro.disconnect()
      io.disconnect()
    }
  }, [id])

  const Content = CONTENT[view.kind]
  const cam = view.camera
  return (
    <Canvas
      frameloop={visible ? 'always' : 'never'}
      // r3f sets pointer-events: auto on its container: disable it so the page stays clickable
      style={{ pointerEvents: 'none' }}
      camera={{ position: cam.position, fov: cam.fov }}
      dpr={dprRange(view.maxDpr, quality)}
      gl={{ antialias: view.kind === 'ring' || view.primary, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ camera, gl }) => {
        // In production, no shader error checking (forced wait on each compilation)
        gl.debug.checkShaderErrors = import.meta.env.DEV
        camera.lookAt(...cam.target)
      }}
    >
      <Sync id={id} quality={quality} onQuality={setQuality} />
      <Content {...props} view={view} />
    </Canvas>
  )
}
