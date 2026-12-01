/*
  MODAL — fenêtre de dialogue réutilisable.

  Structure pensée pour le mobile :
  - la couche plein écran (.modal-scroller) est elle-même la zone qui défile :
    le doigt fait défiler la fenêtre, jamais la page derrière
  - sur mobile la fenêtre est un panneau qui monte du bas, sur grand écran elle est centrée
  - l'en-tête (titre + bouton fermer) reste collé en haut pendant le défilement

  Accessibilité : focus piégé dans la fenêtre, Échap ou clic sur le fond pour fermer,
  le reste de la page devient inerte, le focus revient sur le déclencheur à la fermeture.
*/
import { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { gsap } from '../../lib/gsap'
import { lockScroll } from '../../lib/scroll'
import { prefersReducedMotion } from '../../lib/env'
import { CloseIcon } from './icons'

const FOCUSABLE = 'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'
const isSheet = () => window.matchMedia('(max-width: 767px)').matches

function setPageInert(inert) {
  const root = document.getElementById('root')
  if (root) root.inert = inert
}

export default function Modal({ open, onClose, title, kicker, children }) {
  const overlay = useRef(null)
  const panel = useRef(null)
  const lastFocus = useRef(null)
  const closing = useRef(false)
  // onClose gardé dans une ref : la fenêtre ne se ré-initialise pas si le parent re-rend
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  })

  // Fermeture animée, puis rendu de la main à la page
  const close = useCallback(() => {
    if (closing.current) return
    closing.current = true
    const duration = prefersReducedMotion() ? 0 : 0.35
    const out = isSheet() ? { yPercent: 100 } : { y: 30, scale: 0.97, opacity: 0 }
    gsap.to(panel.current, { ...out, duration, ease: 'power2.in' })
    gsap.to(overlay.current, {
      opacity: 0,
      duration,
      onComplete: () => {
        setPageInert(false)
        lockScroll(false)
        onCloseRef.current()
        lastFocus.current?.focus?.()
      },
    })
  }, [])

  useEffect(() => {
    if (!open) return
    closing.current = false
    lastFocus.current = document.activeElement
    lockScroll(true)
    setPageInert(true)

    const duration = prefersReducedMotion() ? 0 : 1
    const from = isSheet() ? { yPercent: 100 } : { y: 40, scale: 0.97, opacity: 0 }
    const ctx = gsap.context(() => {
      // opacity (et non autoAlpha) : la fenêtre reste focusable dès l'ouverture
      gsap.fromTo(overlay.current, { opacity: 0 }, { opacity: 1, duration: duration * 0.35 })
      gsap.from(panel.current, { ...from, duration: duration * 0.7, ease: 'power3.out' })
    })
    panel.current.focus({ preventScroll: true })

    const onKey = (e) => {
      if (e.key === 'Escape') return close()
      if (e.key !== 'Tab') return
      // Le focus boucle dans la fenêtre
      const focusables = [...panel.current.querySelectorAll(FOCUSABLE)]
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const outside = !focusables.includes(document.activeElement)
      if (e.shiftKey && (document.activeElement === first || outside)) {
        last.focus()
        e.preventDefault()
      } else if (!e.shiftKey && (document.activeElement === last || outside)) {
        first.focus()
        e.preventDefault()
      }
    }
    document.addEventListener('keydown', onKey)

    return () => {
      document.removeEventListener('keydown', onKey)
      setPageInert(false)
      ctx.revert()
    }
  }, [open, close])

  if (!open) return null

  // Un clic sur le fond (hors de la fenêtre) ferme
  const onBackdrop = (e) => {
    if (e.target === e.currentTarget) close()
  }

  return createPortal(
    <div ref={overlay} className="modal-overlay">
      <div className="modal-scroller" data-lenis-prevent onClick={onBackdrop}>
        <div ref={panel} role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex={-1} className="modal-panel">
          <header className="modal-header">
            <div>
              {kicker && <p className="project-category">{kicker}</p>}
              <h2 id="modal-title" className="text-2xl md:text-3xl font-semibold mt-1">
                {title}
              </h2>
            </div>
            <button type="button" onClick={close} className="modal-close" aria-label="Fermer">
              <CloseIcon className="w-5 h-5" />
            </button>
          </header>
          <div className="modal-body">{children}</div>
        </div>
      </div>
    </div>,
    document.body
  )
}
