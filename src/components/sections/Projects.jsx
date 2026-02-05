/*
  PROJECTS - Section Portfolio avec animations Framer Motion
*/

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects, filterCategories } from '../../data/projects'
import FadeIn from '../ui/FadeIn'
import AnimatedBlob from '../ui/AnimatedBlob'

function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const modalRef = useRef(null)

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.categoryFilter === activeFilter)

  // Bloquer le scroll et gérer le focus quand la modal est ouverte
  useEffect(() => {
    if (selectedProject) {
      // Bloquer le scroll du body
      document.body.style.overflow = 'hidden'

      // Bloquer les interactions avec le contenu en arrière-plan
      const mainContent = document.getElementById('root')
      if (mainContent) {
        mainContent.setAttribute('aria-hidden', 'true')
        mainContent.style.pointerEvents = 'none'
      }

      // Bloquer le scroll sur le body SAUF si l'événement vient de la modal
      const preventBodyScroll = (e) => {
        // Si l'événement vient de l'intérieur de la modal, on laisse passer
        if (modalRef.current && modalRef.current.contains(e.target)) {
          return
        }
        // Sinon on bloque
        e.preventDefault()
        e.stopPropagation()
      }

      // Ajouter les listeners pour bloquer le scroll en dehors de la modal
      document.body.addEventListener('wheel', preventBodyScroll, { passive: false })
      document.body.addEventListener('touchmove', preventBodyScroll, { passive: false })

      // Focus sur la modal
      if (modalRef.current) {
        modalRef.current.focus()
      }

      // Focus trap - gérer le focus à l'intérieur de la modal
      const handleTabKey = (e) => {
        if (e.key !== 'Tab' || !modalRef.current) return

        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (e.shiftKey) {
          // Shift + Tab
          if (document.activeElement === firstElement) {
            lastElement.focus()
            e.preventDefault()
          }
        } else {
          // Tab
          if (document.activeElement === lastElement) {
            firstElement.focus()
            e.preventDefault()
          }
        }
      }

      document.addEventListener('keydown', handleTabKey)

      // Cleanup quand la modal se ferme
      return () => {
        // Retirer les event listeners
        document.body.removeEventListener('wheel', preventBodyScroll)
        document.body.removeEventListener('touchmove', preventBodyScroll)
        document.removeEventListener('keydown', handleTabKey)

        // Restaurer le scroll
        document.body.style.overflow = ''

        // Réactiver les interactions
        const mainContent = document.getElementById('root')
        if (mainContent) {
          mainContent.removeAttribute('aria-hidden')
          mainContent.style.pointerEvents = 'auto'
        }
      }
    }
  }, [selectedProject])

  return (
    <section id="projects" className="relative">
      <div className="divider" />

      {/* Blob décoratif avec mouvement fluide */}
      <AnimatedBlob
        color="cyan"
        size={384}
        position={{ bottom: 80, left: -160 }}
        delay={2}
      />

      <div className="section-container relative z-10">
        <FadeIn>
          <p className="section-title">Projets</p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 className="section-heading max-w-2xl">
            Quelques réalisations récentes.
          </h2>
        </FadeIn>

        {/* Filters avec animation */}
        <FadeIn delay={0.2}>
          <div className="flex flex-wrap gap-2 mt-12 mb-12">
            {filterCategories.map((filter) => (
              <motion.button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {filter.label}
              </motion.button>
            ))}
          </div>
        </FadeIn>

        {/* Projects Grid avec AnimatePresence pour les transitions */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                className="project-card group"
                onClick={() => setSelectedProject(project)}
                // Animation d'entrée
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.05
                }}
                // Animation au survol
                whileHover={{
                  y: -8,
                  transition: { duration: 0.2 }
                }}
                layout
              >
                <div className="overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
                <div className="p-6">
                  <span className="project-category">
                    {project.category}
                  </span>
                  <h3 className="project-title">
                    {project.title}
                  </h3>
                  <p className="project-desc">
                    {project.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal avec AnimatePresence */}
      <AnimatePresence mode="wait">
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay"
            style={{ pointerEvents: 'auto' }}
            onClick={() => setSelectedProject(null)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setSelectedProject(null)
              }
            }}
          >
            <motion.div
              ref={modalRef}
              className="modal-content w-full max-w-3xl max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {/* Header */}
              <div className="flex items-start justify-between p-8 border-b border-[var(--border-color)]">
                <div>
                  <span className="project-category">
                    {selectedProject.category} · {selectedProject.year}
                  </span>
                  <h2 id="modal-title" className="text-2xl font-semibold mt-2" style={{ color: 'var(--text-primary)' }}>
                    {selectedProject.title}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="modal-close-btn"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Content */}
              <div className="p-8 space-y-8">
                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="tech-badge"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Sections */}
                {selectedProject.content.sections.map((section, i) => (
                  <div key={i}>
                    <h3 className="modal-section-title">{section.title}</h3>
                    <p className="modal-section-text">{section.text}</p>
                  </div>
                ))}

                {/* Images */}
                {selectedProject.images && selectedProject.images.length > 0 && (
                  <div className="grid grid-cols-2 gap-4">
                    {selectedProject.images.map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        alt={`${selectedProject.title} screenshot`}
                        className="rounded-lg w-full"
                        loading="lazy"
                      />
                    ))}
                  </div>
                )}

                {/* Link */}
                {selectedProject.link && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-block"
                  >
                    Voir le projet →
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects
