/*
  Résolution de rendu adaptative.

  La qualité (0,5 → 1) est gardée par le composant parent, dans un état React,
  et transformée en *plage* de dpr passée au <Canvas> :
    dpr = [min(1, max × qualité), max × qualité]
  - r3f borne la plage à window.devicePixelRatio : sur un écran 1x, on ne dessine
    jamais plus de pixels que l'écran n'en affiche
  - la plage est réévaluée au zoom ou au changement d'écran
  - la valeur venant des props, un nouveau rendu ne peut pas l'écraser

  useAdaptiveQuality (dans le Canvas) mesure les fps sur des fenêtres d'environ 1 s :
  - sous ~45 fps : baisse la qualité
  - au-dessus de ~58 fps : la remonte progressivement
*/
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export const MIN_QUALITY = 0.5

export function dprRange(maxDpr, quality) {
  const top = maxDpr * quality
  return [Math.min(1, top), top]
}

export function useAdaptiveQuality(quality, onQuality) {
  const state = useRef({ frames: 0, time: 0, cooldown: 0 })

  useFrame((_, delta) => {
    const s = state.current
    // Ignore les images anormales (onglet en arrière-plan, point d'arrêt…)
    if (delta > 0.25) return
    s.frames++
    s.time += delta
    if (s.cooldown > 0) s.cooldown -= delta
    if (s.time < 1) return

    const fps = s.frames / s.time
    s.frames = 0
    s.time = 0
    if (s.cooldown > 0) return

    let next = quality
    if (fps < 45) next = Math.max(MIN_QUALITY, quality - 0.15)
    else if (fps > 58) next = Math.min(1, quality + 0.05)
    if (Math.abs(next - quality) > 0.001) {
      onQuality(next)
      s.cooldown = 1.5 // laisse le changement agir avant de réévaluer
    }
  })
}
