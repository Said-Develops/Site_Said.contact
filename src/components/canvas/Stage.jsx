/*
  STAGE — zone de dessin WebGL unique, fixée derrière la page (ordinateur, scroll lissé actif).

  - Chaque vue (lib/views.js) est dessinée dans le rectangle de son ancre
    (scissor + viewport) : un seul contexte, des shaders compilés une seule fois.
  - Le rendu suit l'horloge GSAP, juste après Lenis : les positions lues sont
    celles du scroll de la même image, aucun décalage entre la forme et la page.
  - Préparation : chaque scène est compilée et envoyée au GPU pendant l'écran de
    chargement, donc aucun à-coup quand une forme apparaît au scroll.
  - Quand aucune forme n'est proche de l'écran, plus rien n'est calculé.
*/
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { Canvas, createPortal, useFrame, useThree, advance } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from '../../lib/gsap'
import { getViews, getView, subscribeViews, measureView, markSceneReady } from '../../lib/views'
import { GL_OPTIONS, isSoftwareRendering } from '../../lib/env'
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

  // 1. Avant le contenu : positions mesurées + préparation des nouvelles scènes
  useFrame(() => {
    let allWarm = true
    for (const v of getViews()) {
      if (v.anchor && v.near) measureView(v)
      else v.visible = false
      if (v.scene && !v.warmed) {
        // Compile les shaders et envoie géométries / textures au GPU
        // avec un rendu d'un pixel : rien de visible, mais le premier vrai affichage est instantané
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

  // 2. Après le contenu : chaque vue dessinée dans son rectangle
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

// Rendu piloté par l'horloge GSAP (Lenis a déjà mis à jour le scroll dans ce tick)
function Driver() {
  const get = useThree((s) => s.get)
  useEffect(() => {
    let drawn = false
    const tick = (time) => {
      const views = getViews()
      const active = views.some((v) => v.near || (v.scene && !v.warmed))
      // Une dernière image après la sortie de la dernière vue, pour effacer le canvas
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
  const soft = isSoftwareRendering()

  return (
    <Canvas
      frameloop="never"
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh', // ordinateur uniquement : pas de barre d'adresse qui apparaît / disparaît
        pointerEvents: 'none',
        // Au-dessus des halos et formes floues décoratifs (z-index 0),
        // sous les couches de la page (bande, nom de la techno, conteneurs de texte)
        zIndex: 1,
      }}
      // Rendu logiciel : résolution réduite, sans anticrénelage (les formes pastel
      // restent belles, et le processeur dessine près de 2 fois moins de pixels)
      dpr={soft ? 0.75 : dprRange(1.5, quality)}
      gl={{ ...GL_OPTIONS, antialias: !soft }}
      onCreated={({ gl }) => {
        // En production, pas de vérification d'erreurs des shaders : elle force l'attente
        // de chaque compilation (bloquant) au lieu de laisser le pilote compiler en parallèle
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
