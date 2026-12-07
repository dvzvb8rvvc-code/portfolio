import React, { useRef, useState, useMemo } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows, RoundedBox, Html } from '@react-three/drei'

/* Toy-like car as an "instruction manual" diagram: numbered zones light up when selected.
   Click a zone (on the car or its number) to add it to the wash plan. */

const ORANGE = new THREE.Color('#ff5a1f'), HOVER = new THREE.Color('#ffb08f')

function Zone({ id, sel, hov, setHov, toggle, base, children, rough = 0.45, metal = 0 }) {
  const on = sel.includes(id)
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: base.clone(), roughness: rough, metalness: metal, emissive: new THREE.Color('#ff5a1f'), emissiveIntensity: 0 }), [])
  useFrame((_, dt) => {
    const target = on ? ORANGE : hov === id ? HOVER : base
    mat.color.lerp(target, Math.min(1, dt * 8))
    mat.emissiveIntensity += ((on ? 0.25 : 0) - mat.emissiveIntensity) * Math.min(1, dt * 8)
  })
  return (
    <group
      onPointerOver={e => { e.stopPropagation(); setHov(id); document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { setHov(null); document.body.style.cursor = '' }}
      onClick={e => { e.stopPropagation(); toggle(id) }}>
      {React.Children.map(children, c => React.cloneElement(c, { material: mat }))}
    </group>
  )
}

function Label({ n, pos, on, onClick, text }) {
  return (
    <Html position={pos} center zIndexRange={[20, 0]}>
      <button type="button" onClick={onClick} aria-pressed={on} aria-label={`${n} — ${text}`}
        className={`grid h-9 w-9 place-items-center rounded-full border-2 font-['JetBrains_Mono',monospace] text-[13px] font-bold shadow-sm transition-colors ${on ? 'border-[#ff5a1f] bg-[#ff5a1f] text-white' : 'border-[#111] bg-[#f3f2ee] text-[#111] hover:bg-[#111] hover:text-white'}`}>{n}</button>
    </Html>
  )
}

const W = new THREE.Color('#f3f2ee'), GREY = new THREE.Color('#2a2a2a'), GLASS = new THREE.Color('#2f5bff'), LAMP = new THREE.Color('#fff7d6'), SILL = new THREE.Color('#9a9a96')
const WHEELS = [[1.05, 0.36, 0.78], [-1.05, 0.36, 0.78], [1.05, 0.36, -0.78], [-1.05, 0.36, -0.78]]

function Car({ sel, toggle, zones }) {
  const g = useRef()
  const [hov, setHov] = useState(null)
  const { pointer, size } = useThree()
  const mob = size.width < 640
  useFrame((s, dt) => {
    if (!g.current) return
    const t = s.clock.elapsedTime
    const target = -0.55 + Math.sin(t * 0.25) * 0.35 + pointer.x * 0.25
    g.current.rotation.y += (target - g.current.rotation.y) * Math.min(1, dt * 2)
  })
  const z = id => zones.find(q => q.id === id)
  const lab = (id, pos) => <Label n={z(id).n} text={z(id).t} pos={pos} on={sel.includes(id)} onClick={() => toggle(id)} />
  const P = { sel, hov, setHov, toggle }
  return (
    <group ref={g} scale={mob ? 0.78 : 1} position={[0, mob ? -0.55 : -0.7, 0]}>
      {/* body */}
      <Zone id="body" base={W} {...P} rough={0.25}>
        <RoundedBox args={[3.3, 0.62, 1.56]} radius={0.22} smoothness={4} position={[0, 0.66, 0]} />
        <RoundedBox args={[1.9, 0.62, 1.36]} radius={0.24} smoothness={4} position={[-0.2, 1.16, 0]} />
      </Zone>
      {/* glass = interior zone */}
      <Zone id="salon" base={GLASS} {...P} rough={0.15}>
        <RoundedBox args={[1.94, 0.4, 1.38]} radius={0.12} smoothness={3} position={[-0.2, 1.2, 0]} />
      </Zone>
      {/* paint protection: roof stripe */}
      <Zone id="paint" base={GREY} {...P} rough={0.3}>
        <RoundedBox args={[1.5, 0.06, 0.5]} radius={0.03} smoothness={2} position={[-0.2, 1.48, 0]} />
        <RoundedBox args={[1.0, 0.06, 0.5]} radius={0.03} smoothness={2} position={[1.2, 0.98, 0]} />
      </Zone>
      {/* sills + arches */}
      <Zone id="arches" base={SILL} {...P} rough={0.6}>
        <RoundedBox args={[1.2, 0.14, 0.08]} radius={0.04} smoothness={2} position={[0, 0.38, 0.8]} />
        <RoundedBox args={[1.2, 0.14, 0.08]} radius={0.04} smoothness={2} position={[0, 0.38, -0.8]} />
        {WHEELS.map((p, i) => <mesh key={i} position={[p[0], 0.4, p[2] * 1.03]}><torusGeometry args={[0.46, 0.06, 8, 28, Math.PI]} /></mesh>)}
      </Zone>
      {/* wheels */}
      <Zone id="wheels" base={GREY} {...P} rough={0.5}>
        {WHEELS.map((p, i) => <mesh key={i} position={p} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.36, 0.36, 0.3, 32]} /></mesh>)}
      </Zone>
      {WHEELS.map((p, i) => <mesh key={'h' + i} position={[p[0], p[1], p[2] + Math.sign(p[2]) * 0.16]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.18, 0.18, 0.04, 24]} /><meshStandardMaterial color="#d8d8d4" metalness={0.6} roughness={0.3} /></mesh>)}
      {/* headlights */}
      <Zone id="lights" base={LAMP} {...P} rough={0.1}>
        <RoundedBox args={[0.08, 0.16, 0.36]} radius={0.04} smoothness={2} position={[1.64, 0.74, 0.5]} />
        <RoundedBox args={[0.08, 0.16, 0.36]} radius={0.04} smoothness={2} position={[1.64, 0.74, -0.5]} />
      </Zone>
      <mesh position={[-1.64, 0.74, 0]}><boxGeometry args={[0.04, 0.12, 1.2]} /><meshStandardMaterial color="#d0342c" roughness={0.3} /></mesh>
      {lab('body', [0.6, 1.05, 0.82])}
      {lab('arches', [-1.05, 0.95, 0.85])}
      {lab('wheels', [1.05, 0.36, 1.05])}
      {lab('lights', [1.85, 0.8, 0.5])}
      {lab('salon', [-0.4, 1.25, 0.75])}
      {lab('paint', [-0.2, 1.75, 0])}
    </group>
  )
}

export default function CarScene({ active = true, sel, toggle, zones }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [3.6, 2.6, 4.4], fov: 34 }} gl={{ antialias: true, alpha: true }} style={{ touchAction: 'pan-y' }}
      onCreated={({ camera }) => camera.lookAt(0, 0.3, 0)}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 3]} intensity={1.6} />
      <Car sel={sel} toggle={toggle} zones={zones} />
      <ContactShadows position={[0, -0.7, 0]} opacity={0.35} scale={8} blur={2} far={2} />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={2.5} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[6, 1.2, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[6, 0.6, 1]} />
        <Lightformer form="rect" intensity={1} position={[-5, 1, 0]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} color="#dfe6ff" />
      </Environment>
    </Canvas>
  )
}
