/*
  SCENE — le canvas WebGL fixé derrière tout le site.

  Chargé en différé (React.lazy) : three.js n'alourdit pas le premier affichage.
  Contient :
  - le blob irisé qui suit la souris et se déplace avec le scroll
  - un champ de particules en parallaxe
  - l'image de projet qui suit le curseur dans la section Projets
*/
import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from '../../lib/gsap'
import { store } from '../../lib/store'
import { projects } from '../../data/projects'
import {
  blobVertex,
  blobFragment,
  glowVertex,
  glowFragment,
  particlesVertex,
  particlesFragment,
  planeVertex,
  planeFragment,
} from './shaders'

const { damp, clamp } = THREE.MathUtils

function usePointerTracking() {
  useEffect(() => {
    const onMove = (e) => {
      store.mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      store.mouse.y = -((e.clientY / window.innerHeight) * 2 - 1)
      store.pointer.x = e.clientX
      store.pointer.y = e.clientY
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
}

/* ---------------------------------- BLOB ---------------------------------- */

function Blob({ reduced, detail }) {
  const group = useRef()
  const mesh = useRef()
  const material = useRef()
  const glowMaterial = useRef()
  const { viewport, size } = useThree()

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDistort: { value: 0.3 },
      uFrequency: { value: 0.85 },
      uMouse: { value: new THREE.Vector2() },
      uOpacity: { value: 0 },
      uHue: { value: 0 },
    }),
    []
  )
  const glowUniforms = useMemo(
    () => ({ uOpacity: { value: 0 }, uColor: { value: new THREE.Color('#5b45ff') } }),
    []
  )

  const state = useRef({ x: 0, y: 0, prevX: 0, prevY: 0, speed: 0, intro: 0 })

  useEffect(() => {
    // Apparition du blob au chargement
    const s = state.current
    gsap.to(s, { intro: 1, duration: reduced ? 0 : 2.4, delay: reduced ? 0 : 0.6, ease: 'expo.out' })
  }, [reduced])

  useFrame((three, delta) => {
    const s = state.current
    const g = group.current
    const t = reduced ? 8 : three.clock.elapsedTime

    // Vitesse de la souris → plus de distorsion quand on bouge vite
    const dx = store.mouse.x - s.prevX
    const dy = store.mouse.y - s.prevY
    s.prevX = store.mouse.x
    s.prevY = store.mouse.y
    const speed = clamp(Math.hypot(dx, dy) / Math.max(delta, 0.001) * 0.12, 0, 1)
    s.speed = damp(s.speed, speed, 3, delta)
    s.x = damp(s.x, store.mouse.x, 2.5, delta)
    s.y = damp(s.y, store.mouse.y, 2.5, delta)

    // Progression du scroll
    const vh = window.innerHeight
    const scrollY = window.scrollY
    const heroProgress = clamp(scrollY / vh, 0, 1)
    const maxScroll = Math.max(document.documentElement.scrollHeight - vh, 1)
    const pageProgress = scrollY / maxScroll

    const mobile = size.width < 768
    const radius = mobile ? viewport.width * 0.42 : viewport.height * 0.29
    const baseX = mobile ? 0 : viewport.width * 0.2
    const baseY = mobile ? viewport.height * 0.12 : viewport.height * 0.02

    const targetX = baseX + heroProgress * viewport.width * (mobile ? 0.25 : 0.2) + s.x * 0.15
    const targetY = baseY + heroProgress * viewport.height * 0.1 + s.y * 0.1
    g.position.x = damp(g.position.x, targetX, 3, delta)
    g.position.y = damp(g.position.y, targetY, 3, delta)

    const scale = radius * (1 - heroProgress * 0.15) * (0.6 + 0.4 * s.intro)
    g.scale.setScalar(damp(g.scale.x || 0.001, scale, 4, delta))

    mesh.current.rotation.y += delta * (reduced ? 0 : 0.06)
    mesh.current.rotation.x = damp(mesh.current.rotation.x, -s.y * 0.35, 2, delta)
    mesh.current.rotation.z = damp(mesh.current.rotation.z, s.x * 0.25, 2, delta)

    // Les uniforms sont modifiés via la ref du material (même objet que `uniforms`)
    const u = material.current.uniforms
    u.uTime.value = t
    u.uMouse.value.set(s.x, s.y)
    u.uDistort.value = 0.17 + s.speed * 0.22
    u.uHue.value = pageProgress * 0.6
    const opacity = (1 - heroProgress * 0.8) * s.intro
    u.uOpacity.value = opacity
    glowMaterial.current.uniforms.uOpacity.value = opacity * 0.55
  })

  return (
    <group ref={group} scale={0.001}>
      <mesh position={[0, 0, -0.6]} scale={4.2}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial
          ref={glowMaterial}
          vertexShader={glowVertex}
          fragmentShader={glowFragment}
          uniforms={glowUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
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
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

/* -------------------------------- PARTICLES ------------------------------- */

function createParticlesGeometry(count) {
  const positions = new Float32Array(count * 3)
  const randoms = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 12
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8
    positions[i * 3 + 2] = -Math.random() * 5 + 1.5
    randoms[i] = Math.random()
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  g.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 1))
  return g
}

function Particles({ count, reduced }) {
  const { gl } = useThree()
  const material = useRef()
  const geometry = useMemo(() => createParticlesGeometry(count), [count])
  useEffect(() => () => geometry.dispose(), [geometry])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      uSize: { value: 22 },
      uScroll: { value: 0 },
      uOpacity: { value: 0 },
    }),
    [gl]
  )

  useFrame((three, delta) => {
    const u = material.current.uniforms
    u.uTime.value = reduced ? 0 : three.clock.elapsedTime
    u.uScroll.value = window.scrollY / window.innerHeight
    u.uOpacity.value = damp(u.uOpacity.value, 0.75, 1.2, delta)
  })

  return (
    <points geometry={geometry}>
      <shaderMaterial
        ref={material}
        vertexShader={particlesVertex}
        fragmentShader={particlesFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ------------------------------ PROJECT PLANE ----------------------------- */

const PLANE_DEPTH = 1

function ProjectPlane() {
  const mesh = useRef()
  const material = useRef()
  const { camera, size, viewport } = useThree()

  const textures = useMemo(() => {
    const loader = new THREE.TextureLoader()
    return projects.map((p) => {
      const tex = loader.load(p.image, (t) => {
        t.userData.aspect = t.image.width / t.image.height
      })
      tex.userData.aspect = 1.5
      tex.minFilter = THREE.LinearFilter
      tex.generateMipmaps = false
      return tex
    })
  }, [])

  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures])

  const uniforms = useMemo(
    () => ({
      uTexture: { value: textures[0] },
      uAlpha: { value: 0 },
      uVelocity: { value: new THREE.Vector2() },
      uImageAspect: { value: 1.5 },
      uPlaneAspect: { value: 1.4 },
    }),
    [textures]
  )

  const state = useRef({ x: 0, y: 0, vx: 0, vy: 0, alpha: 0, index: -1 })

  useFrame((_, delta) => {
    const s = state.current
    const vp = viewport.getCurrentViewport(camera, [0, 0, PLANE_DEPTH])

    // Taille de l'image en pixels → unités 3D
    const pxW = clamp(size.width * 0.24, 260, 420)
    const pxH = pxW / 1.4
    mesh.current.scale.set((pxW / size.width) * vp.width, (pxH / size.height) * vp.height, 1)

    const tx = (store.pointer.x / size.width - 0.5) * vp.width
    const ty = -(store.pointer.y / size.height - 0.5) * vp.height

    const u = material.current.uniforms
    const index = store.projectIndex
    if (index >= 0 && (index !== s.index || u.uImageAspect.value !== textures[index].userData.aspect)) {
      u.uTexture.value = textures[index]
      u.uImageAspect.value = textures[index].userData.aspect
      s.index = index
    }

    // Si l'image était invisible, elle apparaît directement sous le curseur
    if (s.alpha < 0.01) {
      s.x = tx
      s.y = ty
    }
    const nx = damp(s.x, tx, 7, delta)
    const ny = damp(s.y, ty, 7, delta)
    const vx = (nx - s.x) / Math.max(delta, 0.001)
    const vy = (ny - s.y) / Math.max(delta, 0.001)
    s.x = nx
    s.y = ny
    s.vx = damp(s.vx, clamp(vx * 0.35, -1.5, 1.5), 8, delta)
    s.vy = damp(s.vy, clamp(vy * 0.35, -1.5, 1.5), 8, delta)

    s.alpha = damp(s.alpha, index >= 0 ? 1 : 0, 6, delta)
    mesh.current.position.set(s.x, s.y, PLANE_DEPTH)
    mesh.current.visible = s.alpha > 0.005
    mesh.current.rotation.z = s.vx * 0.04

    u.uAlpha.value = s.alpha
    u.uVelocity.value.set(s.vx, s.vy)
    u.uPlaneAspect.value = pxW / pxH
  })

  return (
    <mesh ref={mesh} renderOrder={10} visible={false}>
      <planeGeometry args={[1, 1, 24, 24]} />
      <shaderMaterial
        ref={material}
        vertexShader={planeVertex}
        fragmentShader={planeFragment}
        uniforms={uniforms}
        transparent
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  )
}

/* ---------------------------------- CANVAS --------------------------------- */

export default function Scene({ reduced = false, touch = false }) {
  usePointerTracking()
  const mobile = typeof window !== 'undefined' && window.innerWidth < 768

  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 35 }}
        dpr={[1, mobile ? 1.5 : 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <Particles count={mobile ? 500 : 1400} reduced={reduced} />
        <Blob reduced={reduced} detail={mobile ? 24 : 48} />
        {!touch && <ProjectPlane />}
      </Canvas>
    </div>
  )
}
