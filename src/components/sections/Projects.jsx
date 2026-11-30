/*
  PROJECTS — vitrine éditoriale : chaque projet occupe une rangée,
  l'image est présentée dans une fenêtre de navigateur qui s'incline
  sous la souris (l'image glisse légèrement à l'intérieur au scroll).
  Les rangées alternent image à gauche / à droite. Au clic : fenêtre de détail.
*/
import { useRef, useState } from 'react'
import { projects } from '../../data/projects'
import { gsap } from '../../lib/gsap'
import { isTouch, prefersReducedMotion } from '../../lib/env'
import { useReveal } from '../../lib/useReveal'
import { Blob, SectionHeader, ArrowIcon } from '../ui/Bits'
import ProjectModal from '../ProjectModal'

function BrowserFrame({ project, onOpen }) {
  const frame = useRef(null)

  const onMove = (e) => {
    if (isTouch() || prefersReducedMotion()) return
    const r = frame.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    gsap.to(frame.current, { rotateY: px * 10, rotateX: -py * 10, duration: 0.6, ease: 'power3.out' })
  }
  const onLeave = () => gsap.to(frame.current, { rotateX: 0, rotateY: 0, duration: 1, ease: 'power3.out' })

  const host = project.link ? new URL(project.link).host : `said.contact/${project.id}`

  return (
    <button
      type="button"
      onClick={onOpen}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="block w-full [perspective:1200px] text-left group"
      aria-label={`Voir le détail du projet ${project.title}`}
    >
      <div ref={frame} className="browser will-change-transform">
        <div className="browser-bar">
          <i /><i /><i />
          <span className="ml-3 flex-1 max-w-[60%] truncate text-[11px] text-mute bg-white rounded-md px-3 py-1 border border-line">
            {host}
          </span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-paper-2">
          <img
            data-parallax="6"
            src={project.cover || project.image}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-[115%] -top-[7.5%] object-cover transition-[scale] duration-700 ease-out group-hover:scale-[1.04]"
          />
          <span className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="rounded-full bg-white/90 backdrop-blur px-5 py-2.5 text-sm font-medium shadow-lg translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              Voir le détail
            </span>
          </span>
        </div>
      </div>
    </button>
  )
}

export default function Projects() {
  const root = useRef(null)
  const [selected, setSelected] = useState(null)
  useReveal(root)

  return (
    <section id="projects" ref={root} className="section">
      <Blob color="cyan" size={380} style={{ top: 300, left: -180 }} />
      <Blob color="purple" size={300} style={{ bottom: 200, right: -120 }} />

      <div className="section-container">
        <SectionHeader index="04" label="Projets" className="max-w-3xl">
          Quelques <span className="text-gradient">réalisations</span> récentes.
        </SectionHeader>

        <div className="mt-16 md:mt-24 space-y-24 md:space-y-36">
          {projects.map((project, i) => {
            const reverse = i % 2 === 1
            return (
              <article key={project.id} className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div data-reveal="fade" className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
                  <BrowserFrame project={project} onOpen={() => setSelected(project)} />
                </div>

                <div className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
                  <div data-reveal="stagger">
                    <div className="flex items-baseline gap-4 mb-4">
                      <span className="text-5xl md:text-6xl font-semibold text-gradient leading-none">0{i + 1}</span>
                      <span className="project-category">
                        {project.category} · {project.year}
                      </span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight">{project.title}</h3>
                    <p className="text-ink-2 mt-4 text-lg">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-6">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="tech-badge">{tech}</span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3 mt-8">
                      <button type="button" className="btn-primary" onClick={() => setSelected(project)} aria-haspopup="dialog">
                        Voir le détail
                      </button>
                      {project.link && (
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                          Site en ligne <ArrowIcon />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
