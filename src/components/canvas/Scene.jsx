/*
  SCENE — pastel 3D shape (home page and sections).

  Loaded lazily (React.lazy): three.js doesn't weigh on the first paint.
  The shape is interactive:
  - it follows the mouse clearly and is attracted when the cursor gets close
  - on hover it bulges toward the cursor, deforms more, turns faster
    and the cursor changes to "grab"
  - on click (or tap) it "jumps": it swells, a wave runs across its surface
    and its color shifts
  Rendering pauses when the shape is off screen.
  The canvas does not intercept the mouse: hit detection is computed here,
  so the page behind it stays clickable.
*/
import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from '../../lib/gsap'
import { blobVertex, blobFragment, glowVertex, glowFragment } from './shaders'
import { useAdaptiveQuality, dprRange } from './useAdaptiveDpr'

const { damp, clamp, smoothstep } = THREE.MathUtils

// Shared pointer (pixel coordinates + click counter)
const pointer = { cx: -9999, cy: -9999, clicks: 0, clickX: 0, clickY: 0 }
let listeners = 0
const onMove = (e) => {
  pointer.cx = e.clientX
  pointer.cy = e.clientY
}
const onDown = (e) => {
  pointer.cx = e.clientX
  pointer.cy = e.clientY
  pointer.clickX = e.clientX
  pointer.clickY = e.clientY
  pointer.clicks++
}
function usePointerListeners() {
  useEffect(() => {
    if (listeners++ === 0) {
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerdown', onDown, { passive: true })
    }
    return () => {
      if (--listeners === 0) {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerdown', onDown)
      }
    }
  }, [])
}

// "grab" cursor while at least one shape is hovered
const hovered = new Set()
function setHovered(id, on) {
  if (on) hovered.add(id)
  else hovered.delete(id)
  document.documentElement.classList.toggle('orb-hot', hovered.size > 0)
}

const tmpQuat = new THREE.Quaternion()
const tmpDir = new THREE.Vector3()

function Blob({ reduced, detail, mode, shift, seed, rectRef, quality, onQuality }) {
  useAdaptiveQuality(quality, onQuality)
  const group = useRef()
  const mesh = useRef()
  const material = useRef()
  const glowMaterial = useRef()
  const { viewport, size } = useThree()
  const id = useMemo(() => Symbol('orb'), [])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDistort: { value: 0.2 },
      uFrequency: { value: 0.9 },
      uMouse: { value: new THREE.Vector2() },
      uOpacity: { value: 0 },
      uShift: { value: shift },
      uPokeDir: { value: new THREE.Vector3(0, 0, 1) },
      uPoke: { value: 0 },
      uRipple: { value: 0 },
    }),
    [shift]
  )
  const glowUniforms = useMemo(
    () => ({ uOpacity: { value: 0 }, uColor: { value: new THREE.Color('#c4b5fd') } }),
    []
  )

  const state = useRef({
    x: 0, y: 0, prevX: 0, prevY: 0, speed: 0, intro: 0,
    hover: 0, pop: 0, spin: 0, spinCur: 0, clicks: 0, isHover: false,
  })

  useEffect(() => {
    gsap.to(state.current, { intro: 1, duration: reduced ? 0 : 2, delay: reduced ? 0 : 0.3, ease: 'expo.out' })
    return () => setHovered(id, false)
  }, [reduced, id])

  useFrame((three, delta) => {
    const s = state.current
    const g = group.current
    const t = reduced ? 0 : three.clock.elapsedTime

    // Pointer → world coordinates (plane z = 0)
    // (cached rectangle: no layout measurement on every frame)
    const rect = rectRef.current
    const mx = ((pointer.cx - rect.left) / rect.width) * 2 - 1
    const my = -(((pointer.cy - rect.top) / rect.height) * 2 - 1)
    const wx = (mx * viewport.width) / 2
    const wy = (my * viewport.height) / 2

    const speed = clamp((Math.hypot(mx - s.prevX, my - s.prevY) / Math.max(delta, 0.001)) * 0.08, 0, 1)
    s.prevX = mx
    s.prevY = my
    s.speed = damp(s.speed, speed, 3, delta)
    s.x = damp(s.x, clamp(mx, -1.5, 1.5), 3, delta)
    s.y = damp(s.y, clamp(my, -1.5, 1.5), 3, delta)

    // Base position and size
    const mobile = size.width < 768
    let baseX, baseY, radius
    if (mode === 'hero') {
      // Portrait screens (phone, tablet): smaller shape, in the top-right corner, above the title
      const portrait = viewport.width < viewport.height
      // Landscape: the size also depends on the width so the shape doesn't cover the title on medium screens
      radius = portrait
        ? Math.min(viewport.width * 0.24, viewport.height * 0.12)
        : Math.min(viewport.height * 0.25, viewport.width * 0.15)
      baseX = (portrait ? viewport.width * 0.26 : viewport.width * 0.3) + Math.sin(t * 0.22) * viewport.width * 0.02
      baseY =
        (portrait ? viewport.height * 0.25 : viewport.height * 0.02) +
        Math.cos(t * 0.17) * viewport.height * 0.03 +
        clamp(window.scrollY / window.innerHeight, 0, 1) * 0.6
    } else {
      // The canvas is twice as large as the shape (see .orb-scene):
      // the shape takes up the central half and has room to move and swell without being cut
      radius = Math.min(viewport.width, viewport.height) * 0.15
      baseX = Math.sin(t * 0.32 + seed) * viewport.width * 0.04
      baseY = Math.cos(t * 0.24 + seed * 1.7) * viewport.height * 0.035
    }

    // Distance from the cursor to the shape → hover
    const dx = wx - g.position.x
    const dy = wy - g.position.y
    const dist = Math.hypot(dx, dy)
    const r = g.scale.x || radius
    const near = smoothstep(dist, r * 2.6, r * 0.9) // 0 far away → 1 on the shape
    const inside = dist < r * 1.05
    s.hover = damp(s.hover, inside ? 1 : 0, 6, delta)
    if (inside !== s.isHover) {
      s.isHover = inside
      setHovered(id, inside)
    }

    // Click on the shape → "jump"
    if (pointer.clicks !== s.clicks) {
      s.clicks = pointer.clicks
      const cx = ((pointer.clickX - rect.left) / rect.width) * 2 - 1
      const cy = -(((pointer.clickY - rect.top) / rect.height) * 2 - 1)
      const cd = Math.hypot((cx * viewport.width) / 2 - g.position.x, (cy * viewport.height) / 2 - g.position.y)
      if (cd < r * 1.05 && !reduced) {
        s.pop = 1
        s.spin += Math.PI * (0.6 + Math.random() * 0.6) * (Math.random() < 0.5 ? -1 : 1)
      }
    }
    s.pop = damp(s.pop, 0, 2.2, delta)

    // Follows the mouse clearly, and is attracted when the cursor gets close
    const follow = mode === 'hero' ? 0.12 : 0.1
    const pull = near * 0.22
    const maxOffset = r * 0.6
    const offX = clamp(dx * (follow + pull), -maxOffset, maxOffset)
    const offY = clamp(dy * (follow + pull), -maxOffset, maxOffset)
    g.position.x = damp(g.position.x, baseX + offX, 3.5, delta)
    g.position.y = damp(g.position.y, baseY + offY, 3.5, delta)

    // Size: swells on hover, "jump" on click (slight squash and stretch)
    const k = radius * (0.7 + 0.3 * s.intro) * (1 + s.hover * 0.08)
    const jump = Math.sin(s.pop * Math.PI) * 0.22
    g.scale.set(k * (1 + jump), k * (1 + jump * 0.6), k * (1 + jump))

    // Rotation: turns faster on hover, half-turn on each click
    const m = mesh.current
    if (!reduced) m.rotation.y += delta * (0.05 + s.hover * 0.6 + s.speed * 0.4)
    const prevSpin = s.spinCur
    s.spinCur = damp(s.spinCur, s.spin, 4, delta)
    m.rotation.y += s.spinCur - prevSpin
    m.rotation.x = damp(m.rotation.x, -s.y * 0.45, 3, delta)
    m.rotation.z = damp(m.rotation.z, s.x * 0.3, 3, delta)

    // Direction of the cursor in the shape's local space (for the bulge)
    tmpDir.set(dx, dy, r * 1.2).normalize()
    tmpQuat.copy(m.quaternion).invert()
    tmpDir.applyQuaternion(tmpQuat)

    const u = material.current.uniforms
    u.uTime.value = (reduced ? 6 : three.clock.elapsedTime) + seed
    u.uMouse.value.set(s.x, s.y)
    u.uPokeDir.value.lerp(tmpDir, 1 - Math.exp(-10 * delta))
    u.uPoke.value = near * 0.22 + s.hover * 0.12
    u.uRipple.value = s.pop
    u.uDistort.value = 0.16 + s.speed * 0.18 + s.hover * 0.12 + s.pop * 0.25
    u.uShift.value = shift + Math.sin(s.pop * Math.PI) * 0.35
    u.uOpacity.value = s.intro * (mobile && mode === 'hero' ? 0.75 : 1)
    glowMaterial.current.uniforms.uOpacity.value = s.intro * (0.45 + s.hover * 0.35 + s.pop * 0.3)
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
  const [visible, setVisible] = useState(true)
  const [mobile] = useState(() => window.innerWidth < 768)
  const rectRef = useRef({ left: 0, top: 0, width: 1, height: 1 })
  // Max resolution, lowered automatically if the device struggles (see useAdaptiveDpr)
  const maxDpr = mode === 'hero' ? (mobile ? 1.25 : 1.5) : 1.25
  const [quality, setQuality] = useState(1)
  usePointerListeners()

  // The canvas position is measured on scroll and resize only,
  // never inside the render loop (which would force a layout recalculation each frame)
  useEffect(() => {
    const el = wrapper.current
    let raf = 0
    const measure = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      rectRef.current = { left: r.left, top: r.top, width: r.width || 1, height: r.height || 1 }
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const ro = new ResizeObserver(schedule)
    ro.observe(el)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      ro.disconnect()
    }
  }, [])

  // Pause rendering when the shape is no longer on screen
  useEffect(() => {
    // Small margin: rendering resumes just before the shape comes back on screen
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '150px 0px',
    })
    observer.observe(wrapper.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={wrapper} className={mode === 'hero' ? 'hero-scene' : 'orb-scene'} aria-hidden="true">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        style={{ pointerEvents: 'none' }}
        camera={{ position: [0, 0, 5], fov: 35 }}
        // Soft shapes: a moderate resolution is enough and greatly reduces the number of pixels to draw
        dpr={dprRange(maxDpr, quality)}
        gl={{ antialias: mode === 'hero', alpha: true, powerPreference: 'high-performance' }}
      >
        <Blob
          reduced={reduced}
          detail={mobile ? 20 : mode === 'hero' ? 40 : 26}
          mode={mode}
          shift={shift}
          seed={seed}
          rectRef={rectRef}
          quality={quality}
          onQuality={setQuality}
        />
      </Canvas>
    </div>
  )
}
