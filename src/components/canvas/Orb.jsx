/*
  ORB — reusable pastel 3D shape (home page and sections).

  mode="hero" : the home page shape (full frame, placed on the right)
  mode="fill" : a shape centered in a frame of size `size`
  shift : shifts the palette (-0.3 more pink, +0.3 more blue)
  seed  : offsets the animation so two shapes don't move the same way
  minWidth : not mounted below this screen width (no 3D context created)
*/
import { useMemo, useState, useSyncExternalStore } from 'react'
import { prefersReducedMotion } from '../../lib/env'
import { BLOB_CAMERA } from '../../lib/views'
import View3D from './View3D'

// Follows a media query (re-renders if the result changes)
function useMinWidth(min) {
  const query = `(min-width: ${min}px)`
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', cb)
      return () => mq.removeEventListener('change', cb)
    },
    () => window.matchMedia(query).matches
  )
}

export default function Orb({ mode = 'fill', size = 400, shift = 0, seed = 0, style, className = '', minWidth = 0 }) {
  const [reduced] = useState(prefersReducedMotion)
  const wide = useMinWidth(minWidth)
  const props = useMemo(() => ({ mode, shift, seed, reduced }), [mode, shift, seed, reduced])
  if (!wide) return null

  const hero = mode === 'hero'
  const view = (
    <View3D
      kind="blob"
      camera={BLOB_CAMERA}
      props={props}
      primary={hero}
      maxDpr={hero ? 1.5 : 1.25}
      className={hero ? 'hero-scene' : 'orb-scene'}
      fallback={<div className={hero ? 'hero-fallback' : 'orb-fallback'} aria-hidden="true" />}
    />
  )
  if (hero) return view

  return (
    <div
      aria-hidden="true"
      data-parallax="14"
      className={`orb ${className}`}
      style={{ width: size, height: size, ...style }}
    >
      {view}
    </div>
  )
}
