/*
  TECHSCENE — the technology icons as real 3D objects.

  - Each icon is extruded from its SVG (SVGLoader + ExtrudeGeometry), with a bevel,
    in a glossy varnished material that reflects a studio environment (RoomEnvironment).
  - One canvas laid over the grid: an orthographic camera makes 1 unit = 1 pixel,
    so each icon is placed at the center of its HTML cell (measured with ResizeObserver).
  - Idle: the icons float and tilt toward the mouse.
    Hover over the cell: full turn, brand color, lifts and grows.
  - Rendering pauses when the grid is off screen.
*/
import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const { damp } = THREE.MathUtils
const ICON_SIZE = 60 // largeur max de l'icône, en pixels
const DEPTH = 16 // épaisseur, en pixels

function buildGeometry(icon) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${icon.viewBox}">${icon.paths
    .map((d) => `<path d="${d}"/>`)
    .join('')}</svg>`
  const data = new SVGLoader().parse(svg)
  const shapes = data.paths.flatMap((p) => SVGLoader.createShapes(p))
  const [, , vw, vh] = icon.viewBox.split(/[\s,]+/).map(Number)
  const s = ICON_SIZE / Math.max(vw, vh)

  const geo = new THREE.ExtrudeGeometry(shapes, {
    depth: DEPTH / s,
    bevelEnabled: true,
    bevelThickness: 1.6 / s,
    bevelSize: 0.9 / s,
    bevelSegments: 4,
    curveSegments: 14,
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

function TechMesh({ icon, index, posRef, hoverRef, pointer, reduced }) {
  const mesh = useRef()
  const material = useRef()
  const geometry = useMemo(() => buildGeometry(icon), [icon])
  useEffect(() => () => geometry.dispose(), [geometry])

  const colors = useMemo(
    () => ({ base: new THREE.Color('#1e293b'), brand: new THREE.Color(icon.brand) }),
    [icon.brand]
  )
  const state = useRef({ hover: 0, spin: 0, wasHovered: false })

  useFrame((three, delta) => {
    const p = posRef.current[index]
    const m = mesh.current
    if (!p || !m) return
    const s = state.current
    const hovered = hoverRef.current === index

    // A full turn each time the hover starts
    if (hovered && !s.wasHovered) s.spin += Math.PI * 2
    s.wasHovered = hovered
    s.hover = damp(s.hover, hovered ? 1 : 0, 7, delta)

    const t = reduced ? 0 : three.clock.elapsedTime
    const bob = Math.sin(t * 1.1 + index * 0.9) * 3

    m.position.set(p.x, p.y + bob + s.hover * 8, s.hover * 40)
    m.rotation.y = damp(m.rotation.y, s.spin - 0.22 + pointer.current.x * 0.28 + Math.sin(t * 0.5 + index) * 0.14, 5, delta)
    m.rotation.x = damp(m.rotation.x, 0.22 - pointer.current.y * 0.18, 5, delta)
    m.scale.setScalar(1 + s.hover * 0.3)

    material.current.color.lerpColors(colors.base, colors.brand, s.hover)
    material.current.emissive.copy(colors.brand).multiplyScalar(s.hover * 0.12)
  })

  return (
    <mesh ref={mesh} geometry={geometry}>
      <meshPhysicalMaterial
        ref={material}
        color="#1e293b"
        roughness={0.24}
        metalness={0.2}
        clearcoat={1}
        clearcoatRoughness={0.12}
        envMapIntensity={1.15}
      />
    </mesh>
  )
}

export default function TechScene({ icons, listRef, hoverRef, reduced = false }) {
  const wrapper = useRef(null)
  const posRef = useRef([])
  const pointer = useRef({ x: 0, y: 0 })
  const [visible, setVisible] = useState(true)
  const envRef = useRef(null)
  useEffect(() => () => envRef.current?.dispose(), [])

  // Center of each cell's icon, in pixels relative to the center of the canvas
  useEffect(() => {
    const list = listRef.current
    const measure = () => {
      const box = wrapper.current.getBoundingClientRect()
      posRef.current = [...list.querySelectorAll('[data-tech-anchor]')].map((el) => {
        const r = el.getBoundingClientRect()
        return {
          x: r.left + r.width / 2 - (box.left + box.width / 2),
          y: -(r.top + r.height / 2 - (box.top + box.height / 2)),
        }
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(list)
    // The 3D icons replace the flat icons
    list.classList.add('is-3d')
    return () => {
      ro.disconnect()
      list.classList.remove('is-3d')
    }
  }, [listRef])

  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    io.observe(wrapper.current)
    return () => {
      window.removeEventListener('pointermove', onMove)
      io.disconnect()
    }
  }, [])

  return (
    <div ref={wrapper} className="tech-scene" aria-hidden="true">
      <Canvas
        orthographic
        // r3f met pointer-events: auto sur son conteneur : on le coupe pour laisser passer le survol
        style={{ pointerEvents: 'none' }}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 0, 600], zoom: 1, near: 1, far: 2000 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        onCreated={(state) => {
          envRef.current = setupStudio(state)
        }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[-300, 400, 500]} intensity={1.6} />
        {icons.map((icon, i) => (
          <TechMesh
            key={icon.id}
            icon={icon}
            index={i}
            posRef={posRef}
            hoverRef={hoverRef}
            pointer={pointer}
            reduced={reduced}
          />
        ))}
      </Canvas>
    </div>
  )
}
