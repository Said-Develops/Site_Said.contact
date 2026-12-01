/*
  RING — vitrine 3D des technologies (contenu d'une vue « ring », voir lib/views.js).

  - Icônes extrudées depuis leur SVG (SVGLoader + ExtrudeGeometry), biseautées,
    matière laquée qui reflète un éclairage de studio (RoomEnvironment).
  - Anneau elliptique vu légèrement de dessus, qui tourne lentement (plus vite au scroll).
  - L'icône de devant prend la couleur de sa marque, grossit et avance.
  - Survoler un nom dans la liste (targetRef) fait tourner l'anneau pour l'amener devant.
  - onActive(index) signale l'icône de devant.
  Rien n'est calculé tant que la vue est hors de l'écran.
*/
import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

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
  // En SVG l'axe Y pointe vers le bas : on inverse Y (et Z, pour garder les faces dans le bon sens)
  geo.scale(s, -s, -s)
  geo.computeVertexNormals()
  return geo
}

// Éclairage de studio (reflets sur la laque), attaché à la scène de cette vue
function attachStudio(gl, scene) {
  const pmrem = new THREE.PMREMGenerator(gl)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = env
  pmrem.dispose()
  return () => {
    scene.environment = null
    env.dispose()
  }
}

// Plus petit écart angulaire entre deux angles
function angleDelta(a, b) {
  return ((((b - a) % TAU) + TAU + Math.PI) % TAU) - Math.PI
}

export default function Ring({ view, icons, targetRef, onActive, reduced = false }) {
  const get = useThree((s) => s.get)
  const group = useRef()
  const meshes = useRef([])
  const materials = useRef([])
  const geometries = useMemo(() => icons.map(buildGeometry), [icons])
  useEffect(() => () => geometries.forEach((g) => g.dispose()), [geometries])

  // Éclairage créé au montage (pendant le chargement), pas au premier affichage
  useEffect(() => {
    const { gl, scene } = get()
    return attachStudio(gl, scene)
  }, [get])

  const colors = useMemo(
    () => ({ base: new THREE.Color('#1e293b'), brands: icons.map((i) => new THREE.Color(i.brand)) }),
    [icons]
  )
  const state = useRef({ rot: 0, lastScroll: window.scrollY, active: -1 })
  const step = TAU / icons.length

  useFrame((three, delta) => {
    const s = state.current
    if (!view.visible) {
      s.lastScroll = window.scrollY
      return
    }
    const t = reduced ? 0 : three.clock.elapsedTime

    // Rotation : vers l'icône survolée, ou lente toute seule + accélération au scroll
    const target = targetRef.current
    if (target >= 0) {
      const wanted = -target * step
      s.rot += angleDelta(s.rot, wanted) * (1 - Math.exp(-6 * delta))
    } else if (!reduced) {
      const scrollDelta = window.scrollY - s.lastScroll
      s.rot -= delta * 0.18 + scrollDelta * 0.0025
    }
    s.lastScroll = window.scrollY

    // Échelle de l'anneau selon la largeur disponible (mobile)
    const fit = Math.min(1, view.aspect / 1.9)
    group.current.scale.setScalar(fit)
    // Sur écran étroit, l'anneau rétrécit plus que les icônes pour qu'elles restent lisibles
    const iconBoost = 1 / Math.sqrt(fit)

    let best = 0
    let bestFront = -2
    icons.forEach((icon, i) => {
      const m = meshes.current[i]
      if (!m) return
      const a = i * step + s.rot
      const front = Math.cos(a) // 1 = devant, -1 = derrière
      const k = smoothstep(front, 0.93, 1) // 1 seulement pour l'icône de devant (ses voisines restent neutres)

      m.position.set(Math.sin(a) * RADIUS_X, Math.sin(t * 1.2 + i) * 0.06 + k * 0.2, Math.cos(a) * RADIUS_Z)
      m.scale.setScalar((0.62 + (front + 1) * 0.1 + k * 0.75) * iconBoost)
      // Chaque icône fait face à la caméra avec un léger balancement ; celle de devant ondule un peu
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
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[-4, 6, 8]} intensity={1.6} />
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
    </>
  )
}
