import { TECH_ICONS } from '../../data/techIcons'

export function TechIcon({ id, className = '' }) {
  const icon = TECH_ICONS[id]
  return (
    <svg viewBox={icon.viewBox} className={className} fill="currentColor" aria-hidden="true">
      {icon.paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  )
}
