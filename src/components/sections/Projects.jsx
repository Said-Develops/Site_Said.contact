/*
  PROJECTS - Section Portfolio avec animations Framer Motion
*/

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects, filterCategories } from '../../data/projects'
import FadeIn from '../ui/FadeIn'
import AnimatedBlob from '../ui/AnimatedBlob'

function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.categoryFilter === activeFilter)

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
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay"
            onClick={() => setSelectedProject(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="modal-content w-full max-w-3xl max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {/* Header */}
              <div className="flex items-start justify-between p-8 border-b border-[var(--border-color)]">
                <div>
                  <span className="project-category">
                    {selectedProject.category} · {selectedProject.year}
                  </span>
                  <h2 className="text-2xl font-semibold mt-2" style={{ color: 'var(--text-primary)' }}>
                    {selectedProject.title}
                  </h2>
                </div>
                <motion.button
                  onClick={() => setSelectedProject(null)}
                  className="modal-close-btn"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
              </div>

              {/* Content */}
              <div className="p-8 space-y-8">
                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, i) => (
                    <motion.span
                      key={i}
                      className="tech-badge"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Sections */}
                {selectedProject.content.sections.map((section, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                  >
                    <h3 className="modal-section-title">{section.title}</h3>
                    <p className="modal-section-text">{section.text}</p>
                  </motion.div>
                ))}

                {/* Images */}
                {selectedProject.images && selectedProject.images.length > 0 && (
                  <div className="grid grid-cols-2 gap-4">
                    {selectedProject.images.map((img, i) => (
                      <motion.img
                        key={i}
                        src={img}
                        alt={`${selectedProject.title} screenshot`}
                        className="rounded-lg w-full"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 + i * 0.1 }}
                      />
                    ))}
                  </div>
                )}

                {/* Link */}
                {selectedProject.link && (
                  <motion.a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-block"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Voir le projet →
                  </motion.a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects
