# said.contact — Portfolio

Portfolio de Said Kraimbah, développeur .NET & React.

## Stack

- **Vite + React 19**: static site deployed on GitHub Pages (`.github/workflows/deploy.yml`, on push to `master`)
- **three.js + React Three Fiber** (`src/components/canvas/`), all lazy-loaded:
  - `Scene.jsx`: interactive pastel 3D shapes (custom GLSL shaders, simplex noise).
    They follow the mouse, bulge on hover, jump on click.
  - `TechScene.jsx`: ring of 3D technology icons, extruded from their SVG
- **GSAP** (ScrollTrigger, SplitText): text reveals, typography band, timeline
- **Lenis**: smooth scroll synced to the GSAP ticker
- **Tailwind CSS 4**: light style, tokens in `src/index.css`

## Performance

- three.js in a separate chunk, loaded only when the first 3D shape appears;
  React and GSAP in their own chunks (kept cached between deployments)
- Adaptive resolution (`useAdaptiveDpr.js`): lowered automatically if the device
  drops below ~45 fps, never higher than the screen's density
- 3D rendering paused off screen, no layout measurement in the render loop
- Project images in WebP, with fixed dimensions (no layout shift)

## Accessibility

- `prefers-reduced-motion`: no smooth scroll, decorative animations removed
- Without WebGL: blurred shapes in CSS and flat icons
- Project window: focus trapped, Escape closes it, the rest of the page is inert
- Contrast checked (WCAG AA), touch targets ≥ 44 px

## Développement

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # sortie dans dist/
npm run lint
```

## Où modifier le contenu

- Projets : `src/data/projects.js`
- Icônes des technologies : `src/data/techIcons.js`
- Parcours : `src/components/sections/Parcours.jsx` (tableau `STEPS`)
- Compétences : `src/components/sections/Skills.jsx`
- Liens LinkedIn / GitHub : `src/components/ui/Bits.jsx`
