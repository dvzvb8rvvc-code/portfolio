import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows } from '@react-three/drei'

/* Pearl compact mirror. Lid opens; three pans inside = three directions of the salon.
   mode="hero": idle + pointer tilt. mode="film": prog ref 0..1 opens lid and lifts pans one by one. */

const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const PANS = [
  { c: '#e7a0a8', a: Math.PI * 0.5 },   // nails – nude pink
  { c: '#6d4a3c', a: Math.PI * 1.1667 }, // brows & lashes – cocoa
  { c: '#c98a5b', a: Math.PI * 1.8333 }, // hair – copper
]

function lidTexture() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512
  const g = c.getContext('2d')
  const gr = g.createRadialGradient(200, 180, 30, 256, 256, 300)
  gr.addColorStop(0, '#fff3f5'); gr.addColorStop(0.6, '#f5cdd6'); gr.addColorStop(1, '#e9aebd')
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512)
  g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 6
  g.beginPath(); g.arc(256, 256, 214, 0, Math.PI * 2); g.stroke()
  g.fillStyle = '#ff4f86'; g.font = 'italic 500 200px "Cormorant Garamond", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'
  g.fillText('hey', 256, 236)
  g.fillStyle = 'rgba(43,29,36,.55)'; g.font = '600 30px Onest, Arial, sans-serif'
  g.fillText('BEAUTY · MINSK', 256, 350)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t
}

function Compact({ mode, prog }) {
  const root = useRef(), lid = useRef(), pans = useRef([])
  const tex = useMemo(lidTexture, [])
  const pearl = useMemo(() => new THREE.MeshStandardMaterial({ color: '#f6d3da', metalness: 0.55, roughness: 0.22 }), [])
  const gold = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e9c38f', metalness: 1, roughness: 0.25 }), [])
  const mirror = useMemo(() => new THREE.MeshStandardMaterial({ color: '#fbeef2', metalness: 0.25, roughness: 0.16 }), [])
  const top = useMemo(() => new THREE.MeshStandardMaterial({ map: tex, metalness: 0.35, roughness: 0.3 }), [tex])
  const panMats = useMemo(() => PANS.map(p => new THREE.MeshStandardMaterial({ color: p.c, roughness: 0.55, metalness: 0.05, emissive: p.c, emissiveIntensity: 0 })), [])
  const { pointer, size } = useThree()
  const mob = size.width < 640
  const st = useRef({ open: 0, ry: 0, rx: 0 })
  useFrame((s, dt) => {
    const t = s.clock.elapsedTime
    let open, lift = [0, 0, 0], ry, rx
    if (mode === 'hero') {
      open = 0.62 + Math.sin(t * 0.6) * 0.06
      ry = -0.5 + pointer.x * 0.35 + Math.sin(t * 0.3) * 0.08
      rx = 0.62 - pointer.y * 0.15
    } else {
      const p = prog?.current || 0
      open = ss(0.0, 0.22, p)
      lift = [ss(0.22, 0.34, p) * (1 - ss(0.44, 0.52, p)), ss(0.44, 0.56, p) * (1 - ss(0.66, 0.74, p)), ss(0.66, 0.78, p) * (1 - ss(0.9, 0.98, p))]
      ry = -0.7 + p * 1.1 + pointer.x * 0.12
      rx = 0.95 - ss(0.0, 0.3, p) * 0.25
    }
    const k = 1 - Math.exp(-dt * 5)
    st.current.open += (open - st.current.open) * k
    st.current.ry += (ry - st.current.ry) * k
    st.current.rx += (rx - st.current.rx) * k
    if (lid.current) lid.current.rotation.x = -st.current.open * 1.95
    if (root.current) { root.current.rotation.set(st.current.rx, st.current.ry, 0); root.current.position.y = (mode === 'film' ? -0.65 : -0.3) + Math.sin(t * 0.9) * 0.05 }
    pans.current.forEach((m, i) => {
      if (!m) return
      m.position.y = 0.2 + lift[i] * 0.32
      panMats[i].emissiveIntensity = lift[i] * 0.35
    })
  })
  const R = 1.35
  return (
    <group ref={root} scale={mob ? 0.82 : 1}>
      {/* base */}
      <mesh material={pearl} castShadow><cylinderGeometry args={[R, R * 0.98, 0.36, 48]} /></mesh>
      <mesh material={gold} position={[0, 0.17, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[R - 0.02, 0.035, 10, 48]} /></mesh>
      <mesh position={[0, 0.181, 0]} rotation-x={-Math.PI / 2}><circleGeometry args={[R - 0.07, 48]} /><meshStandardMaterial color="#f9e3e7" roughness={0.6} /></mesh>
      {PANS.map((p, i) => (
        <group key={i} position={[Math.cos(p.a) * 0.68, 0, Math.sin(p.a) * 0.68]}>
          <mesh ref={el => (pans.current[i] = el)} position={[0, 0.2, 0]} material={panMats[i]}><cylinderGeometry args={[0.5, 0.5, 0.06, 40]} /></mesh>
          <mesh position={[0, 0.19, 0]} rotation-x={Math.PI / 2} material={gold}><torusGeometry args={[0.52, 0.02, 8, 40]} /></mesh>
        </group>
      ))}
      {/* hinge */}
      <mesh material={gold} position={[0, 0.18, -R]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.06, 0.06, 0.5, 16]} /></mesh>
      {/* lid pivots around back edge */}
      <group ref={lid} position={[0, 0.2, -R]}>
        <group position={[0, 0.11, R]}>
          <mesh material={pearl} castShadow><cylinderGeometry args={[R, R, 0.22, 48]} /></mesh>
          <mesh material={top} position={[0, 0.111, 0]} rotation-x={-Math.PI / 2}><circleGeometry args={[R - 0.01, 48]} /></mesh>
          <mesh material={mirror} position={[0, -0.112, 0]} rotation-x={Math.PI / 2}><circleGeometry args={[R - 0.1, 48]} /></mesh>
          <mesh material={gold} position={[0, -0.11, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[R - 0.09, 0.025, 8, 48]} /></mesh>
        </group>
      </group>
    </group>
  )
}

export default function CompactScene({ mode = 'hero', prog, active = true }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 1.1, 6.6], fov: 34 }} gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: 'none' }} eventSource={typeof document !== 'undefined' ? document.getElementById('root') : undefined} eventPrefix="client">
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 6, 4]} intensity={1.6} color="#fff4f0" />
      <Compact mode={mode} prog={prog} />
      <ContactShadows position={[0, -1.25, 0]} opacity={0.35} scale={7} blur={2.6} far={3} color="#7a3550" />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={3} position={[0, 5, 2]} scale={[8, 2, 1]} color="#ffffff" />
        <Lightformer form="ring" intensity={2.2} position={[-4, 1.5, 3]} scale={2.2} color="#ffd0dc" />
        <Lightformer form="rect" intensity={1.4} position={[4, 0, -2]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} color="#ffe9c9" />
        <Lightformer form="circle" intensity={2} position={[0, -3, 4]} scale={3} color="#ff8fb0" />
        <Lightformer form="rect" intensity={1.6} position={[0, 2, 9]} scale={[14, 8, 1]} color="#ffe6ec" />
        <Lightformer form="ring" intensity={4} position={[1.5, 3, 7]} scale={1.6} color="#ffffff" />
      </Environment>
    </Canvas>
  )
}
