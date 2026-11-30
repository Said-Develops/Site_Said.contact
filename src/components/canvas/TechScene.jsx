/*
  TECHSCENE — 3D showcase of the technologies.

  - The icons are extruded from their SVG (SVGLoader + ExtrudeGeometry), beveled,
    with a glossy varnished material that reflects a studio environment.
  - They are arranged on a ring seen slightly from above, which turns slowly
    (and a bit faster when you scroll).
  - The front icon takes its brand color, grows and comes forward;
    the ones at the back shrink and fade into the background.
  - Hovering a name in the list (targetRef) turns the ring to bring it to the front.
  - onActive(index) reports which icon is in front, to display its name.
  - Rendering pauses when the stage is off screen.
*/
import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useAdaptiveQuality, dprRange } from './useAdaptiveDpr'

const { damp, smoothstep } = THREE.MathUtils
const TAU = Math.PI * 2
const ICON_SIZE = 1.0 // largeur max d'une icône (unités 3D)
const DEPTH = 0.3
const RADIUS_X = 4.4 // anneau elliptique : large…
const RADIUS_Z = 2.4 // …et peu profond

function buildGeometry(icon) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${icon.viewBox}">${icon.paths
    .map((d) => `<path d="${d}"/>`)
    .join('')}</svg>`
  const data = new SVGLoader().parse(svg)
  const shapes = data.paths.flatMap((p) => p.toShapes())
  const [, , vw, vh] = icon.viewBox.split(/[\s,]+/).map(Number)
  const s = ICON_SIZE / Math.max(vw, vh)

  const geo = new THREE.ExtrudeGeometry(shapes, {
    depth: DEPTH / s,
    bevelEnabled: true,
    bevelThickness: 0.035 / s,
    bevelSize: 0.02 / s,
    bevelSegments: 4,
    curveSegments: 16,
  })
  geo.center()
  // SVG has Y pointing down: flip Y (and Z, to keep the faces facing the right way)
  geo.scale(s, -s, -s)
  geo.computeVertexNormals()
  return geo
}

// Studio environment (reflections on the varnish), created once the renderer is ready
function setupStudio({ gl, scene }) {
  const pmrem = new THREE.PMREMGenerator(gl)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = env
  pmrem.dispose()
  return env
}

// Shortest angular difference between two angles
function angleDelta(a, b) {
  return ((((b - a) % TAU) + TAU + Math.PI) % TAU) - Math.PI
}

function Ring({ icons, targetRef, onActive, reduced, quality, onQuality }) {
  useAdaptiveQuality(quality, onQuality)
  const group = useRef()
  const meshes = useRef([])
  const materials = useRef([])
  const geometries = useMemo(() => icons.map(buildGeometry), [icons])
  useEffect(() => () => geometries.forEach((g) => g.dispose()), [geometries])

  const colors = useMemo(
    () => ({ base: new THREE.Color('#1e293b'), brands: icons.map((i) => new THREE.Color(i.brand)) }),
    [icons]
  )
  const state = useRef({ rot: 0, spin: 0, lastScroll: window.scrollY, active: -1 })
  const step = TAU / icons.length

  useFrame((three, delta) => {
    const s = state.current
    const t = reduced ? 0 : three.clock.elapsedTime

    // Rotation: either toward the hovered icon, or slowly on its own + scroll boost
    const target = targetRef.current
    if (target >= 0) {
      const wanted = -target * step
      s.rot += angleDelta(s.rot, wanted) * (1 - Math.exp(-6 * delta))
    } else if (!reduced) {
      const scrollDelta = window.scrollY - s.lastScroll
      s.rot -= delta * 0.18 + scrollDelta * 0.0025
    }
    s.lastScroll = window.scrollY

    // Ring scale relative to the available width (mobile)
    const aspect = three.viewport.aspect
    const fit = Math.min(1, aspect / 1.9)
    group.current.scale.setScalar(fit)
    // On narrow screens the ring shrinks more than the icons, so they stay readable
    const iconBoost = 1 / Math.sqrt(fit)

    let best = 0
    let bestFront = -2
    icons.forEach((icon, i) => {
      const m = meshes.current[i]
      if (!m) return
      const a = i * step + s.rot
      const front = Math.cos(a) // 1 = in front, -1 = at the back
      const k = smoothstep(front, 0.93, 1) // 1 only for the front icon (its neighbors stay neutral)

      m.position.set(Math.sin(a) * RADIUS_X, Math.sin(t * 1.2 + i) * 0.06 + k * 0.2, Math.cos(a) * RADIUS_Z)
      m.scale.setScalar((0.62 + (front + 1) * 0.1 + k * 0.75) * iconBoost)
      // Each icon faces the camera, with a small wobble; the front one sways a bit
      m.rotation.y = damp(m.rotation.y, -a * 0.15 + Math.sin(t * 0.8 + i) * 0.12 + k * Math.sin(t * 1.4) * 0.25, 6, delta)
      m.rotation.x = -0.18

      const mat = materials.current[i]
      mat.color.lerpColors(colors.base, colors.brands[i], k)
      mat.emissive.copy(colors.brands[i]).multiplyScalar(k * 0.08)
      mat.opacity = 0.22 + (front + 1) * 0.39

      if (front > bestFront) {
        bestFront = front
        best = i
      }
    })

    if (best !== s.active) {
      s.active = best
      onActive?.(best)
    }
  })

  return (
    <group ref={group}>
      {icons.map((icon, i) => (
        <mesh key={icon.id} ref={(el) => (meshes.current[i] = el)} geometry={geometries[i]}>
          <meshPhysicalMaterial
            ref={(el) => (materials.current[i] = el)}
            color="#1e293b"
            roughness={0.22}
            metalness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.1}
            envMapIntensity={1.2}
            transparent
          />
        </mesh>
      ))}
    </group>
  )
}

export default function TechScene({ icons, targetRef, onActive, reduced = false }) {
  const wrapper = useRef(null)
  const envRef = useRef(null)
  const [visible, setVisible] = useState(true)
  const [quality, setQuality] = useState(1)

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    io.observe(wrapper.current)
    return () => {
      io.disconnect()
      envRef.current?.dispose()
    }
  }, [])

  return (
    <div ref={wrapper} className="tech-scene" aria-hidden="true">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        // r3f sets pointer-events: auto on its container; disable it to let the hover through
        style={{ pointerEvents: 'none' }}
        camera={{ position: [0, 3.2, 10], fov: 30 }}
        dpr={dprRange(1.5, quality)}
        gl={{ antialias: true, alpha: true }}
        onCreated={(state) => {
          state.camera.lookAt(0, -0.2, 0)
          envRef.current = setupStudio(state)
        }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[-4, 6, 8]} intensity={1.6} />
        <Ring
          icons={icons}
          targetRef={targetRef}
          onActive={onActive}
          reduced={reduced}
          quality={quality}
          onQuality={setQuality}
        />
      </Canvas>
    </div>
  )
}
