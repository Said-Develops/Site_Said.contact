/*
  PROJECTMODAL — panneau de détail qui monte depuis le bas.
  Fermeture : bouton, touche Échap ou clic sur le fond. Le focus reste piégé dedans.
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
    gsap.to(panel.current, { yPercent: 100, duration: fast ? 0 : 0.7, ease: 'expo.in' })
    gsap.to(overlay.current, {
      opacity: 0,
      duration: fast ? 0 : 0.7,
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
    // Tout le reste de la page devient inerte (ni focus, ni lecteur d'écran)
    const root = document.getElementById('root')
    if (root) root.inert = true

    const fast = prefersReducedMotion()
    const ctx = gsap.context(() => {
      // opacity (et non autoAlpha) : le panneau reste focusable dès l'ouverture
      gsap.fromTo(overlay.current, { opacity: 0 }, { opacity: 1, duration: fast ? 0 : 0.5 })
      gsap.fromTo(panel.current, { yPercent: 100 }, { yPercent: 0, duration: fast ? 0 : 1.1, ease: 'expo.out' })
      if (!fast) {
        gsap.from('[data-m]', { y: 50, autoAlpha: 0, duration: 1, stagger: 0.06, delay: 0.35, ease: 'power3.out' })
      }
    }, panel)
    panel.current.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key !== 'Tab') return
      const focusables = panel.current.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        last.focus()
        e.preventDefault()
      } else if (!e.shiftKey && document.activeElement === last) {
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
    <div ref={overlay} className="fixed inset-0 z-[70] bg-ink/70 backdrop-blur-sm" onClick={close}>
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-x-0 bottom-0 h-[92svh] overflow-y-auto overscroll-contain bg-ink-2 rounded-t-[1.75rem] border-t border-bone/10 outline-none"
      >
        <div className="gutter py-8 md:py-12">
          <div className="flex items-start justify-between gap-6">
            <p data-m className="mono-label text-mute">
              {project.category} · {project.year}
            </p>
            <button type="button" onClick={close} className="btn btn-sm" aria-label="Fermer la fenêtre du projet">
              <span>Fermer ✕</span>
            </button>
          </div>

          <h2 id="modal-title" data-m className="font-display font-bold tracking-[-0.04em] leading-[0.95] text-[clamp(2.4rem,7vw,7rem)] mt-8 max-w-[18ch]">
            {project.title}
          </h2>

          <div data-m className="flex flex-wrap gap-2 mt-8">
            {project.technologies.map((tech) => (
              <span key={tech} className="mono-label px-3 py-1.5 rounded-full border border-bone/20">
                {tech}
              </span>
            ))}
          </div>

          {project.images?.[0] && (
            <div data-m className="mt-12 overflow-hidden rounded-lg">
              <img src={project.images[0]} alt={`Aperçu du projet ${project.title}`} className="w-full max-h-[70vh] object-cover" />
            </div>
          )}

          <div className="mt-16 md:mt-24 border-t border-bone/15">
            {project.content.sections.map((section) => (
              <div key={section.title} data-m className="grid md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 border-b border-bone/15">
                <h3 className="md:col-span-4 font-display font-semibold text-xl md:text-2xl tracking-tight">{section.title}</h3>
                <p className="md:col-span-7 md:col-start-6 text-bone/70 text-lg leading-relaxed">{section.text}</p>
              </div>
            ))}
          </div>

          {project.images?.length > 1 && (
            <div className="grid md:grid-cols-2 gap-4 mt-12">
              {project.images.slice(1).map((img, i) => (
                <img key={i} src={img} alt={`Capture ${i + 2} du projet ${project.title}`} className="rounded-lg w-full" loading="lazy" />
              ))}
            </div>
          )}

          {project.link && (
            <div className="mt-12">
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                <span className="flex items-center gap-2">
                  Voir le projet en ligne <ArrowIcon />
                </span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  )
}
