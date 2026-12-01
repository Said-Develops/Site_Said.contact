/*
  TECHSHOWCASE — vitrine des technologies.
  - Anneau d'icônes 3D (canvas/Ring.jsx) ; la techno au premier plan s'affiche en très grand
  - Pastilles : survoler / sélectionner une techno fait tourner l'anneau pour l'amener devant
  - Sans 3D (WebGL absent ou en échec) : nom + pastilles seulement
*/
import { useRef, useState, useSyncExternalStore } from 'react'
import { hasWebGL, prefersReducedMotion } from '../../../lib/env'
import { RING_CAMERA, subscribeStageFailed, getStageFailed } from '../../../lib/views'
import { TECHNOLOGIES } from '../../../data/skills'
import View3D from '../../canvas/View3D'
import { TechIcon } from '../../ui/icons'

export default function TechShowcase() {
  const target = useRef(-1) // techno survolée dans la liste (-1 : aucune)
  const [active, setActive] = useState(0) // techno au premier plan de l'anneau
  const [webglAvailable] = useState(hasWebGL)
  const failed = useSyncExternalStore(subscribeStageFailed, getStageFailed)
  const show3d = webglAvailable && !failed
  // Props stables : setActive et target ne changent jamais
  const [ringProps] = useState(() => ({
    icons: TECHNOLOGIES,
    targetRef: target,
    onActive: setActive,
    reduced: prefersReducedMotion(),
  }))
  const activeTech = TECHNOLOGIES[active]

  const focusTech = (i) => () => (target.current = i)
  const release = () => (target.current = -1)

  return (
    <>
      <div className={`tech-stage ${show3d ? '' : 'tech-stage--flat'}`} style={{ '--brand': activeTech.brand }}>
        <div className="tech-stage-canvas">
          {show3d && <View3D kind="ring" camera={RING_CAMERA} props={ringProps} maxDpr={1.5} className="tech-scene" />}
        </div>
        <p className="tech-stage-name" aria-live="polite">
          <span key={activeTech.id} className="tech-stage-name-inner">
            {activeTech.name}
          </span>
        </p>
      </div>

      <div className="section-container !pt-10">
        <ul className="tech-names" onPointerLeave={release}>
          {TECHNOLOGIES.map((tech, i) => (
            <li key={tech.id}>
              <button
                type="button"
                className={`tech-pill ${i === active ? 'is-active' : ''}`}
                style={{ '--brand': tech.brand }}
                onPointerEnter={focusTech(i)}
                onFocus={focusTech(i)}
                onBlur={release}
                onClick={() => {
                  target.current = i
                  setActive(i)
                }}
              >
                <TechIcon id={tech.id} className="tech-pill-icon" />
                {tech.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
