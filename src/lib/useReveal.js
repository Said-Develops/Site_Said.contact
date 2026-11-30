/*
  useReveal — animations d'apparition déclarées en HTML via des attributs data-*.

  data-reveal="lines"    → le texte monte ligne par ligne (masqué)
  data-reveal="fade"     → apparition douce vers le haut (data-delay en secondes)
  data-reveal="stagger"  → les enfants directs apparaissent les uns après les autres
  data-reveal="words"    → les mots passent du gris au bleu nuit au fil du scroll
  data-parallax="10"     → léger décalage vertical (en %) pendant le scroll

  Si le visiteur a activé "réduire les animations", rien n'est animé :
  le contenu reste simplement visible.
*/
import { gsap, SplitText, useGSAP } from './gsap'

export function useReveal(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(scope)
        const trigger = (el) => ({ trigger: el, start: 'top 88%', once: true })

        q('[data-reveal="lines"]').forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 100,
                duration: 1,
                stagger: 0.08,
                ease: 'power4.out',
                scrollTrigger: trigger(el),
              }),
          })
        })

        q('[data-reveal="fade"]').forEach((el) => {
          gsap.from(el, {
            y: 30,
            autoAlpha: 0,
            duration: 0.9,
            ease: 'power3.out',
            delay: Number(el.dataset.delay || 0),
            scrollTrigger: trigger(el),
          })
        })

        q('[data-reveal="stagger"]').forEach((el) => {
          gsap.from(el.children, {
            y: 24,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: trigger(el),
          })
        })

        q('[data-reveal="words"]').forEach((el) => {
          const split = SplitText.create(el, { type: 'words' })
          // Du gris lisible (contraste AA) au bleu nuit : le texte reste lisible à tout moment
          gsap.fromTo(
            split.words,
            { color: '#64748b' },
            {
              color: '#0f172a',
              stagger: 0.1,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 55%', scrub: true },
            }
          )
        })

        q('[data-parallax]').forEach((el) => {
          const amount = Number(el.dataset.parallax)
          gsap.fromTo(
            el,
            { yPercent: -amount },
            {
              yPercent: amount,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
            }
          )
        })
      })
    },
    { scope }
  )
}
