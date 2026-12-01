/*
  PROJECTROW — une rangée de l'index des projets (texte à gauche, image à droite).
*/
export default function ProjectRow({ project, onOpen }) {
  return (
    <button type="button" className="project-row" onClick={() => onOpen(project)} aria-haspopup="dialog">
      <span className="project-row-text">
        <span className="project-category">{project.category}</span>
        <span className="project-row-title">{project.title}</span>
        <span className="project-desc">{project.description}</span>
      </span>
      <span className="project-row-media">
        <img src={project.image} alt="" loading="lazy" decoding="async" width="720" height="450" />
      </span>
    </button>
  )
}
