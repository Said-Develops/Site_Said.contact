/*
  PROJECTMODAL — fenêtre de détail d'un projet.
  Fermeture : bouton, touche Échap ou clic sur le fond. Le focus reste piégé dedans
  et le reste de la page devient inerte.
*/
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { gsap } from '../lib/gsap'
import { lockScroll } from '../lib/scroll'
import { prefersReducedMotion } from '../lib/env'
import { ArrowIcon } from './ui/Bits'

export default function ProjectModal({ project, onClose }) {
  const overlay = useRef(null)
  const panel = useRef(null)
  const lastFocus = useRef(null)
  const closing = useRef(false)

  const close = () => {
    if (closing.current) return
    closing.current = true
    const fast = prefersReducedMotion()
    gsap.to(panel.current, { y: 30, scale: 0.97, opacity: 0, duration: fast ? 0 : 0.3, ease: 'power2.in' })
    gsap.to(overlay.current, {
      opacity: 0,
      duration: fast ? 0 : 0.35,
      onComplete: () => {
        const root = document.getElementById('root')
        if (root) root.inert = false
        lockScroll(false)
        onClose()
        lastFocus.current?.focus?.()
      },
    })
  }

  useEffect(() => {
    if (!project) return
    closing.current = false
    lastFocus.current = document.activeElement
    lockScroll(true)
    const root = document.getElementById('root')
    if (root) root.inert = true

    const fast = prefersReducedMotion()
    const ctx = gsap.context(() => {
      // opacity (et non autoAlpha) : le panneau reste focusable dès l'ouverture
      gsap.fromTo(overlay.current, { opacity: 0 }, { opacity: 1, duration: fast ? 0 : 0.3 })
      gsap.fromTo(
        panel.current,
        { y: 40, scale: 0.97, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: fast ? 0 : 0.6, ease: 'power3.out' }
      )
    }, panel)
    panel.current.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key !== 'Tab') return
      const focusables = panel.current.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement
      const outside = ![...focusables].includes(active)
      if (e.shiftKey && (active === first || outside)) {
        last.focus()
        e.preventDefault()
      } else if (!e.shiftKey && (active === last || outside)) {
        first.focus()
        e.preventDefault()
      }
    }
    document.addEventListener('keydown', onKey)

    return () => {
      document.removeEventListener('keydown', onKey)
      if (root) root.inert = false
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project])

  if (!project) return null

  return createPortal(
    <div
      ref={overlay}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-ink/60 backdrop-blur-sm"
      onClick={close}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[85vh] overflow-y-auto overscroll-contain bg-white rounded-3xl border border-line shadow-2xl outline-none"
      >
        <div className="flex items-start justify-between gap-6 p-8 border-b border-line">
          <div>
            <span className="project-category">
              {project.category} · {project.year}
            </span>
            <h2 id="modal-title" className="text-2xl md:text-3xl font-semibold mt-2">
              {project.title}
            </h2>
          </div>
          <button type="button" onClick={close} className="modal-close-btn" aria-label="Fermer">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-8 space-y-8">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-badge">{tech}</span>
            ))}
          </div>

          {project.content.sections.map((section) => (
            <div key={section.title}>
              <h3 className="font-medium mb-2">{section.title}</h3>
              <p className="text-sm leading-relaxed text-ink-2">{section.text}</p>
            </div>
          ))}

          {project.images?.length > 0 && (
            <div className="grid grid-cols-2 gap-4">
              {project.images.map((img, i) => (
                <img key={i} src={img} alt={`Capture ${i + 1} du projet ${project.title}`} className="rounded-xl w-full" loading="lazy" decoding="async" />
              ))}
            </div>
          )}

          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Voir le projet en ligne <ArrowIcon />
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body
  )
}
