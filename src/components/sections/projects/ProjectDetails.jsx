/*
  PROJECTDETAILS — contenu de la fenêtre d'un projet : technos, sections de texte,
  captures et lien vers le projet en ligne.
*/
import Modal from '../../ui/Modal'
import { ArrowIcon } from '../../ui/icons'

export default function ProjectDetails({ project, onClose }) {
  return (
    <Modal
      open={!!project}
      onClose={onClose}
      title={project?.title}
      kicker={project && `${project.category} · ${project.year}`}
    >
      {project && (
        <div className="space-y-8">
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li key={tech} className="tech-badge">
                {tech}
              </li>
            ))}
          </ul>

          {project.content.sections.map((section) => (
            <section key={section.title}>
              <h3 className="font-medium mb-2">{section.title}</h3>
              <p className="text-sm leading-relaxed text-ink-2">{section.text}</p>
            </section>
          ))}

          {project.images?.length > 0 && (
            <div className="grid sm:grid-cols-2 gap-4">
              {project.images.map((img, i) => (
                <img
                  key={img}
                  src={img}
                  alt={`Capture ${i + 1} du projet ${project.title}`}
                  className="rounded-xl w-full"
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          )}

          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Voir le projet en ligne <ArrowIcon />
            </a>
          )}
        </div>
      )}
    </Modal>
  )
}
