/*
  VIEW3D — place where a 3D shape is displayed on the page (main chunk).

  Renders an empty element (the anchor) that gives position and size.
  - shared mode: the view is registered and drawn by the fixed canvas (Stage)
  - local mode: its own canvas is loaded inside the anchor (LocalView)
  - without WebGL or if the 3D fails: `fallback` (blurred shape in CSS)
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
