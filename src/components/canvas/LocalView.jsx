/*
  LOCALVIEW — une vue dessinée dans son propre canvas, dans la page
  (écrans tactiles et mouvements réduits : le scroll natif la déplace avec le contenu).

  - Rendu en pause quand la vue est hors de l'écran
  - Position mesurée au scroll / redimensionnement seulement (jamais dans la boucle de rendu)
  - Résolution adaptée aux fps mesurés
*/
import { useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { getView, measureView, markSceneReady } from '../../lib/views'
import { GL_OPTIONS } from '../../lib/env'
import { useAdaptiveQuality, dprRange } from './useAdaptiveDpr'
import { CONTENT } from './content'

function Sync({ id, quality, onQuality }) {
  useAdaptiveQuality(quality, onQuality)
  useFrame(() => {
    const view = getView(id)
    // La forme principale (accueil) a rendu sa première image : la 3D est prête
    if (view.primary && !view.warmed) {
      view.warmed = true
      markSceneReady()
    }
  })
  return null
}

export default function LocalView({ id, props }) {
  const view = getView(id)
  // true au montage : la première image compile les shaders pendant le chargement
  const [visible, setVisible] = useState(true)
  const [quality, setQuality] = useState(1)

  useEffect(() => {
    const view = getView(id)
    const el = view.anchor
    let raf = 0
    const measure = () => {
      raf = 0
      measureView(view)
      view.visible = true // le canvas ne rend que lorsqu'il est à l'écran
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
      // r3f met pointer-events: auto sur son conteneur : on le coupe pour garder la page cliquable
      style={{ pointerEvents: 'none' }}
      camera={{ position: cam.position, fov: cam.fov }}
      dpr={dprRange(view.maxDpr, quality)}
      gl={{ ...GL_OPTIONS, antialias: view.kind === 'ring' || view.primary }}
      onCreated={({ camera, gl }) => {
        // En production, pas de vérification d'erreurs des shaders (attente forcée à chaque compilation)
        gl.debug.checkShaderErrors = import.meta.env.DEV
        camera.lookAt(...cam.target)
      }}
    >
      <Sync id={id} quality={quality} onQuality={setQuality} />
      <Content {...props} view={view} />
    </Canvas>
  )
}
