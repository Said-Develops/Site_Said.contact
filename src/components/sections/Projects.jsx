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
import { Blob, ArrowIcon } from '../ui/Bits'
import ProjectModal from '../ProjectModal'

export default function Projects() {
  const root = useRef(null)
  const grid = useRef(null)
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const firstRender = useRef(true)
  useReveal(root)

  const visible = filter === 'all' ? projects : projects.filter((p) => p.categoryFilter === filter)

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
        <p data-reveal="fade" className="section-title">Projets</p>
        <h2 data-reveal="lines" className="section-heading max-w-2xl">
          Quelques réalisations récentes.
        </h2>

        <div data-reveal="fade" className="flex flex-wrap gap-2 mt-12 mb-12" role="group" aria-label="Filtrer les projets">
          {filterCategories.map((f) => (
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

        <div ref={grid} data-reveal="stagger" className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((project) => (
            <button
              key={project.id}
              type="button"
              className="project-card"
              onClick={() => setSelected(project)}
              aria-haspopup="dialog"
            >
              <span className="block overflow-hidden">
                <img src={project.image} alt="" className="project-image" loading="lazy" />
              </span>
              <span className="block p-6">
                <span className="project-category">{project.category}</span>
                <span className="project-title block text-lg">{project.title}</span>
                <span className="project-desc">{project.description}</span>
                <span className="project-more">
                  Voir le projet <ArrowIcon />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
