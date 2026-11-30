/*
  MAGNETIC — l'élément est "attiré" par la souris quand on passe dessus.
*/
import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { isTouch, prefersReducedMotion } from '../../lib/env'

export default function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || isTouch() || prefersReducedMotion()) return

    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'expo.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'expo.out' })

    // Displacement capped at 6px: two neighboring buttons can never overlap
    const MAX = 6
    const cap = (v) => Math.max(-MAX, Math.min(MAX, v))
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      xTo(cap((e.clientX - (r.left + r.width / 2)) * strength))
      yTo(cap((e.clientY - (r.top + r.height / 2)) * strength))
    }
    const onLeave = () => {
      xTo(0)
      yTo(0)
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [strength])

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {children}
    </span>
  )
}
