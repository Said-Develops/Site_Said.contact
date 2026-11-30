/*
  PROJECTS — liste éditoriale de projets.
  Au survol (souris + WebGL), l'image du projet suit le curseur et se déforme
  selon la vitesse (rendue dans la scène 3D). Sinon : vignette dans la ligne.
  Au clic : fenêtre de détail.
*/
import { useRef, useState } from 'react'
import { projects } from '../../data/projects'
import { setProjectHover } from '../../lib/store'
import { useReveal } from '../../lib/useReveal'
import { SectionLabel, ArrowIcon } from '../ui/Bits'
import ProjectModal from '../ProjectModal'

export default function Projects({ hoverImages }) {
  const root = useRef(null)
  const [selected, setSelected] = useState(null)
  useReveal(root)

  const setHover = (index) => {
    setProjectHover(hoverImages ? index : -1)
  }

  const open = (project) => {
    setHover(-1)
    setSelected(project)
  }

  return (
    <section id="projects" ref={root} className="section">
      <div className="gutter">
        <SectionLabel index="04">Projets</SectionLabel>

        <h2 data-reveal="lines" className="heading max-w-[14ch] mb-16 md:mb-24">
          Quelques réalisations récentes.
        </h2>

        <ul className="project-list border-t border-bone/15" onPointerLeave={() => setHover(-1)}>
          {projects.map((project, i) => (
            <li key={project.id} data-reveal="fade" className="border-b border-bone/15">
              <button
                type="button"
                className="project-row"
                data-cursor="view"
                data-cursor-label="Voir"
                onPointerEnter={() => setHover(i)}
                onClick={() => open(project)}
                aria-haspopup="dialog"
              >
                {!hoverImages && (
                  <span className="block w-full aspect-[16/10] overflow-hidden mb-5 rounded-sm">
                    <img src={project.image} alt="" className="w-full h-full object-cover" loading="lazy" />
                  </span>
                )}
                <span className="mono-label text-mute w-12 shrink-0">0{i + 1}</span>
                <span className="project-title">{project.title}</span>
                <span className="hidden lg:block mono-label text-mute w-56 shrink-0">{project.category}</span>
                <span className="hidden md:block mono-label text-mute w-12 shrink-0 text-right">{project.year}</span>
                <span className="project-arrow" aria-hidden="true">
                  <ArrowIcon className="w-5 h-5" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
