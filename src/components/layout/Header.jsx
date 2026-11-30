/*
  HEADER — navigation fixe en mode "difference" (lisible sur tous les fonds).
  Se cache quand on descend, réapparaît quand on remonte.
  Sur mobile : menu plein écran animé.
*/
import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { lockScroll, scrollToTarget } from '../../lib/scroll'
import { RollText, LINKEDIN_URL, GITHUB_URL } from '../ui/Bits'

const NAV = [
  { href: '#about', label: 'À propos', index: '01' },
  { href: '#skills', label: 'Compétences', index: '02' },
  { href: '#parcours', label: 'Parcours', index: '03' },
  { href: '#projects', label: 'Projets', index: '04' },
  { href: '#contact', label: 'Contact', index: '05' },
]

export default function Header() {
  const bar = useRef(null)
  const menu = useRef(null)
  const [open, setOpen] = useState(false)
  const openRef = useRef(false)

  // Cacher / montrer la barre selon le sens du scroll
  useGSAP(() => {
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const hide = self.direction === 1 && self.scroll() > 160 && !openRef.current
        gsap.to(bar.current, { yPercent: hide ? -120 : 0, duration: 0.6, ease: 'power3.out', overwrite: true })
      },
    })
  })

  // Animation d'ouverture / fermeture du menu mobile
  useEffect(() => {
    openRef.current = open
    const el = menu.current
    const links = el.querySelectorAll('[data-menu-item]')
    if (open) {
      lockScroll(true)
      gsap.set(el, { visibility: 'visible' })
      gsap.fromTo(el, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' })
      gsap.fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.06, delay: 0.35, ease: 'expo.out' })
    } else if (el.style.visibility === 'visible') {
      gsap.to(el, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.7,
        ease: 'expo.inOut',
        onComplete: () => {
          gsap.set(el, { visibility: 'hidden' })
        },
      })
      lockScroll(false)
    }
  }, [open])

  const goTo = (e, href) => {
    e.preventDefault()
    setOpen(false)
    // On attend la fermeture du menu avant de défiler
    setTimeout(() => scrollToTarget(href), 350)
  }

  return (
    <>
      <header ref={bar} className="fixed top-0 inset-x-0 z-50 mix-blend-difference text-white">
        <div className="gutter flex items-center justify-between h-20">
          <a href="#top" className="font-display font-bold text-lg tracking-tight" aria-label="Retour en haut">
            <RollText>Said Kraimbah</RollText>
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Navigation principale">
            {NAV.map((link) => (
              <a key={link.href} href={link.href} className="mono-label">
                <RollText>{link.label}</RollText>
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-5 mono-label">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><RollText>LinkedIn</RollText></a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer"><RollText>GitHub</RollText></a>
          </div>

          <button
            type="button"
            className="md:hidden mono-label flex items-center gap-3 h-11"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? 'Fermer' : 'Menu'}
            <span className="relative w-6 h-3 block" aria-hidden="true">
              <span className={`absolute left-0 right-0 h-px bg-current transition-transform duration-500 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 right-0 h-px bg-current transition-transform duration-500 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menu}
        className="fixed inset-0 z-40 bg-acid text-ink gutter pt-28 pb-10 flex flex-col justify-between md:hidden"
        style={{ visibility: 'hidden' }}
        aria-hidden={!open}
      >
        <nav className="flex flex-col" aria-label="Navigation mobile">
          {NAV.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => goTo(e, link.href)}
              className="overflow-hidden border-b border-ink/15 py-2"
              tabIndex={open ? 0 : -1}
            >
              <span data-menu-item className="flex items-baseline gap-4">
                <span className="mono-label">{link.index}</span>
                <span className="font-display font-bold text-[clamp(2.2rem,10.5vw,3rem)] tracking-tight">{link.label}</span>
              </span>
            </a>
          ))}
        </nav>
        <div className="flex gap-6 mono-label">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>LinkedIn ↗</a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>GitHub ↗</a>
        </div>
      </div>
    </>
  )
}
