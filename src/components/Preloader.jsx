/*
  PRELOADER — compteur 000 → 100 pendant le chargement des polices et images,
  puis un rideau qui se lève sur le site.
*/
import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

function whenPageReady() {
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve()
  const timeout = new Promise((resolve) => setTimeout(resolve, 2500))
  return Promise.race([fonts, timeout])
}

export default function Preloader({ onReveal }) {
  const root = useRef(null)
  const [done, setDone] = useState(false)

  useGSAP(
    () => {
      const num = root.current.querySelector('[data-count]')
      const bar = root.current.querySelector('[data-bar]')
      const counter = { v: 0 }
      const render = () => {
        num.textContent = String(Math.round(counter.v)).padStart(3, '0')
        bar.style.transform = `scaleX(${counter.v / 100})`
      }

      gsap.from('[data-pre-in]', { yPercent: 110, duration: 1, stagger: 0.06, ease: 'expo.out' })
      const first = gsap.to(counter, { v: 78, duration: 1.3, ease: 'power2.inOut', onUpdate: render })

      let cancelled = false
      Promise.all([first.then(), whenPageReady()]).then(() => {
        if (cancelled) return
        gsap
          .timeline()
          .to(counter, { v: 100, duration: 0.5, ease: 'power2.out', onUpdate: render })
          .to('[data-pre-in]', { yPercent: -110, duration: 0.7, stagger: 0.03, ease: 'expo.in' }, '+=0.1')
          .add(() => onReveal?.(), '-=0.05')
          .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.2, ease: 'expo.inOut' }, '-=0.25')
          .add(() => setDone(true))
      })
      return () => {
        cancelled = true
      }
    },
    { scope: root }
  )

  if (done) return null

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <div className="flex justify-between mono-label">
        <span className="overflow-hidden"><span data-pre-in className="block">Said Kraimbah</span></span>
        <span className="overflow-hidden"><span data-pre-in className="block">Portfolio ©{new Date().getFullYear()}</span></span>
      </div>

      <div className="flex items-end justify-between gap-6">
        <p className="mono-label text-mute overflow-hidden max-w-[16rem]">
          <span data-pre-in className="block">Développeur .NET &amp; React — chargement de l&apos;expérience</span>
        </p>
        <span className="overflow-hidden">
          <span data-pre-in data-count className="block font-display font-bold leading-[1] pb-[0.04em] text-[clamp(5rem,22vw,20rem)] tracking-[-0.05em] tabular-nums">
            000
          </span>
        </span>
      </div>

      <div className="h-px w-full bg-bone/15 mt-6">
        <div data-bar className="h-full w-full bg-acid origin-left" style={{ transform: 'scaleX(0)' }} />
      </div>
    </div>
  )
}
