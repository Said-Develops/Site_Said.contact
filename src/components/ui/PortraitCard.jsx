/*
  PORTRAITCARD — la photo présentée comme une carte 3D.

  Couches (de l'extérieur vers l'intérieur) :
  - perspective : profondeur 3D
  - couche scroll : la carte pivote légèrement au fil du scroll (visible aussi sur mobile)
  - couche flottement : flottement lent (CSS)
  - carte : s'incline vers la souris (GSAP quickTo)
      · two pastel cards stacked behind, pushed back in Z
      · the photo, with a holographic reflection that follows the cursor
*/
import { useEffect, useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { isTouch, prefersReducedMotion } from '../../lib/env'

export default function PortraitCard({ webp, jpg, alt }) {
  const scope = useRef(null)
  const card = useRef(null)

  // Inclinaison vers la souris + position du reflet
  useEffect(() => {
    const el = card.current
    if (!el || isTouch() || prefersReducedMotion()) return
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' })
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' })

    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      rx((0.5 - py) * 16)
      ry((px - 0.5) * 20)
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
      el.classList.add('is-hover')
    }
    const onLeave = () => {
      rx(0)
      ry(0)
      el.classList.remove('is-hover')
    }
    const zone = scope.current
    zone.addEventListener('pointermove', onMove)
    zone.addEventListener('pointerleave', onLeave)
    return () => {
      zone.removeEventListener('pointermove', onMove)
      zone.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  // Légère rotation pilotée par le scroll
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-card-scroll]',
          { rotationY: -14, rotationX: 6 },
          {
            rotationY: 10,
            rotationX: -4,
            ease: 'none',
            scrollTrigger: { trigger: scope.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
          }
        )
      })
    },
    { scope }
  )

  return (
    <div ref={scope} className="pcard-perspective">
      <div data-card-scroll className="pcard-layer">
        <div className="pcard-float">
          <div ref={card} className="pcard">
            <span className="pcard-back pcard-back--2" aria-hidden="true" />
            <span className="pcard-back pcard-back--1" aria-hidden="true" />
            <div className="pcard-face">
              <picture>
                <source srcSet={webp} type="image/webp" />
                <img src={jpg} alt={alt} loading="lazy" width="800" height="1012" />
              </picture>
              <span className="pcard-sheen" aria-hidden="true" />
              <span className="pcard-edge" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
