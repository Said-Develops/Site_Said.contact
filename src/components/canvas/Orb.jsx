/*
  ORB — forme 3D pastel réutilisable (accueil et sections).

  mode="hero" : la forme de l'accueil (plein cadre, placée à droite)
  mode="fill" : une forme centrée dans un cadre de taille `size`
  shift    : décale la palette (-0.3 plus rose, +0.3 plus bleu)
  seed     : décale l'animation pour que deux formes ne bougent pas pareil
  minWidth : pas montée sous cette largeur d'écran (aucun contexte 3D créé),
             suivie en direct (redimensionnement, rotation d'une tablette)
*/
import { useMemo, useState } from 'react'
import { prefersReducedMotion } from '../../lib/env'
import { useMediaQuery } from '../../lib/useMediaQuery'
import { BLOB_CAMERA } from '../../lib/views'
import View3D from './View3D'

export default function Orb({ mode = 'fill', size = 400, shift = 0, seed = 0, style, className = '', minWidth = 0 }) {
  const [reduced] = useState(prefersReducedMotion)
  const wide = useMediaQuery(`(min-width: ${minWidth}px)`)
  const props = useMemo(() => ({ mode, shift, seed, reduced }), [mode, shift, seed, reduced])
  if (!wide) return null

  const hero = mode === 'hero'
  const view = (
    <View3D
      kind="blob"
      camera={BLOB_CAMERA}
      props={props}
      primary={hero}
      maxDpr={hero ? 1.5 : 1.25}
      className={hero ? 'hero-scene' : 'orb-scene'}
      fallback={<div className={hero ? 'hero-fallback' : 'orb-fallback'} aria-hidden="true" />}
    />
  )
  if (hero) return view

  return (
    <div aria-hidden="true" data-parallax="14" className={`orb ${className}`} style={{ width: size, height: size, ...style }}>
      {view}
    </div>
  )
}
