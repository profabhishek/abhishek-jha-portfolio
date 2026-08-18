import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const CYAN = new THREE.Color('#22D3EE')
const VIOLET = new THREE.Color('#8B5CF6')

/* Soft round sprite so points render as glowing dots, not squares. */
function useDotTexture() {
  return useMemo(() => {
    const size = 64
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = size
    const ctx = canvas.getContext('2d')
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    g.addColorStop(0, 'rgba(255,255,255,1)')
    g.addColorStop(0.35, 'rgba(255,255,255,0.65)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, size, size)
    const tex = new THREE.CanvasTexture(canvas)
    tex.needsUpdate = true
    return tex
  }, [])
}

/**
 * A shell of points on a Fibonacci sphere with a little radial jitter, so it
 * reads as a dense neural cloud rather than a perfect geometric ball.
 */
function PointCloud({ count }) {
  const pointsRef = useRef(null)
  const texture = useDotTexture()

  const { positions, colors, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const seeds = new Float32Array(count)
    const golden = Math.PI * (3 - Math.sqrt(5))
    const color = new THREE.Color()

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = golden * i
      const jitter = 1 + (Math.random() - 0.5) * 0.22
      const r = 1.35 * jitter

      positions[i * 3] = Math.cos(theta) * radiusAtY * r
      positions[i * 3 + 1] = y * r
      positions[i * 3 + 2] = Math.sin(theta) * radiusAtY * r

      color.copy(CYAN).lerp(VIOLET, (y + 1) / 2 + (Math.random() - 0.5) * 0.25)
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b

      seeds[i] = Math.random() * Math.PI * 2
    }
    return { positions, colors, seeds }
  }, [count])

  const basePositions = useMemo(() => positions.slice(), [positions])

  useFrame((state, delta) => {
    const pts = pointsRef.current
    if (!pts) return

    const t = state.clock.elapsedTime
    pts.rotation.y += delta * 0.055
    pts.rotation.x = Math.sin(t * 0.16) * 0.12

    // Gentle breathing so the cloud never looks frozen.
    const arr = pts.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      const s = seeds[i]
      const pulse = 1 + Math.sin(t * 0.6 + s) * 0.025
      arr[i * 3] = basePositions[i * 3] * pulse
      arr[i * 3 + 1] = basePositions[i * 3 + 1] * pulse
      arr[i * 3 + 2] = basePositions[i * 3 + 2] * pulse
    }
    pts.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={texture}
        size={0.035}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.95}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/**
 * Parent group that eases a few degrees of tilt toward the pointer. Keeping
 * this separate from the spin means the two never fight each other.
 */
function PointerLean({ children, enabled, pointer }) {
  const group = useRef(null)
  useFrame((_, delta) => {
    const g = group.current
    if (!g) return
    const targetY = enabled ? pointer.current.x * 0.34 : 0
    const targetX = enabled ? -pointer.current.y * 0.2 : 0
    const k = 1 - Math.pow(0.001, delta) // frame-rate independent easing
    g.rotation.y += (targetY - g.rotation.y) * k
    g.rotation.x += (targetX - g.rotation.x) * k
  })
  return <group ref={group}>{children}</group>
}

/* Thin wireframe core, counter-rotating, for depth. */
function Core() {
  const ref = useRef(null)
  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.y -= delta * 0.09
    ref.current.rotation.x += delta * 0.035
  })
  return (
    <mesh ref={ref} scale={0.78}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial
        color="#5B7CFA"
        wireframe
        transparent
        opacity={0.12}
        depthWrite={false}
      />
    </mesh>
  )
}

export default function ParticleField({ tier = 'high' }) {
  const count = tier === 'high' ? 3200 : 1200
  const interactive = tier === 'high'

  // Tracked on window rather than through R3F events, because the canvas sits
  // behind the hero copy with pointer-events disabled.
  const pointer = useRef({ x: 0, y: 0 })
  useEffect(() => {
    if (!interactive) return undefined
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [interactive])

  return (
    <Canvas
      dpr={[1, tier === 'high' ? 1.75 : 1.25]}
      camera={{ position: [0, 0, 3.6], fov: 52 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
    >
      <Suspense fallback={null}>
        <PointerLean enabled={interactive} pointer={pointer}>
          <PointCloud count={count} />
          <Core />
        </PointerLean>
      </Suspense>
    </Canvas>
  )
}
