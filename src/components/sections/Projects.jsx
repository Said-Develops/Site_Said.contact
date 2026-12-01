/*
  PROJECTS — index éditorial des projets, avec filtres par catégorie.
  Les filtres n'apparaissent que s'il reste au moins deux catégories utilisées.
  Au clic sur un projet : fenêtre de détail.
*/
import { useRef, useState } from 'react'
import { projects, filterCategories } from '../../data/projects'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReveal } from '../../lib/useReveal'
import { prefersReducedMotion } from '../../lib/env'
import BlurBlob from '../ui/BlurBlob'
import SectionTitle, { Muted } from '../ui/SectionTitle'
import ProjectRow from './projects/ProjectRow'
import ProjectDetails from './projects/ProjectDetails'

const usedCategories = filterCategories.filter(
  (f) => f.id !== 'all' && projects.some((p) => p.categoryFilter === f.id)
)
const FILTERS = usedCategories.length > 1 ? [filterCategories[0], ...usedCategories] : []

export default function Projects() {
  const root = useRef(null)
  const list = useRef(null)
  const firstRender = useRef(true)
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  useReveal(root)

  const visible = filter === 'all' ? projects : projects.filter((p) => p.categoryFilter === filter)

  // Les rangées réapparaissent en cascade à chaque changement de filtre (pas au premier rendu)
  useGSAP(
    () => {
      if (firstRender.current) {
        firstRender.current = false
        return
      }
      if (prefersReducedMotion()) return
      gsap.fromTo(
        list.current.children,
        { y: 24, autoAlpha: 0, scale: 0.97 },
        { y: 0, autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.07, ease: 'power3.out' }
      )
    },
    { scope: list, dependencies: [filter], revertOnUpdate: false }
  )

  return (
    <section id="projects" ref={root} className="section">
      <BlurBlob color="cyan" size={380} style={{ bottom: 80, left: -160 }} />

      <div className="section-container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <SectionTitle className="max-w-3xl">
            <Muted>Quelques</Muted> réalisations récentes.
          </SectionTitle>

          {FILTERS.length > 0 && (
            <div data-reveal="fade" className="flex flex-wrap gap-2 lg:mb-3" role="group" aria-label="Filtrer les projets">
              {FILTERS.map((f) => (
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

        <div ref={list} data-reveal="stagger" className="mt-16 md:mt-20 border-t border-line">
          {visible.map((project) => (
            <ProjectRow key={project.id} project={project} onOpen={setSelected} />
          ))}
        </div>
      </div>

      <ProjectDetails project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
