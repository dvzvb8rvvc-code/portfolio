import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows } from '@react-three/drei'

/* alloy wheel facing the viewer: 5 lug nuts that screw in when clicked (star pattern game) */
const NUT_R = 0.26
export const nutPos = i => { const a = Math.PI / 2 + (i / 5) * Math.PI * 2; return [Math.cos(a) * NUT_R, Math.sin(a) * NUT_R] }

function Nut({ i, tight, onNut, wrong }) {
  const ref = useRef()
  const [x, y] = nutPos(i)
  useFrame((_, dt) => {
    const g = ref.current; if (!g) return
    const tz = tight ? 0.215 : 0.34
    const before = g.position.z
    g.position.z += (tz - g.position.z) * Math.min(1, dt * 7)
    g.rotation.z += (before - g.position.z) * 40
    const s = wrong ? 1 + Math.sin(performance.now() / 40) * 0.08 : 1
    g.scale.setScalar(s)
  })
  return (
    <group ref={ref} position={[x, y, 0.34]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} onClick={e => { e.stopPropagation(); onNut(i) }} onPointerOver={() => (document.body.style.cursor = 'pointer')} onPointerOut={() => (document.body.style.cursor = '')}>
        <cylinderGeometry args={[0.085, 0.085, 0.15, 6]} />
        <meshStandardMaterial color={tight ? '#ffd21f' : '#d9dce1'} metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} onClick={e => { e.stopPropagation(); onNut(i) }} visible={false}>
        <cylinderGeometry args={[0.13, 0.13, 0.2, 8]} />
      </mesh>
    </group>
  )
}

function Wheel({ tight, onNut, wrong, spin }) {
  const g = useRef()
  const spokes = useMemo(() => Array.from({ length: 10 }, (_, k) => (k / 10) * Math.PI * 2 + (k % 2 ? 0.13 : -0.13) + Math.PI / 5), [])
  useFrame((st, dt) => {
    if (!g.current) return
    const t = st.clock.elapsedTime
    const px = st.pointer.x, py = st.pointer.y
    g.current.rotation.y += ((-0.42 + px * 0.18) - g.current.rotation.y) * Math.min(1, dt * 3)
    g.current.rotation.x += ((0.08 - py * 0.1) - g.current.rotation.x) * Math.min(1, dt * 3)
    g.current.position.y = Math.sin(t * 0.8) * 0.03
    if (spin.current > 0) { g.current.rotation.z -= dt * spin.current * 6; spin.current = Math.max(0, spin.current - dt * 0.6) } else g.current.rotation.z *= 0.95
  })
  const metal = <meshStandardMaterial color="#c9ccd2" metalness={0.92} roughness={0.22} />
  return (
    <group ref={g}>
      <mesh><torusGeometry args={[1.22, 0.36, 24, 72]} /><meshStandardMaterial color="#17181a" roughness={0.85} metalness={0.05} /></mesh>
      {Array.from({ length: 36 }, (_, k) => { const a = (k / 36) * Math.PI * 2; return (
        <mesh key={k} position={[Math.cos(a) * 1.565, Math.sin(a) * 1.565, 0]} rotation={[0, 0, a]}><boxGeometry args={[0.05, 0.08, 0.5]} /><meshStandardMaterial color="#202124" roughness={0.9} /></mesh>) })}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.05]}><cylinderGeometry args={[0.95, 0.95, 0.24, 48, 1, true]} />{metal}</mesh>
      <mesh position={[0, 0, 0.17]}><torusGeometry args={[0.93, 0.045, 10, 64]} />{metal}</mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.18]}><cylinderGeometry args={[0.72, 0.72, 0.05, 40]} /><meshStandardMaterial color="#55585e" metalness={0.7} roughness={0.5} /></mesh>
      <mesh position={[0.52, 0.42, -0.1]} rotation={[0, 0, -0.7]}><boxGeometry args={[0.34, 0.58, 0.2]} /><meshStandardMaterial color="#ffd21f" roughness={0.4} metalness={0.2} /></mesh>
      {spokes.map((a, k) => (
        <mesh key={k} position={[Math.cos(a) * 0.6, Math.sin(a) * 0.6, 0.17]} rotation={[0, 0, a]}><boxGeometry args={[0.66, 0.075, 0.06]} />{metal}</mesh>
      ))}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.17]}><cylinderGeometry args={[0.38, 0.4, 0.1, 40]} />{metal}</mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.24]}><cylinderGeometry args={[0.1, 0.1, 0.06, 24]} /><meshStandardMaterial color="#121212" metalness={0.6} roughness={0.3} /></mesh>
      {[0, 1, 2, 3, 4].map(i => <Nut key={i} i={i} tight={tight.includes(i)} onNut={onNut} wrong={wrong === i} />)}
    </group>
  )
}

export default function WheelScene({ tight, onNut, wrong, spin, active = true, mobile }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 0, mobile ? 7.2 : 6.6], fov: 34 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[8, 1.4, 1]} />
        <Lightformer form="rect" intensity={1.6} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#ffe58a" position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[4, 2, 1]} />
      </Environment>
      <Wheel tight={tight} onNut={onNut} wrong={wrong} spin={spin} />
      <ContactShadows position={[0, -1.75, 0]} opacity={0.35} scale={6} blur={2.6} far={3} />
    </Canvas>
  )
}
