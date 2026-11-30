/*
  PROJECTS — grille de cartes avec filtres.
  Changement de filtre : les cartes réapparaissent en cascade.
  Au clic : fenêtre de détail.
*/
import { useRef, useState } from 'react'
import { projects, filterCategories } from '../../data/projects'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReveal } from '../../lib/useReveal'
import { prefersReducedMotion } from '../../lib/env'
import { Blob } from '../ui/Bits'
import ProjectModal from '../ProjectModal'

export default function Projects() {
  const root = useRef(null)
  const grid = useRef(null)
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const firstRender = useRef(true)
  useReveal(root)

  const visible = filter === 'all' ? projects : projects.filter((p) => p.categoryFilter === filter)
  // Only show the filters that match at least one project;
  // if a single category remains, the filter bar is useless and is hidden
  const usedFilters = filterCategories.filter((f) => f.id !== 'all' && projects.some((p) => p.categoryFilter === f.id))
  const showFilters = usedFilters.length > 1
  const filters = filterCategories.filter((f) => f.id === 'all' || usedFilters.includes(f))

  // Animation des cartes à chaque changement de filtre (pas au premier rendu)
  useGSAP(
    () => {
      if (firstRender.current) {
        firstRender.current = false
        return
      }
      if (prefersReducedMotion()) return
      gsap.fromTo(
        grid.current.children,
        { y: 24, autoAlpha: 0, scale: 0.97 },
        { y: 0, autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.07, ease: 'power3.out' }
      )
    },
    { scope: grid, dependencies: [filter], revertOnUpdate: false }
  )

  return (
    <section id="projects" ref={root} className="section">
      <Blob color="cyan" size={380} style={{ bottom: 80, left: -160 }} />

      <div className="section-container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <h2 data-reveal="lines" className="display max-w-3xl">
            <span className="text-ink/55">Quelques</span> réalisations récentes.
          </h2>

          {showFilters && (
            <div data-reveal="fade" className="flex flex-wrap gap-2 lg:mb-3" role="group" aria-label="Filtrer les projets">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`filter-btn ${filter === f.id ? 'active' : ''}`}
                  aria-pressed={filter === f.id}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Index éditorial : une rangée par projet, l'image en grand à droite */}
        <div ref={grid} data-reveal="stagger" className="mt-16 md:mt-20 border-t border-line">
          {visible.map((project) => (
            <button
              key={project.id}
              type="button"
              className="project-row"
              onClick={() => setSelected(project)}
              aria-haspopup="dialog"
            >
              <span className="project-row-text">
                <span className="project-category">{project.category}</span>
                <span className="project-row-title">{project.title}</span>
                <span className="project-desc">{project.description}</span>
              </span>
              <span className="project-row-media">
                <img src={project.image} alt="" loading="lazy" decoding="async" width="720" height="450" />
              </span>
            </button>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
