/*
  SOCIALLINKS — liens LinkedIn / GitHub (en-tête, menu mobile, pied de page).
*/
import { SOCIAL_LINKS } from '../../data/site'
import { LinkedInIcon, GitHubIcon } from './icons'

const ICONS = { linkedin: LinkedInIcon, github: GitHubIcon }

export default function SocialLinks({ className = 'flex items-center gap-1', iconClassName, tabIndex }) {
  return (
    <div className={className}>
      {SOCIAL_LINKS.map(({ id, label, href }) => {
        const Icon = ICONS[id]
        return (
          <a key={id} href={href} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label={label} tabIndex={tabIndex}>
            <Icon className={iconClassName} />
          </a>
        )
      })}
    </div>
  )
}
