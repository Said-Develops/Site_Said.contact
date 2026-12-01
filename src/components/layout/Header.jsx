/*
  HEADER — barre de navigation en verre dépoli, fixe en haut.
  - ombre légère dès qu'on a commencé à scroller
  - lien actif selon la section visible, barre de progression de lecture
  - sur mobile : bouton menu et menu déroulant (MobileMenu)
*/
import { useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { scrollToTarget } from '../../lib/scroll'
import { NAV_LINKS, SITE_NAME } from '../../data/site'
import SocialLinks from '../ui/SocialLinks'
import MobileMenu from './MobileMenu'

function MenuButton({ open, onToggle }) {
  const line = 'block w-5 h-px bg-current transition-all duration-300'
  return (
    <button
      type="button"
      onClick={onToggle}
      className="md:hidden w-11 h-11 -mr-2 flex flex-col items-center justify-center gap-1.5"
      aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
      aria-expanded={open}
      aria-controls="mobile-menu"
    >
      <span className={`${line} ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
      <span className={`${line} ${open ? 'opacity-0' : ''}`} />
      <span className={`${line} ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
    </button>
  )
}

export default function Header() {
  const bar = useRef(null)
  const progress = useRef(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useGSAP(() => {
    ScrollTrigger.create({
      start: 20,
      end: 'max',
      onToggle: (self) => bar.current.classList.toggle('is-scrolled', self.isActive),
    })

    gsap.fromTo(
      progress.current,
      { scaleX: 0 },
      { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } }
    )

    NAV_LINKS.forEach(({ href }) => {
      const section = document.querySelector(href)
      if (!section) return
      ScrollTrigger.create({
        trigger: section,
        start: 'top 50%',
        end: 'bottom 50%',
        onToggle: (self) => self.isActive && setActive(href),
        onLeaveBack: () => href === NAV_LINKS[0].href && setActive(''),
      })
    })
  })

  const navigate = (e, href) => {
    e.preventDefault()
    setOpen(false)
    scrollToTarget(href)
  }

  return (
    <header ref={bar} className="glass-nav fixed top-0 inset-x-0 z-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <a href="#top" className="font-semibold tracking-wide hover:opacity-70 transition-opacity py-3 -my-3">
            {SITE_NAME}
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Navigation principale">
            {NAV_LINKS.map((link) => (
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

          <SocialLinks className="hidden md:flex items-center gap-1" />
          <MenuButton open={open} onToggle={() => setOpen((v) => !v)} />
        </div>

        <MobileMenu open={open} onNavigate={navigate} />
      </div>

      <div
        ref={progress}
        aria-hidden="true"
        className="absolute left-0 right-0 bottom-[-1px] h-[2px] origin-left bg-accent"
        style={{ transform: 'scaleX(0)' }}
      />
    </header>
  )
}
