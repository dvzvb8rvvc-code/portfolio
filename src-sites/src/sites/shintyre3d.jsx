import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows } from '@react-three/drei'

/* Wheel spinning on a balancing machine, night garage light. */

function tyreGeo() {
  const P = []
  const inner = 0.86, outer = 1.36, w = 0.46
  P.push(new THREE.Vector2(inner, -w * 0.82))
  P.push(new THREE.Vector2(inner + 0.12, -w))
  for (let i = 0; i <= 6; i++) { const a = -Math.PI / 2 + (i / 6) * (Math.PI / 2); P.push(new THREE.Vector2(outer - 0.12 + Math.cos(a) * 0.12, -w + 0.12 + Math.sin(a) * 0.12 + 0.0)) }
  // tread with grooves
  const ys = [-0.26, -0.1, 0.1, 0.26]
  let y = -w + 0.12
  ys.forEach(g => { P.push(new THREE.Vector2(outer, g - 0.03)); P.push(new THREE.Vector2(outer - 0.05, g - 0.02)); P.push(new THREE.Vector2(outer - 0.05, g + 0.02)); P.push(new THREE.Vector2(outer, g + 0.03)) })
  for (let i = 0; i <= 6; i++) { const a = (i / 6) * (Math.PI / 2); P.push(new THREE.Vector2(outer - 0.12 + Math.cos(a) * 0.12, w - 0.12 + Math.sin(a) * 0.12)) }
  P.push(new THREE.Vector2(inner + 0.12, w))
  P.push(new THREE.Vector2(inner, w * 0.82))
  return new THREE.LatheGeometry(P, 64)
}
function rimGeo() {
  const P = [
    new THREE.Vector2(0.9, -0.4), new THREE.Vector2(0.86, -0.36), new THREE.Vector2(0.84, 0.3), new THREE.Vector2(0.9, 0.36),
    new THREE.Vector2(0.88, 0.4), new THREE.Vector2(0.8, 0.34), new THREE.Vector2(0.78, -0.3), new THREE.Vector2(0.82, -0.38),
  ]
  return new THREE.LatheGeometry(P, 64)
}
function displayTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 160
  const g = c.getContext('2d')
  g.fillStyle = '#0b0c0e'; g.fillRect(0, 0, 512, 160)
  g.fillStyle = '#ffb11b'; g.font = '700 96px Oswald, Arial Narrow, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'
  g.fillText('0', 120, 84); g.fillText('0', 392, 84)
  g.fillStyle = '#4ade80'; g.font = '700 54px Oswald, Arial, sans-serif'; g.fillText('OK', 256, 84)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t
}

function Wheel() {
  const spin = useRef(), root = useRef()
  const tg = useMemo(tyreGeo, []), rg = useMemo(rimGeo, [])
  const rubber = useMemo(() => new THREE.MeshStandardMaterial({ color: '#2a2b30', roughness: 0.7 }), [])
  const metal = useMemo(() => new THREE.MeshStandardMaterial({ color: '#d7dbe0', metalness: 1, roughness: 0.22 }), [])
  const dark = useMemo(() => new THREE.MeshStandardMaterial({ color: '#3d424b', metalness: 0.5, roughness: 0.45 }), [])
  const amber = useMemo(() => new THREE.MeshStandardMaterial({ color: '#ffb11b', emissive: '#ffb11b', emissiveIntensity: 1.4 }), [])
  const tex = useMemo(displayTex, [])
  const { pointer, size } = useThree()
  const mob = size.width < 640
  const ang = useRef({ x: 0, y: 0 })
  useFrame((s, dt) => {
    const t = s.clock.elapsedTime
    if (spin.current) spin.current.rotation.z -= dt * (5.5 + Math.sin(t * 0.4) * 1.5)
    const k = 1 - Math.exp(-dt * 3)
    ang.current.y += ((-0.38 + pointer.x * 0.3) - ang.current.y) * k
    ang.current.x += ((0.12 - pointer.y * 0.1) - ang.current.x) * k
    if (root.current) root.current.rotation.set(ang.current.x, ang.current.y, 0)
  })
  const spokes = [0, 1, 2, 3, 4]
  return (
    <group ref={root} scale={mob ? 0.78 : 1} position={[mob ? 0 : 0.3, mob ? 0.25 : 0.05, 0]}>
      {/* machine body */}
      <mesh material={dark} position={[0, -1.9, -1.35]}><boxGeometry args={[2.6, 1.4, 1.4]} /></mesh>
      <mesh material={dark} position={[0, -0.25, -1.25]}><boxGeometry args={[1.1, 1.9, 1.0]} /></mesh>
      <mesh position={[0, 0.25, -0.74]}><planeGeometry args={[0.95, 0.3]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      <mesh material={amber} position={[0, -1.18, -0.64]}><boxGeometry args={[2.62, 0.04, 0.02]} /></mesh>
      {/* shaft */}
      <mesh material={metal} position={[0, 0, -0.55]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.07, 0.07, 1.2, 16]} /></mesh>
      <group ref={spin}>
        <mesh geometry={tg} material={rubber} rotation-x={Math.PI / 2} />
        <mesh geometry={rg} material={metal} rotation-x={Math.PI / 2} />
        {/* rim face */}
        <mesh material={metal} position={[0, 0, 0.3]}><torusGeometry args={[0.8, 0.04, 8, 48]} /></mesh>
        {spokes.map(i => (
          <group key={i} rotation-z={(i / 5) * Math.PI * 2}>
            <mesh material={metal} position={[0, 0.45, 0.28]} rotation-x={-0.18}><boxGeometry args={[0.16, 0.72, 0.06]} /></mesh>
          </group>
        ))}
        <mesh material={metal} position={[0, 0, 0.27]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.24, 0.26, 0.12, 24]} /></mesh>
        <mesh material={dark} position={[0, 0, 0.34]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.1, 0.1, 0.04, 20]} /></mesh>
        {spokes.map(i => { const a = (i / 5) * Math.PI * 2 + Math.PI / 5; return <mesh key={i} material={dark} position={[Math.cos(a) * 0.16, Math.sin(a) * 0.16, 0.34]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.025, 0.025, 0.05, 6]} /></mesh> })}
        {/* balance weight */}
        <mesh material={metal} position={[0, -0.8, 0.12]}><boxGeometry args={[0.18, 0.04, 0.05]} /></mesh>
        {/* valve */}
        <mesh material={dark} position={[0.62, 0.62, 0.25]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.02, 0.02, 0.12, 6]} /></mesh>
      </group>
    </group>
  )
}

export default function WheelScene({ active = true }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 0.4, 5.6], fov: 34 }} gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: 'none' }} eventSource={typeof document !== 'undefined' ? document.getElementById('root') : undefined} eventPrefix="client">
      <ambientLight intensity={0.25} />
      <spotLight position={[2, 5, 4]} angle={0.5} penumbra={0.8} intensity={90} color="#ffe2b8" />
      <pointLight position={[-3, -1, 2]} intensity={6} color="#ffb11b" />
      <directionalLight position={[3, 3, -4]} intensity={2.2} color="#bcd0ff" />
      <directionalLight position={[-2, 4, 5]} intensity={0.8} color="#ffffff" />
      <Wheel />
      <ContactShadows position={[0, -2.6, 0]} opacity={0.5} scale={8} blur={2.5} far={3} />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={2.5} position={[0, 4, 3]} scale={[8, 1, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={2} position={[-5, 0, 1]} rotation-y={Math.PI / 2} scale={[6, 0.6, 1]} color="#ffb11b" />
        <Lightformer form="rect" intensity={1.2} position={[5, 1, -1]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} color="#9fb4ff" />
      </Environment>
    </Canvas>
  )
}
