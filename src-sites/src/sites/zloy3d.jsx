import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, RoundedBox, ContactShadows } from '@react-three/drei'

/* ZLOY: a chrome-and-black hair clipper, slowly turning, buzzing when hovered */

const RED = '#e5301b'
function Clipper({ buzz }) {
  const g = useRef()
  const cord = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -1.32, 0), new THREE.Vector3(0.05, -1.7, 0.1), new THREE.Vector3(0.5, -2.0, 0.3), new THREE.Vector3(1.1, -1.9, -0.2), new THREE.Vector3(1.6, -2.3, -0.6),
  ]), [])
  const teeth = useMemo(() => Array.from({ length: 15 }, (_, i) => -0.46 + i * (0.92 / 14)), [])
  useFrame((st, dt) => {
    if (!g.current) return
    const t = st.clock.elapsedTime
    const b = buzz.current ? 1 : 0
    g.current.rotation.y += ((Math.sin(t * 0.5) * 0.6 + st.pointer.x * 0.5) - g.current.rotation.y) * 0.05
    g.current.rotation.x += ((-st.pointer.y * 0.2 + 0.08) - g.current.rotation.x) * 0.05
    g.current.rotation.z = -0.32 + Math.sin(t * 0.8) * 0.04 + (b ? Math.sin(t * 90) * 0.012 : 0)
    g.current.position.y = Math.sin(t * 1.1) * 0.08 + (b ? Math.sin(t * 120) * 0.01 : 0)
  })
  return (
    <group ref={g} rotation={[0.08, 0, -0.32]}>
      {/* body */}
      <RoundedBox args={[0.92, 2.6, 0.6]} radius={0.24} smoothness={6}>
        <meshStandardMaterial color="#141414" roughness={0.42} metalness={0.35} />
      </RoundedBox>
      {/* red grip */}
      <RoundedBox args={[0.7, 1.25, 0.06]} radius={0.03} position={[0, -0.42, 0.3]}>
        <meshStandardMaterial color={RED} roughness={0.5} metalness={0.15} />
      </RoundedBox>
      {[0, 1, 2, 3, 4, 5].map(i => (
        <mesh key={i} position={[0, -0.95 + i * 0.2, 0.335]}>
          <boxGeometry args={[0.56, 0.04, 0.02]} />
          <meshStandardMaterial color="#9e1f10" roughness={0.6} />
        </mesh>
      ))}
      {/* switch */}
      <RoundedBox args={[0.26, 0.38, 0.08]} radius={0.04} position={[0, 0.55, 0.31]}>
        <meshStandardMaterial color="#d9dde2" metalness={1} roughness={0.15} />
      </RoundedBox>
      {/* chrome collar */}
      <mesh position={[0, 1.18, 0]}>
        <boxGeometry args={[0.98, 0.16, 0.64]} />
        <meshStandardMaterial color="#e6e9ee" metalness={1} roughness={0.12} />
      </mesh>
      {/* blade */}
      <mesh position={[0, 1.33, 0.05]}>
        <boxGeometry args={[1.02, 0.14, 0.42]} />
        <meshStandardMaterial color="#c7ccd3" metalness={1} roughness={0.2} />
      </mesh>
      {teeth.map((x, i) => (
        <mesh key={i} position={[x, 1.47, 0.12]}>
          <boxGeometry args={[0.035, 0.16, 0.06]} />
          <meshStandardMaterial color="#f2f4f7" metalness={1} roughness={0.1} />
        </mesh>
      ))}
      {/* cord */}
      <mesh>
        <tubeGeometry args={[cord, 60, 0.05, 10, false]} />
        <meshStandardMaterial color="#1b1b1b" roughness={0.6} />
      </mesh>
    </group>
  )
}

export default function ClipperScene({ buzz, active = true, scale = 1 }) {
  return (
    <Canvas dpr={[1, 1.6]} frameloop={active ? 'always' : 'never'} camera={{ position: [0, 0, 6.4], fov: 35 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 5, 4]} intensity={1.3} />
      <group scale={scale}><Clipper buzz={buzz} /></group>
      <ContactShadows position={[0, -2.4, 0]} opacity={0.35} scale={6} blur={2.8} far={3} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 5, 2]} scale={[6, 1.5, 1]} />
        <Lightformer form="rect" intensity={2} color="#ffd2c8" position={[-4, 0, 2]} rotation-y={Math.PI / 2} scale={[1.2, 6, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#ffffff" position={[4, 0, 1]} rotation-y={-Math.PI / 2} scale={[1.2, 6, 1]} />
        <Lightformer form="ring" intensity={1.2} color="#e5301b" position={[0, -2, 4]} scale={2.5} />
      </Environment>
    </Canvas>
  )
}
