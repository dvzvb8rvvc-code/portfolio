import React, { useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'

/* Ardanel: a palette of glossy hair strands — curl amount driven by a slider
   0 = straight / smooth, 1 = springy bio-curl */

const STR = [
  { x: -1.35, ph: 0.2, col: '#3a2620', r: 0.07, len: 3.5, d: 0.0 },
  { x: -0.9, ph: 1.7, col: '#a8613a', r: 0.078, len: 3.7, d: 0.3 },
  { x: -0.45, ph: 3.1, col: '#d8b48a', r: 0.072, len: 3.4, d: -0.2 },
  { x: 0.0, ph: 4.4, col: '#5a2a3a', r: 0.08, len: 3.8, d: 0.15 },
  { x: 0.45, ph: 0.9, col: '#cbbfa8', r: 0.07, len: 3.5, d: -0.1 },
  { x: 0.9, ph: 2.5, col: '#7b4a2e', r: 0.076, len: 3.6, d: 0.25 },
  { x: 1.35, ph: 5.2, col: '#e3cfb2', r: 0.068, len: 3.3, d: -0.25 },
]
const N = 110
function curve(s, c) {
  const pts = []
  const turns = 0.25 + c * 4.6
  for (let i = 0; i <= N; i++) {
    const t = i / N
    const y = s.len / 2 - t * s.len * (1 - c * 0.22)
    const a = s.ph + t * turns * Math.PI * 2
    const R = (0.02 + c * 0.25) * (0.55 + 0.6 * t)
    const sway = (1 - c) * 0.16 * Math.sin(t * 3.2 + s.ph)
    pts.push(new THREE.Vector3(R * Math.cos(a) + sway, y, R * Math.sin(a) + s.d))
  }
  return new THREE.CatmullRomCurve3(pts)
}

function Strand({ s, curl }) {
  const ref = useRef(), last = useRef(-1)
  useFrame(st => {
    const m = ref.current; if (!m) return
    const c = curl.get()
    if (Math.abs(c - last.current) > 0.003) {
      last.current = c
      const g = new THREE.TubeGeometry(curve(s, c), 150, s.r, 10, false)
      m.geometry.dispose(); m.geometry = g
    }
    m.rotation.y = st.clock.elapsedTime * 0.22 + s.ph
  })
  return (
    <group position={[s.x, 0, 0]}>
      <mesh ref={ref}>
        <tubeGeometry args={[curve(s, 0.4), 150, s.r, 10, false]} />
        <meshStandardMaterial color={s.col} metalness={0.45} roughness={0.26} envMapIntensity={1.15} />
      </mesh>
    </group>
  )
}

function Rig({ children }) {
  const g = useRef()
  useFrame(st => {
    if (!g.current) return
    g.current.rotation.y += (st.pointer.x * 0.35 - g.current.rotation.y) * 0.05
    g.current.rotation.x += (-st.pointer.y * 0.12 - g.current.rotation.x) * 0.05
  })
  return <group ref={g}>{children}</group>
}

export default function ArdanelScene({ curl, active = true, scale = 1 }) {
  return (
    <Canvas dpr={[1, 1.6]} frameloop={active ? 'always' : 'never'} camera={{ position: [0, 0, 6.6], fov: 35 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <Rig>
        <group scale={scale}>{STR.map((s, i) => <Strand key={i} s={s} curl={curl} />)}</group>
      </Rig>
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2.4} color="#fff4e6" position={[0, 4, 3]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.4} color="#ffd9b8" position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={1.1} color="#e8d8ff" position={[5, -1, 2]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="ring" intensity={1.6} color="#ffffff" position={[0, 0, 6]} scale={3} />
      </Environment>
    </Canvas>
  )
}
