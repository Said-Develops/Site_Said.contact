/*
  TIMELINE — une colonne de la frise (expériences ou formations).
  Le trait bleu se dessine au fil du scroll (animé dans Parcours.jsx via [data-progress]).
*/
export default function Timeline({ title, items }) {
  return (
    <div>
      <h3 className="section-subtitle">{title}</h3>
      <div className="relative">
        <span className="absolute left-0 top-0 bottom-0 w-px bg-line" aria-hidden="true" />
        <span data-progress className="absolute left-0 top-0 bottom-0 w-px bg-accent origin-top" aria-hidden="true" />
        <ol className="space-y-12">
          {items.map((item) => (
            <li key={item.title} data-reveal="fade" className="timeline-item">
              <span className="timeline-period">{item.period}</span>
              <h4 className="timeline-title">{item.title}</h4>
              <p className="timeline-subtitle">{item.org}</p>
              <p className="timeline-desc">{item.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
