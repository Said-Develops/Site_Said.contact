/*
  KEYWORDBAND — bande typographique géante (décorative) : deux lignes de mots-clés
  qui glissent en sens opposés au fil du scroll, en alternant plein et contour.
*/
import { useRef } from 'react'
import { gsap, useGSAP } from '../../../lib/gsap'
import { KEYWORDS } from '../../../data/skills'

// startGhost : la ligne commence par un mot en contour
function Row({ words, startGhost, name }) {
  return (
    <div data-band-row={name} className="band-row">
      {words.map((word, i) => (
        <span key={i} className={(i % 2 === 0) === startGhost ? 'band-word band-word--ghost' : 'band-word'}>
          {word}
        </span>
      ))}
    </div>
  )
}

export default function KeywordBand() {
  const root = useRef(null)
  const words = [...KEYWORDS, ...KEYWORDS]

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const scrub = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
        gsap.fromTo('[data-band-row="a"]', { xPercent: 0 }, { xPercent: -28, ease: 'none', scrollTrigger: scrub })
        gsap.fromTo('[data-band-row="b"]', { xPercent: -28 }, { xPercent: 0, ease: 'none', scrollTrigger: scrub })
      })
    },
    { scope: root }
  )

  return (
    <div ref={root} aria-hidden="true" className="band">
      <Row name="a" words={words} startGhost={false} />
      <Row name="b" words={[...words].reverse()} startGhost />
    </div>
  )
}
