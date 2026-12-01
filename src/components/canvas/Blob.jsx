/*
  BLOB — interactive pastel 3D shape (content of a "blob" view, see lib/views.js).

  Draws in the shared canvas (Stage) or in a local canvas (LocalView):
  its dimensions come from the `view` object (rect, vw, vh), not from the canvas.
  - follows the mouse and is attracted when the cursor gets close
  - on hover: bulges toward the cursor, deforms more, turns faster, "grab" cursor
  - on click / tap: "jump", wave across the surface, color shift, half-turn
  Nothing is computed while the view is off screen.
*/
import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from '../../lib/gsap'
import { siteReady } from '../../lib/loading'
import { blobVertex, blobFragment, glowVertex, glowFragment } from './shaders'

const { damp, clamp, smoothstep } = THREE.MathUtils

// Shared pointer (pixel coordinates + click counter)
const pointer = { cx: -9999, cy: -9999, seen: false, clicks: 0, clickX: 0, clickY: 0 }
let listeners = 0
const onMove = (e) => {
  pointer.cx = e.clientX
  pointer.cy = e.clientY
  pointer.seen = e.pointerType === 'mouse'
}
const onDown = (e) => {
  pointer.cx = e.clientX
  pointer.cy = e.clientY
  pointer.clickX = e.clientX
  pointer.clickY = e.clientY
  pointer.clicks++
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

export default function Blob({ view, mode = 'fill', shift = 0, seed = 0, reduced = false }) {
  const group = useRef()
  const mesh = useRef()
  const material = useRef()
  const glowMaterial = useRef()
  const id = useMemo(() => Symbol('orb'), [])
  // Fixed at mount: no geometry rebuilt if the window is resized
  const [mobile] = useState(() => window.innerWidth < 768)
  const detail = mobile ? 20 : mode === 'hero' ? 40 : 26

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
    if (listeners++ === 0) {
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerdown', onDown, { passive: true })
    }
    // The shape appears once the loading screen lifts
    let tween
    let alive = true
    siteReady.then(() => {
      if (alive) tween = gsap.to(state.current, { intro: 1, duration: reduced ? 0 : 2, ease: 'expo.out' })
    })
    return () => {
      alive = false
      tween?.kill()
      setHovered(id, false)
      if (--listeners === 0) {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerdown', onDown)
      }
    }
  }, [reduced, id])

  useFrame((three, delta) => {
    if (!view.visible) return
    const s = state.current
    const g = group.current
    const t = reduced ? 0 : three.clock.elapsedTime
    const vw = view.vw
    const vh = view.vh

    // Pointer → world coordinates (plane z = 0)
    const rect = view.rect
    const mx = ((pointer.cx - rect.left) / rect.width) * 2 - 1
    const my = -(((pointer.cy - rect.top) / rect.height) * 2 - 1)
    const wx = (mx * vw) / 2
    const wy = (my * vh) / 2

    const speed = clamp((Math.hypot(mx - s.prevX, my - s.prevY) / Math.max(delta, 0.001)) * 0.08, 0, 1)
    s.prevX = mx
    s.prevY = my
    s.speed = damp(s.speed, speed, 3, delta)
    s.x = damp(s.x, clamp(mx, -1.5, 1.5), 3, delta)
    s.y = damp(s.y, clamp(my, -1.5, 1.5), 3, delta)

    // Base position and size
    let baseX, baseY, radius
    if (mode === 'hero') {
      // Portrait screens (phone, tablet): smaller shape, in the top-right corner, above the title
      const portrait = vw < vh
      // Landscape: the size also depends on the width so the shape doesn't cover the title on medium screens
      radius = portrait ? Math.min(vw * 0.24, vh * 0.12) : Math.min(vh * 0.25, vw * 0.15)
      baseX = (portrait ? vw * 0.26 : vw * 0.3) + Math.sin(t * 0.22) * vw * 0.02
      baseY =
        (portrait ? vh * 0.25 : vh * 0.02) +
        Math.cos(t * 0.17) * vh * 0.03 +
        clamp(window.scrollY / window.innerHeight, 0, 1) * 0.6
    } else {
      // The anchor is twice as large as the shape (see .orb-scene):
      // the shape takes up the central half and has room to move and swell without being cut
      radius = Math.min(vw, vh) * 0.15
      baseX = Math.sin(t * 0.32 + seed) * vw * 0.04
      baseY = Math.cos(t * 0.24 + seed * 1.7) * vh * 0.035
    }

    // Distance from the cursor to the shape → hover
    // Without a mouse (touch, or no movement yet): no attraction toward a cursor
    const dx = pointer.seen ? wx - g.position.x : 0
    const dy = pointer.seen ? wy - g.position.y : 0
    // No mouse: the cursor is considered infinitely far away (neither hover nor bulge)
    const dist = pointer.seen ? Math.hypot(dx, dy) : Infinity
    const r = g.scale.x > 0.01 ? g.scale.x : radius
    const near = smoothstep(dist, r * 2.6, r * 0.9) // 0 far away → 1 on the shape
    const inside = dist < r * 1.05
    s.hover = damp(s.hover, inside ? 1 : 0, 6, delta)
    if (inside !== s.isHover) {
      s.isHover = inside
      setHovered(id, inside)
    }

    // Click on the shape → "jump"
    if (pointer.clicks !== s.clicks && pointer.seen) {
      s.clicks = pointer.clicks
      const cx = ((pointer.clickX - rect.left) / rect.width) * 2 - 1
      const cy = -(((pointer.clickY - rect.top) / rect.height) * 2 - 1)
      const cd = Math.hypot((cx * vw) / 2 - g.position.x, (cy * vh) / 2 - g.position.y)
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
    let offX = clamp(dx * (follow + pull), -maxOffset, maxOffset)
    let offY = clamp(dy * (follow + pull), -maxOffset, maxOffset)
    // Home page without a mouse (mobile, or before the first movement): resting position
    // slightly up-left, the one the home composition was tuned with
    if (!pointer.seen && mode === 'hero') {
      offX = -maxOffset
      offY = maxOffset
    }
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
