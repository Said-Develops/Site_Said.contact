/*
  FOOTER — signature géante en dégradé qui monte au scroll, puis la ligne de pied de page.
*/
import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { scrollToTarget } from '../../lib/scroll'
import { LINKEDIN_URL, GITHUB_URL, LinkedInIcon, GitHubIcon, ArrowUpIcon } from '../ui/Bits'

const NAV = [
  { href: '#about', label: 'À propos' },
  { href: '#skills', label: 'Compétences' },
  { href: '#parcours', label: 'Parcours' },
  { href: '#projects', label: 'Projets' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-wordmark]', {
          yPercent: 45,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
        })
      })
    },
    { scope: root }
  )

  return (
    <footer ref={root} className="relative z-10 border-t border-line bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 pt-16">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          <div>
            <p className="font-semibold text-lg">Said Kraimbah</p>
            <p className="text-ink-2 mt-1">Développeur .NET &amp; React · Luxembourg</p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Plan du site">
            {NAV.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
              <GitHubIcon />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-12 pt-5 border-t border-line">
          <p className="text-sm text-ink-2">© {new Date().getFullYear()} Said Kraimbah</p>
          <button type="button" onClick={() => scrollToTarget(0)} className="inline-flex items-center gap-1.5 text-sm text-ink-2 hover:text-ink transition-colors">
            Retour en haut <ArrowUpIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Signature rognée par le bas de la page */}
      <p data-wordmark aria-hidden="true" className="footer-wordmark text-center mt-10 px-4">
        Said Kraimbah
      </p>
    </footer>
  )
}
