# said.contact — Portfolio

Portfolio de Said Kraimbah, développeur .NET & React.

## Stack

- **Vite + React 19**: static site deployed on GitHub Pages (`.github/workflows/deploy.yml`, on push to `master`)
- **three.js + React Three Fiber** (`src/components/canvas/`), lazy-loaded:
  - `Blob.jsx`: interactive pastel 3D shapes (custom GLSL shaders, simplex noise)
  - `Ring.jsx`: ring of 3D technology icons, extruded from their SVG
  - `Stage.jsx`: **single** WebGL canvas fixed behind the page on desktop. Each shape is drawn
    in the rectangle of its anchor element (scissor), rendering synced with the GSAP tick
  - `LocalView.jsx`: one canvas per shape, inside the page (touch screens, reduced motion)
  - `View3D.jsx` / `src/lib/views.js`: shape registry and choice of mode
- **GSAP** (ScrollTrigger, SplitText): text reveals, typography band, timeline
- **Lenis**: smooth scroll on desktop only (native scroll on touch)
- **Tailwind CSS 4**: light style, tokens in `src/index.css`

## Performance

- **Loading screen** (`index.html` + `src/lib/loading.js`): shown immediately (never a blank screen),
  real progress (fonts, 3D ready), safety cap at 4.5 s, faster on repeat visits
- **3D warm-up**: shaders compiled and geometries sent to the GPU during loading,
  so no stutter when a shape appears while scrolling
- **Single WebGL context** on desktop (instead of 6), rendering paused when nothing is on screen
- Shader error checking disabled in production (avoids waiting on each compilation)
- Adaptive resolution based on the measured fps (`useAdaptiveDpr.js`)
- Mobile: decorative shapes not mounted (3 canvases max), native scroll
- Fluidity counter: add `?debug` to the address

Measured (headless Chrome, Intel UHD 770 GPU, full scroll; mobile = 390 px, CPU slowed ×4):

| | Before | After |
|---|---|---|
| Desktop: worst frame while scrolling | 262–360 ms | 10–13 ms |
| Desktop: worst frame during the intro animation | 449 ms | 7–8 ms |
| Desktop: blocking tasks while scrolling | 527–562 ms | 0 |
| Mobile: worst frame during the intro animation | 841 ms | 20–24 ms |
| WebGL canvases (desktop / mobile) | 6 / 6 | 1 / 3 |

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

Tout le contenu est dans `src/data/` :

- `site.js` : nom, liens du menu, LinkedIn / GitHub, adresse Formspree
- `projects.js` : projets
- `parcours.js` : expériences et formations
- `skills.js` : soft skills, technologies et mots-clés du bandeau
- `techIcons.js` : icônes des technologies (tracés SVG)

## Organisation du code

- `src/components/sections/` : une section par fichier, découpée en sous-dossiers
  (`projects/`, `skills/`, `parcours/`, `contact/`) quand elle a des blocs à part
- `src/components/ui/` : composants réutilisables (`Modal`, `SectionTitle`, `SocialLinks`,
  `BlurBlob`, `icons`, `PortraitCard`, `Magnetic`…)
- `src/components/layout/` : en-tête, menu mobile, pied de page
- `src/components/canvas/` : la 3D (scène partagée, formes, shaders)
- `src/lib/` : utilitaires (chargement, vues 3D, `useMediaQuery`…)
- `src/styles/` : CSS découpé par thème, importé par `src/index.css`
