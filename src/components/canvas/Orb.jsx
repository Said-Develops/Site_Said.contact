/*
  ORB — forme 3D pastel réutilisable (même famille que celle de l'accueil).

  - three.js est chargé en différé : rien n'est téléchargé tant qu'aucune forme n'est affichée
  - si WebGL est absent ou si le chargement échoue, une forme floue en CSS prend le relais
  - le rendu se met en pause quand la forme sort de l'écran (voir Scene.jsx)
*/
import { Component, lazy, Suspense, useState } from 'react'
import { hasWebGL, prefersReducedMotion } from '../../lib/env'

const Scene = lazy(() => import('./Scene'))

class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error) {
    console.error('Forme 3D désactivée :', error)
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/**
 * mode="hero" : la forme de l'accueil (plein cadre, placée à droite)
 * mode="fill" : une forme centrée dans un cadre de taille `size`
 * shift : décale la palette (-0.3 plus rose, +0.3 plus bleu)
 * seed  : décale l'animation pour que deux formes ne bougent pas pareil
 */
export default function Orb({ mode = 'fill', size = 400, shift = 0, seed = 0, style, className = '' }) {
  const [webgl] = useState(hasWebGL)
  const [reduced] = useState(prefersReducedMotion)

  const fallback =
    mode === 'hero' ? (
      <div className="hero-fallback" aria-hidden="true" />
    ) : (
      <div className="orb-fallback" aria-hidden="true" />
    )

  const content = webgl ? (
    <SceneBoundary fallback={fallback}>
      <Suspense fallback={null}>
        <Scene reduced={reduced} mode={mode} shift={shift} seed={seed} />
      </Suspense>
    </SceneBoundary>
  ) : (
    fallback
  )

  if (mode === 'hero') return content

  return (
    <div
      aria-hidden="true"
      data-parallax="14"
      className={`orb ${className}`}
      style={{ width: size, height: size, ...style }}
    >
      {content}
    </div>
  )
}
