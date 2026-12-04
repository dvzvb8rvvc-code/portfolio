import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows, RoundedBox } from '@react-three/drei'

/* Chizhovka tyre shop: a slice of tyre tread + a tread-depth gauge.
   depth (mm, MotionValue-like ref) -> tread blocks height; gauge body rests on blocks, probe touches groove bottom.
   1 mm = 0.09 units. TWI (wear indicator) bumps are 1.6 mm high. */

const K = 0.09
const BASE = 0.35
const RIBS = [-1.35, -0.62, 0.12, 0.86, 1.55] // rib centers (x)
const RIB_W = [0.5, 0.56, 0.56, 0.56, 0.5]
const GROOVES = [-0.98, -0.25, 0.49, 1.2] // groove centers (x)
const LEN = 3.2 // along z

function Rib({ x, w, depth, sipes }) {
  const ref = useRef()
  useFrame(() => {
    const h = Math.max(0.02, depth.current * K)
    ref.current.scale.y = h
    ref.current.position.y = BASE + h / 2
  })
  return (
    <group>
      <mesh ref={ref} position={[x, BASE + 0.4, 0]}>
        <boxGeometry args={[w, 1, LEN]} />
        <meshStandardMaterial color="#2c2d32" roughness={0.75} metalness={0.05} />
      </mesh>
      {sipes.map((z, i) => <Sipe key={i} x={x} w={w} z={z} depth={depth} />)}
    </group>
  )
}
function Sipe({ x, w, z, depth }) {
  const ref = useRef()
  useFrame(() => { const h = Math.max(0.01, depth.current * K); ref.current.scale.y = h * 0.7; ref.current.position.y = BASE + h - (h * 0.7) / 2 + 0.002 })
  return <mesh ref={ref} position={[x, BASE, z]} rotation={[0, 0.5, 0]}><boxGeometry args={[w * 0.9, 1, 0.03]} /><meshStandardMaterial color="#0a0a0b" roughness={1} /></mesh>
}

function Gauge({ depth }) {
  const body = useRef(), pin = useRef(), needle = useRef()
  const gx = GROOVES[1]
  useFrame(st => {
    const top = BASE + depth.current * K
    body.current.position.y += (top + 0.95 - body.current.position.y) * 0.25
    // pin always reaches groove bottom
    const L = Math.max(0.01, body.current.position.y - 0.9 - BASE)
    pin.current.scale.y = L
    pin.current.position.y = BASE + L / 2
    needle.current.rotation.z = -Math.PI / 2 + (depth.current / 9) * Math.PI * 1.5
    body.current.rotation.y = Math.sin(st.clock.elapsedTime * 0.4) * 0.04
  })
  return (
    <group position={[gx, 0, 0.2]}>
      <group ref={body} position={[0, 1.6, 0]}>
        {/* foot bar resting on blocks */}
        <RoundedBox args={[1.25, 0.08, 0.34]} radius={0.03} position={[0, -0.91, 0]}>
          <meshStandardMaterial color="#d8dde3" metalness={1} roughness={0.18} />
        </RoundedBox>
        {/* stem */}
        <mesh position={[0, -0.6, 0]}><cylinderGeometry args={[0.07, 0.07, 0.55, 20]} /><meshStandardMaterial color="#c9ced5" metalness={1} roughness={0.2} /></mesh>
        {/* dial */}
        <group position={[0, 0, 0]} rotation={[0.25, 0, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.42, 0.42, 0.16, 40]} /><meshStandardMaterial color="#ffd21f" metalness={0.3} roughness={0.35} /></mesh>
          <mesh position={[0, 0, 0.085]}><circleGeometry args={[0.35, 40]} /><meshStandardMaterial color="#f4f4f2" roughness={0.6} /></mesh>
          {Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i / 9) * Math.PI * 1.5; return <mesh key={i} position={[Math.cos(a + Math.PI) * -0.28, Math.sin(a + Math.PI) * -0.28, 0.09]} rotation={[0, 0, a]}><boxGeometry args={[0.06, 0.012, 0.005]} /><meshBasicMaterial color="#111" /></mesh> })}
          <group ref={needle} position={[0, 0, 0.095]}><mesh position={[0.13, 0, 0]}><boxGeometry args={[0.26, 0.02, 0.008]} /><meshBasicMaterial color="#e5301b" /></mesh></group>
          <mesh position={[0, 0, 0.1]}><circleGeometry args={[0.03, 16]} /><meshBasicMaterial color="#111" /></mesh>
        </group>
      </group>
      {/* probe pin (world space within group) */}
      <mesh ref={pin} position={[0, 1, 0]}><cylinderGeometry args={[0.022, 0.022, 1, 12]} /><meshStandardMaterial color="#f2f4f7" metalness={1} roughness={0.1} /></mesh>
    </group>
  )
}

export default function TreadScene({ depth, active = true, scale = 1 }) {
  const sipes = useMemo(() => [-1.2, -0.6, 0, 0.6, 1.2], [])
  return (
    <Canvas dpr={[1, 1.6]} frameloop={active ? 'always' : 'never'} camera={{ position: [2.2, 3.0, 5.8], fov: 34 }} onCreated={({ camera }) => camera.lookAt(0, 0.95, 0)} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 3]} intensity={1.3} />
      <group scale={scale * 0.9} rotation={[0, -0.25, 0]}>
        {/* carcass */}
        <mesh position={[0, BASE / 2, 0]}><boxGeometry args={[3.6, BASE, LEN]} /><meshStandardMaterial color="#222327" roughness={0.85} /></mesh>
        {RIBS.map((x, i) => <Rib key={i} x={x} w={RIB_W[i]} depth={depth} sipes={i % 2 ? sipes : sipes.map(z => z + 0.3)} />)}
        {/* wear indicators (1.6 mm) in grooves */}
        {GROOVES.map((x, i) => [-0.9, 0.9].map(z => (
          <mesh key={i + '' + z} position={[x, BASE + 0.8 * K, z]}><boxGeometry args={[0.18, 1.6 * K, 0.22]} /><meshStandardMaterial color="#2a2b2f" roughness={0.85} /></mesh>
        )))}
        <Gauge depth={depth} />
      </group>
      <ContactShadows position={[0, -0.01, 0]} opacity={0.5} scale={8} blur={2.4} far={2} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 5, 2]} scale={[6, 1.5, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#ffffff" position={[0, 2, -5]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.4} color="#ffe58a" position={[-4, 1, 2]} rotation-y={Math.PI / 2} scale={[4, 2, 1]} />
        <Lightformer form="rect" intensity={1.1} color="#bcd4ff" position={[4, 1, 2]} rotation-y={-Math.PI / 2} scale={[4, 2, 1]} />
      </Environment>
    </Canvas>
  )
}
