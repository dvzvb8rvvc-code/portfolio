import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows } from '@react-three/drei'

/* «The Time»: a black-and-brass wall clock whose hands are barber tools —
   hour hand = straight razor, minute hand = scissor blade, seconds = fine comb tooth.
   Shows live Minsk time; scroll winds the hands forward («время стричься»). */

const BRASS = '#c9a467', INK = '#121110'

function razorShape() {
  const s = new THREE.Shape()
  s.moveTo(-0.07, -0.28); s.lineTo(0.07, -0.28); s.lineTo(0.09, 0.05)
  s.quadraticCurveTo(0.2, 0.55, 0.16, 1.05); s.quadraticCurveTo(0.1, 1.22, -0.02, 1.2)
  s.lineTo(-0.06, 0.1); s.closePath()
  return s
}
function bladeShape() {
  const s = new THREE.Shape()
  s.moveTo(-0.05, -0.2); s.lineTo(0.05, -0.2); s.lineTo(0.06, 0.2)
  s.quadraticCurveTo(0.07, 1.1, 0.0, 1.62); s.quadraticCurveTo(-0.035, 1.1, -0.045, 0.2); s.closePath()
  const ring = new THREE.Path(); ring.absarc(0, -0.42, 0.13, 0, Math.PI * 2, true)
  const outer = new THREE.Shape(); outer.absarc(0, -0.42, 0.21, 0, Math.PI * 2, false); outer.holes.push(ring)
  return [s, outer]
}
const ext = { depth: 0.03, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2, curveSegments: 16 }

function Clock({ progress, mob }) {
  const g = useRef(), hH = useRef(), hM = useRef(), hS = useRef()
  const razor = useMemo(() => new THREE.ExtrudeGeometry(razorShape(), ext), [])
  const blade = useMemo(() => new THREE.ExtrudeGeometry(bladeShape(), ext), [])
  const ticks = useMemo(() => Array.from({ length: 60 }, (_, i) => i), [])
  const sm = useRef(0)
  useFrame((st, dt) => {
    const now = new Date(), utc = now.getTime() + now.getTimezoneOffset() * 60000, m = new Date(utc + 3 * 3600000)
    const sec = m.getSeconds() + m.getMilliseconds() / 1000, min = m.getMinutes() + sec / 60, hr = (m.getHours() % 12) + min / 60
    const p = progress ? progress.get() : 0
    sm.current += (p - sm.current) * (1 - Math.exp(-dt * 5))
    const wind = sm.current * 12 // full extra turns of minute hand
    if (hM.current) hM.current.rotation.z = -((min / 60) + wind) * Math.PI * 2
    if (hH.current) hH.current.rotation.z = -((hr / 12) + wind / 12) * Math.PI * 2
    if (hS.current) hS.current.rotation.z = -(sec / 60 + wind * 3) * Math.PI * 2
    if (g.current) {
      const tx = mob ? 0 : 0.22 - st.pointer.y * 0.12, ty = mob ? 0 : -0.35 + st.pointer.x * 0.25 + sm.current * 0.5
      g.current.rotation.x += (tx - g.current.rotation.x) * 0.06
      g.current.rotation.y += (ty - g.current.rotation.y) * 0.06
    }
  })
  return (
    <group ref={g} scale={mob ? 0.92 : 1}>
      {/* case */}
      <mesh rotation-x={Math.PI / 2} position-z={-0.16}><cylinderGeometry args={[2.18, 2.18, 0.3, 48]} /><meshStandardMaterial color={INK} metalness={0.5} roughness={0.42} /></mesh>
      <mesh position-z={0.02}><torusGeometry args={[2.12, 0.075, 16, 48]} /><meshStandardMaterial color={BRASS} metalness={1} roughness={0.22} /></mesh>
      <mesh position-z={0.0}><circleGeometry args={[2.06, 48]} /><meshStandardMaterial color="#1b1916" metalness={0.2} roughness={0.7} /></mesh>
      <mesh position-z={0.004}><ringGeometry args={[1.18, 1.2, 48]} /><meshStandardMaterial color={BRASS} metalness={0.8} roughness={0.4} /></mesh>
      {ticks.map(i => {
        const a = i / 60 * Math.PI * 2, big = i % 5 === 0, r = big ? 1.78 : 1.86
        return (
          <mesh key={i} position={[Math.sin(a) * r, Math.cos(a) * r, 0.02]} rotation-z={-a}>
            <boxGeometry args={[big ? 0.06 : 0.018, big ? 0.3 : 0.1, 0.03]} />
            <meshStandardMaterial color={big ? BRASS : '#8c867c'} metalness={big ? 1 : 0.3} roughness={0.3} />
          </mesh>
        )
      })}
      {/* hands */}
      <group ref={hH} position-z={0.06}><mesh geometry={razor} scale={[1.05, 0.95, 1]}><meshStandardMaterial color="#e9e4da" metalness={1} roughness={0.18} /></mesh></group>
      <group ref={hM} position-z={0.11}><mesh geometry={blade} scale={[1, 1.02, 1]}><meshStandardMaterial color="#e2bd7c" metalness={0.85} roughness={0.25} emissive="#3a2a10" /></mesh></group>
      <group ref={hS} position-z={0.16}>
        <mesh position-y={0.62}><boxGeometry args={[0.014, 1.6, 0.012]} /><meshStandardMaterial color="#d2453a" roughness={0.5} /></mesh>
      </group>
      <mesh position-z={0.19} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.09, 0.09, 0.05, 24]} /><meshStandardMaterial color={BRASS} metalness={1} roughness={0.2} /></mesh>
    </group>
  )
}

export default function TimeScene({ progress, active = true, mob = false }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 0, 9.4], fov: 32 }} gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: 'none' }} eventSource={typeof document !== 'undefined' ? document.getElementById('root') : undefined} eventPrefix="client">
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 5, 6]} intensity={1.6} color="#fff1dc" />
      <Clock progress={progress} mob={mob} />
      <ContactShadows position={[0, -2.6, 0]} opacity={0.45} scale={8} blur={2.6} far={4} color="#000" />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={2.4} position={[0, 5, 5]} scale={[10, 3, 1]} color="#fff4e2" />
        <Lightformer form="rect" intensity={1.4} position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 6, 1]} color="#f2c98a" />
        <Lightformer form="ring" intensity={1} position={[5, -2, 3]} scale={3} color="#ffffff" />
      </Environment>
    </Canvas>
  )
}
