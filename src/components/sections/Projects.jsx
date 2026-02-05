/*
  PROJECTS - Section Portfolio minimaliste
*/

import { useState } from 'react'
import { projects, filterCategories } from '../../data/projects'

function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.categoryFilter === activeFilter)

  return (
    <section id="projects" className="relative">
      <div className="divider" />

      {/* Blob décoratif */}
      <div className="gradient-blob blob-cyan w-96 h-96 bottom-20 -left-40" />

      <div className="section-container relative z-10">
        <p className="section-title animate-fade-in-up">Projets</p>
        <h2 className="section-heading max-w-2xl animate-fade-in-up delay-100">
          Quelques réalisations récentes.
        </h2>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mt-12 mb-12 animate-fade-in-up delay-200">
          {filterCategories.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="project-card group animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => setSelectedProject(project)}
            >
              <img
                src={project.image}
                alt={project.title}
              />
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
            </article>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay animate-fade-in-slow"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="modal-content w-full max-w-3xl max-h-[85vh] overflow-y-auto animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between p-8 border-b border-[var(--border-color)]">
              <div>
                <span className="project-category">
                  {selectedProject.category} · {selectedProject.year}
                </span>
                <h2 className="text-2xl font-semibold mt-2" style={{ color: 'var(--text-primary)' }}>{selectedProject.title}</h2>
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
                  <span key={i} className="tech-badge">{tech}</span>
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
          </div>
        </div>
      )}
    </section>
  )
}

export default Projects
