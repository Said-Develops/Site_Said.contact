/*
  MOBILEMENU — menu déroulant animé (sous md). Inerte quand il est fermé.
*/
import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { NAV_LINKS } from '../../data/site'
import SocialLinks from '../ui/SocialLinks'

export default function MobileMenu({ open, onNavigate }) {
  const menu = useRef(null)

  useEffect(() => {
    const el = menu.current
    if (open) {
      gsap.to(el, { height: 'auto', duration: 0.5, ease: 'power3.out' })
      gsap.fromTo(
        el.querySelectorAll('[data-menu-item]'),
        { y: -8, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.04, delay: 0.1 }
      )
    } else {
      gsap.to(el, { height: 0, duration: 0.4, ease: 'power3.inOut' })
    }
  }, [open])

  return (
    <div id="mobile-menu" ref={menu} className="md:hidden overflow-hidden h-0" inert={!open}>
      <nav className="flex flex-col pt-2 pb-6" aria-label="Navigation mobile">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => onNavigate(e, link.href)}
            data-menu-item
            className="py-3 text-ink-2 hover:text-ink transition-colors"
          >
            {link.label}
          </a>
        ))}
        <div data-menu-item className="pt-4 mt-2 border-t border-line">
          <SocialLinks className="flex gap-2" iconClassName="w-5 h-5" />
        </div>
      </nav>
    </div>
  )
}
