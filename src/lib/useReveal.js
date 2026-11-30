/*
  useReveal — animations d'apparition déclarées en HTML via des attributs data-*.

  data-reveal="lines"  → le texte monte ligne par ligne (masqué)
  data-reveal="words"  → les mots s'allument au fil du scroll
  data-reveal="fade"   → apparition douce vers le haut
  data-reveal="rule"   → un trait horizontal qui se dessine
  data-reveal="clip"   → une image qui se dévoile + léger zoom arrière
  data-parallax="10"   → décalage vertical (en %) pendant le scroll

  Si le visiteur a activé "réduire les animations", rien n'est animé :
  le contenu reste simplement visible.
*/
import { gsap, ScrollTrigger, SplitText, useGSAP } from './gsap'

export function useReveal(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(scope)

        q('[data-reveal="lines"]').forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.25,
                stagger: 0.09,
                ease: 'expo.out',
                scrollTrigger: { trigger: el, start: 'top 88%', once: true },
              }),
          })
        })

        q('[data-reveal="words"]').forEach((el) => {
          const split = SplitText.create(el, { type: 'words', wordsClass: 'split-word' })
          gsap.fromTo(
            split.words,
            { opacity: 0.12 },
            {
              opacity: 1,
              ease: 'none',
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true },
            }
          )
        })

        q('[data-reveal="fade"]').forEach((el) => {
          gsap.from(el, {
            y: 40,
            autoAlpha: 0,
            duration: 1.1,
            ease: 'power3.out',
            delay: Number(el.dataset.delay || 0),
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          })
        })

        q('[data-reveal="rule"]').forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 1.6,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          })
        })

        q('[data-reveal="clip"]').forEach((el) => {
          const img = el.querySelector('img')
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
          tl.fromTo(
            el,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' }
          )
          if (img) tl.from(img, { scale: 1.35, duration: 2, ease: 'expo.out' }, 0.2)
        })

        q('[data-parallax]').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -Number(el.dataset.parallax) },
            {
              yPercent: Number(el.dataset.parallax),
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
            }
          )
        })

        ScrollTrigger.refresh()
      })
    },
    { scope }
  )
}
