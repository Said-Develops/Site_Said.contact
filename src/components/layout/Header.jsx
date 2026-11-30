/*
  HEADER — barre de navigation en verre dépoli, fixe en haut.
  Une ombre légère apparaît dès qu'on a commencé à scroller.
  Sur mobile : menu déroulant animé.
*/
import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { scrollToTarget } from '../../lib/scroll'
import { LINKEDIN_URL, GITHUB_URL, LinkedInIcon, GitHubIcon } from '../ui/Bits'

const NAV = [
  { href: '#about', label: 'À propos' },
  { href: '#skills', label: 'Compétences' },
  { href: '#parcours', label: 'Parcours' },
  { href: '#projects', label: 'Projets' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const bar = useRef(null)
  const menu = useRef(null)
  const progress = useRef(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useGSAP(() => {
    // Ombre sous la barre dès qu'on a commencé à scroller
    ScrollTrigger.create({
      start: 20,
      end: 'max',
      onToggle: (self) => bar.current.classList.toggle('is-scrolled', self.isActive),
    })

    // Barre de progression de lecture
    gsap.fromTo(
      progress.current,
      { scaleX: 0 },
      { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } }
    )

    // Lien du menu correspondant à la section visible
    NAV.forEach(({ href }) => {
      const section = document.querySelector(href)
      if (!section) return
      ScrollTrigger.create({
        trigger: section,
        start: 'top 50%',
        end: 'bottom 50%',
        onToggle: (self) => self.isActive && setActive(href),
        onLeaveBack: () => href === NAV[0].href && setActive(''),
      })
    })
  })

  useEffect(() => {
    const el = menu.current
    const items = el.querySelectorAll('[data-menu-item]')
    if (open) {
      gsap.to(el, { height: 'auto', duration: 0.5, ease: 'power3.out' })
      gsap.fromTo(items, { y: -8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.04, delay: 0.1 })
    } else {
      gsap.to(el, { height: 0, duration: 0.4, ease: 'power3.inOut' })
    }
  }, [open])

  const goTo = (e, href) => {
    e.preventDefault()
    setOpen(false)
    scrollToTarget(href)
  }

  return (
    <header ref={bar} className="glass-nav fixed top-0 inset-x-0 z-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <a href="#top" className="font-semibold tracking-wide hover:opacity-70 transition-opacity">
            Said Kraimbah
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Navigation principale">
            {NAV.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link ${active === link.href ? 'is-active' : ''}`}
                aria-current={active === link.href ? 'true' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-1">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
              <GitHubIcon />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className={`block w-5 h-px bg-current transition-all duration-300 ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`block w-5 h-px bg-current transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-px bg-current transition-all duration-300 ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>
        </div>

        <div id="mobile-menu" ref={menu} className="md:hidden overflow-hidden h-0">
          <nav className="flex flex-col pt-2 pb-6" aria-label="Navigation mobile">
            {NAV.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => goTo(e, link.href)}
                data-menu-item
                tabIndex={open ? 0 : -1}
                className="py-3 text-ink-2 hover:text-ink transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div data-menu-item className="flex gap-2 pt-4 mt-2 border-t border-line">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn" tabIndex={open ? 0 : -1}>
                <LinkedInIcon className="w-5 h-5" />
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub" tabIndex={open ? 0 : -1}>
                <GitHubIcon className="w-5 h-5" />
              </a>
            </div>
          </nav>
        </div>
      </div>

      <div
        ref={progress}
        aria-hidden="true"
        className="absolute left-0 right-0 bottom-[-1px] h-[2px] origin-left bg-gradient-to-r from-accent via-violet-500 to-pink-400"
        style={{ transform: 'scaleX(0)' }}
      />
    </header>
  )
}
