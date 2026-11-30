/*
  CURSOR — curseur personnalisé (point + anneau qui suit avec du retard).
  - Liens / boutons : l'anneau grossit
  - data-cursor="view" : l'anneau devient une pastille avec un texte (data-cursor-label)
  - Champs de texte : le curseur natif reprend la main
  Uniquement sur les appareils avec souris.
*/
import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    const html = document.documentElement
    html.classList.add('has-cursor', 'cursor-hidden')

    const dotX = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' })
    const dotY = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' })
    const ringX = gsap.quickTo(ring.current, 'x', { duration: 0.55, ease: 'power3' })
    const ringY = gsap.quickTo(ring.current, 'y', { duration: 0.55, ease: 'power3' })

    const onMove = (e) => {
      dotX(e.clientX)
      dotY(e.clientY)
      ringX(e.clientX)
      ringY(e.clientY)
      html.classList.remove('cursor-hidden')
    }

    const onOver = (e) => {
      const target = e.target.closest('[data-cursor], a, button, input, textarea, select, label')
      let mode = ''
      if (target) {
        if (target.dataset.cursor) mode = target.dataset.cursor
        else if (target.matches('input, textarea, select')) mode = 'text'
        else mode = 'link'
      }
      ring.current.dataset.mode = mode
      dot.current.dataset.mode = mode
      label.current.textContent = target?.dataset.cursorLabel || ''
    }

    const onDown = () => ring.current.classList.add('is-down')
    const onUp = () => ring.current.classList.remove('is-down')
    const onLeave = () => html.classList.add('cursor-hidden')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    html.addEventListener('mouseleave', onLeave)

    return () => {
      html.classList.remove('has-cursor', 'cursor-hidden')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      html.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div className="cursor" aria-hidden="true">
      <div ref={ring} className="cursor-ring">
        <div className="cursor-ring-inner">
          <span ref={label} className="cursor-label" />
        </div>
      </div>
      <div ref={dot} className="cursor-dot" />
    </div>
  )
}
