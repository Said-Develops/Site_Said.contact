/*
  VIEW3D — emplacement d'une forme 3D dans la page (bundle principal).

  Rend un élément vide (l'ancre) qui donne la position et la taille.
  - mode partagé : la vue est enregistrée et dessinée par la zone fixe (Stage)
  - mode local : son propre canvas est chargé dans l'ancre (LocalView)
  - sans WebGL ou si la 3D échoue : `fallback` (forme floue en CSS)
*/
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { hasWebGL } from '../../lib/env'
import {
  createView,
  registerView,
  updateViewProps,
  isSharedStage,
  subscribeStageFailed,
  getStageFailed,
  markStageFailed,
  trackView,
} from '../../lib/views'
import SafeBoundary from '../ui/SafeBoundary'

const LocalView = lazy(() => import('./LocalView'))

export default function View3D({ kind, camera, props, primary = false, maxDpr = 1.5, className, style, fallback = null }) {
  const anchor = useRef(null)
  const [view] = useState(() => createView({ kind, camera, primary, maxDpr }))
  const [webgl] = useState(hasWebGL)
  const shared = isSharedStage()
  const failed = useSyncExternalStore(subscribeStageFailed, getStageFailed)

  useLayoutEffect(() => {
    view.anchor = anchor.current
    view.props = props
    const untrack = trackView(view)
    const unregister = shared && webgl ? registerView(view) : null
    return () => {
      unregister?.()
      untrack()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, shared, webgl])

  useEffect(() => {
    updateViewProps(view, props)
  }, [view, props])

  let content = null
  if (!webgl || failed) content = fallback
  else if (!shared)
    content = (
      <SafeBoundary fallback={fallback} onError={markStageFailed}>
        <Suspense fallback={null}>
          <LocalView id={view.id} props={props} />
        </Suspense>
      </SafeBoundary>
    )

  return (
    <div ref={anchor} className={className} style={style} aria-hidden="true">
      {content}
    </div>
  )
}
