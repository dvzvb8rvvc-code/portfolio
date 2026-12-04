import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows } from '@react-three/drei'

/* Chizhovka tyre shop: a wheel on a balancing machine.
   heavy spot at angle H, user places a weight at angle W (radians) -> wobble = |H + W| / 2 */

function tyreProfile() {
  const pts = [], rIn = 0.8, rOut = 1.28, w = 0.34, c = 0.14
  const corner = (cx, cy, a0) => { for (let i = 0; i <= 6; i++) { const a = a0 + (i / 6) * Math.PI / 2; pts.push(new THREE.Vector2(cx + Math.cos(a) * c, cy + Math.sin(a) * c)) } }
  pts.push(new THREE.Vector2(rIn, -w))
  corner(rOut - c, -w + c, -Math.PI / 2)
  corner(rOut - c, w - c, 0)
  pts.push(new THREE.Vector2(rIn, w))
  pts.push(new THREE.Vector2(rIn, -w))
  return pts
}

function Wheel({ heavy, weight, hint, wob }) {
  const spin = useRef(), shake = useRef(), wRef = useRef(), mark = useRef()
  const profile = useMemo(tyreProfile, [])
  const treads = useMemo(() => Array.from({ length: 36 }, (_, i) => i / 36 * Math.PI * 2), [])
  useFrame((st, dt) => {
    const w = weight.current
    const nx = Math.cos(heavy) + Math.cos(w), ny = Math.sin(heavy) + Math.sin(w)
    const target = Math.hypot(nx, ny) / 2
    wob.current += (target - wob.current) * Math.min(1, dt * 4)
    const a = (spin.current.rotation.z += dt * 5.5)
    const k = wob.current
    shake.current.rotation.x = Math.sin(a) * 0.16 * k
    shake.current.rotation.y = -0.55 + Math.cos(a) * 0.12 * k
    shake.current.position.y = Math.sin(a * 2) * 0.05 * k
    wRef.current.rotation.z = w
    if (mark.current) mark.current.visible = hint.current
  })
  return (
    <group ref={shake} rotation={[0, -0.55, 0]}>
      <group ref={spin}>
        {/* tyre */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <latheGeometry args={[profile, 72]} />
          <meshStandardMaterial color="#17181a" roughness={0.82} metalness={0.05} />
        </mesh>
        {treads.map((t, i) => (
          <mesh key={i} position={[Math.cos(t) * 1.285, Math.sin(t) * 1.285, 0]} rotation={[0, 0, t]}>
            <boxGeometry args={[0.03, 0.07, 0.6]} />
            <meshStandardMaterial color="#0c0c0d" roughness={0.9} />
          </mesh>
        ))}
        {/* rim */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 0.6, 48, 1, true]} />
          <meshStandardMaterial color="#9aa0a8" metalness={0.9} roughness={0.3} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0, 0.3]}>
          <torusGeometry args={[0.79, 0.035, 10, 48]} />
          <meshStandardMaterial color="#d6dbe1" metalness={0.95} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0, 0.1]}>
          <circleGeometry args={[0.79, 48]} />
          <meshStandardMaterial color="#3a3e44" metalness={0.85} roughness={0.35} />
        </mesh>
        {[0, 1, 2, 3, 4].map(i => { const a = i / 5 * Math.PI * 2 + 0.3; return (
          <mesh key={i} position={[Math.cos(a) * 0.45, Math.sin(a) * 0.45, 0.2]} rotation={[0, 0, a]}>
            <boxGeometry args={[0.66, 0.13, 0.07]} />
            <meshStandardMaterial color="#c9ced5" metalness={0.92} roughness={0.22} />
          </mesh>) })}
        <mesh position={[0, 0, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.18, 0.12, 32]} />
          <meshStandardMaterial color="#2a2c30" metalness={0.7} roughness={0.35} />
        </mesh>
        {/* heavy spot chalk mark */}
        <mesh ref={mark} position={[Math.cos(heavy) * 1.05, Math.sin(heavy) * 1.05, 0.35]}>
          <circleGeometry args={[0.07, 24]} />
          <meshBasicMaterial color="#ffd21f" />
        </mesh>
        {/* weight */}
        <group ref={wRef}>
          <mesh position={[0.74, 0, 0.18]}>
            <boxGeometry args={[0.07, 0.22, 0.09]} />
            <meshStandardMaterial color="#ffd21f" metalness={0.6} roughness={0.35} />
          </mesh>
        </group>
      </group>
      {/* shaft */}
      <mesh position={[0, 0, -0.6]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 1.2, 16]} />
        <meshStandardMaterial color="#55595f" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  )
}

export default function TyreScene({ heavy, weight, hint, wob, active = true, scale = 1 }) {
  return (
    <Canvas dpr={[1, 1.6]} frameloop={active ? 'always' : 'never'} camera={{ position: [0, 0.4, 5.2], fov: 36 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[2, 4, 4]} intensity={1.1} />
      <group scale={scale}><Wheel heavy={heavy} weight={weight} hint={hint} wob={wob} /></group>
      <ContactShadows position={[0, -1.55, 0]} opacity={0.55} scale={6} blur={2.6} far={3} color="#000" />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 4, 2]} scale={[6, 1.2, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#ffe58a" position={[-4, 0.5, 2]} rotation-y={Math.PI / 2} scale={[4, 2, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#bcd4ff" position={[4, -0.5, 2]} rotation-y={-Math.PI / 2} scale={[4, 2, 1]} />
      </Environment>
    </Canvas>
  )
}
