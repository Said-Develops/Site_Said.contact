/*
  Adaptive render resolution.

  The quality (0.5 → 1) is held by the parent component, in React state,
  and turned into a dpr *range* passed to <Canvas>:
    dpr = [min(1, max × quality), max × quality]
  - r3f clamps the range to window.devicePixelRatio: on a 1x screen we never
    draw more pixels than the screen shows
  - the range is re-evaluated on zoom or when changing screens
  - since the value comes from props, a re-render cannot overwrite it

  useAdaptiveQuality (inside the Canvas) measures the fps over ~1 s windows:
  - below ~45 fps: lowers the quality
  - above ~58 fps: raises it back gradually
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
    // Ignore abnormal frames (tab in the background, breakpoint…)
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
      s.cooldown = 1.5 // leave time for the change to take effect before re-evaluating
    }
  })
}
