/*
  FOOTER — pied de page compact.
*/
import { LINKEDIN_URL, GITHUB_URL, LinkedInIcon, GitHubIcon } from '../ui/Bits'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-white">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-ink-2">© {new Date().getFullYear()} Said Kraimbah</p>
        <div className="flex items-center gap-1">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
            <GitHubIcon />
          </a>
        </div>
      </div>
    </footer>
  )
}
