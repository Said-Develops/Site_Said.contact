# said.contact — Portfolio

Portfolio de Said Kraimbah, développeur .NET & React.

## Stack

- **Vite + React 19** — application statique déployée sur GitHub Pages (`.github/workflows/deploy.yml`)
- **three.js + React Three Fiber** — scène WebGL fixée derrière le site (`src/components/canvas/`)
  - blob irisé déformé par du bruit simplex (shaders GLSL maison), qui réagit à la souris et au scroll
  - champ de particules en parallaxe
  - image de projet qui suit le curseur et se tord selon sa vitesse
- **GSAP** (ScrollTrigger, SplitText) — révélations de texte, section Parcours épinglée en défilement horizontal, marquee piloté par la vitesse du scroll
- **Lenis** — scroll fluide synchronisé sur l'horloge GSAP
- **Tailwind CSS 4** — styles, tokens dans `src/index.css`

## Accessibilité & performance

- La scène 3D est chargée en différé (`React.lazy`) et allégée sur mobile.
- `prefers-reduced-motion` : pas de préchargement, pas de smooth scroll, contenu affiché sans animation.
- Sans WebGL : fond en dégradé CSS, vignettes de projets directement dans la liste.
- Curseur personnalisé uniquement sur les appareils avec souris.

## Développement

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # sortie dans dist/
npm run lint
```

## Où modifier le contenu

- Projets : `src/data/projects.js`
- Parcours : `src/components/sections/Parcours.jsx` (tableau `STEPS`)
- Compétences : `src/components/sections/Skills.jsx`
- Liens LinkedIn / GitHub : `src/components/ui/Bits.jsx`
