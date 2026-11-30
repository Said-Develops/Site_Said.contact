/*
  SCENE — forme 3D pastel de l'accueil.

  Chargée en différé (React.lazy) : three.js n'alourdit pas le premier affichage.
  La forme suit doucement la souris, se déforme un peu plus quand on la bouge vite,
  et s'efface quand on quitte l'accueil (le rendu se met alors en pause).
*/
import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from '../../lib/gsap'
import { blobVertex, blobFragment, glowVertex, glowFragment } from './shaders'

const { damp, clamp } = THREE.MathUtils

// Position de la souris normalisée (-1 → 1), partagée avec useFrame sans re-render
function usePointer() {
  const pointer = useRef({ x: 0, y: 0 })
  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
  return pointer
}

function Blob({ reduced, detail, pointer, mode, shift, seed }) {
  const group = useRef()
  const mesh = useRef()
  const material = useRef()
  const glowMaterial = useRef()
  const { viewport, size } = useThree()

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDistort: { value: 0.2 },
      uFrequency: { value: 0.9 },
      uMouse: { value: new THREE.Vector2() },
      uOpacity: { value: 0 },
      uShift: { value: shift },
    }),
    [shift]
  )
  const glowUniforms = useMemo(
    () => ({ uOpacity: { value: 0 }, uColor: { value: new THREE.Color('#c4b5fd') } }),
    []
  )

  const state = useRef({ x: 0, y: 0, prevX: 0, prevY: 0, speed: 0, intro: 0 })

  useEffect(() => {
    gsap.to(state.current, { intro: 1, duration: reduced ? 0 : 2, delay: reduced ? 0 : 0.3, ease: 'expo.out' })
  }, [reduced])

  useFrame((three, delta) => {
    const s = state.current
    const p = pointer.current

    const speed = clamp((Math.hypot(p.x - s.prevX, p.y - s.prevY) / Math.max(delta, 0.001)) * 0.1, 0, 1)
    s.prevX = p.x
    s.prevY = p.y
    s.speed = damp(s.speed, speed, 3, delta)
    s.x = damp(s.x, p.x, 2, delta)
    s.y = damp(s.y, p.y, 2, delta)

    const g = group.current
    const mobile = size.width < 768
    if (mode === 'hero') {
      // Accueil : la forme flotte à droite et remonte un peu au scroll
      const radius = mobile ? viewport.width * 0.36 : viewport.height * 0.25
      const baseX = mobile ? viewport.width * 0.18 : viewport.width * 0.26
      const baseY = mobile ? viewport.height * 0.22 : viewport.height * 0.02
      const scroll = clamp(window.scrollY / window.innerHeight, 0, 1)
      const t = reduced ? 0 : three.clock.elapsedTime
      const wanderX = Math.sin(t * 0.22) * viewport.width * 0.02
      const wanderY = Math.cos(t * 0.17) * viewport.height * 0.03
      g.position.x = damp(g.position.x, baseX + wanderX + s.x * 0.12, 2.5, delta)
      g.position.y = damp(g.position.y, baseY + wanderY + s.y * 0.08 + scroll * 0.6, 2.5, delta)
      g.scale.setScalar(radius * (0.7 + 0.3 * s.intro))
    } else {
      // Sections : la forme remplit son cadre et suit à peine la souris
      const radius = Math.min(viewport.width, viewport.height) * 0.3
      // Petite balade lente (courbe de Lissajous), propre à chaque forme via seed
      const t = reduced ? 0 : three.clock.elapsedTime
      const wanderX = Math.sin(t * 0.32 + seed) * viewport.width * 0.08
      const wanderY = Math.cos(t * 0.24 + seed * 1.7) * viewport.height * 0.07
      g.position.x = damp(g.position.x, wanderX + s.x * 0.06, 2.5, delta)
      g.position.y = damp(g.position.y, wanderY + s.y * 0.06, 2.5, delta)
      g.scale.setScalar(radius * (0.7 + 0.3 * s.intro))
    }

    if (!reduced) mesh.current.rotation.y += delta * 0.05
    mesh.current.rotation.x = damp(mesh.current.rotation.x, -s.y * 0.3, 2, delta)
    mesh.current.rotation.z = damp(mesh.current.rotation.z, s.x * 0.2, 2, delta)

    const u = material.current.uniforms
    u.uTime.value = (reduced ? 6 : three.clock.elapsedTime) + seed
    u.uMouse.value.set(s.x, s.y)
    u.uDistort.value = 0.16 + s.speed * 0.14
    u.uOpacity.value = s.intro * (mobile && mode === 'hero' ? 0.75 : 1)
    glowMaterial.current.uniforms.uOpacity.value = s.intro * 0.45
  })

  return (
    <group ref={group} scale={0.001}>
      <mesh position={[0, 0, -0.8]} scale={4}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial
          ref={glowMaterial}
          vertexShader={glowVertex}
          fragmentShader={glowFragment}
          uniforms={glowUniforms}
          transparent
          depthWrite={false}
        />
      </mesh>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1, detail]} />
        <shaderMaterial
          ref={material}
          vertexShader={blobVertex}
          fragmentShader={blobFragment}
          uniforms={uniforms}
          transparent
        />
      </mesh>
    </group>
  )
}

export default function Scene({ reduced = false, mode = 'hero', shift = 0, seed = 0 }) {
  const wrapper = useRef(null)
  const pointer = usePointer()
  const [visible, setVisible] = useState(true)
  const [mobile] = useState(() => window.innerWidth < 768)

  // Pause du rendu quand la forme n'est plus à l'écran
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(wrapper.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={wrapper} className={mode === 'hero' ? 'hero-scene' : 'orb-scene'} aria-hidden="true">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        style={{ pointerEvents: 'none' }}
        camera={{ position: [0, 0, 5], fov: 35 }}
        dpr={[1, mobile ? 1.5 : 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Blob
          reduced={reduced}
          detail={mobile ? 24 : mode === 'hero' ? 48 : 32}
          pointer={pointer}
          mode={mode}
          shift={shift}
          seed={seed}
        />
      </Canvas>
    </div>
  )
}
