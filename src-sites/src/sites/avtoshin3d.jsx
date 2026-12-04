import React, { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows } from '@react-three/drei'

/* wheel on a balancing machine: a red chalk mark shows the heavy spot,
   tap the rim to clip a weight, the wheel spins up — wobble shows what is left */

const ORANGE = '#ff5a1f'

function Wheel({ heavyA, weightA, onPlace, spinKey, residual, mob }) {
  const tilt = useRef(), rot = useRef()
  const speed = useRef(0), phi = useRef(0.4)
  useEffect(() => { if (spinKey) speed.current = 28 }, [spinKey])
  const spokes = useMemo(() => Array.from({ length: 5 }, (_, i) => i / 5 * Math.PI * 2), [])
  const grooves = [-0.2, 0, 0.2]
  useFrame((st, dt) => {
    speed.current *= Math.exp(-dt * 0.75)
    if (speed.current < 0.25) speed.current = 0
    phi.current += speed.current * dt
    if (rot.current) rot.current.rotation.z = phi.current
    const amp = Math.min(1, residual / 30) * 0.09 * Math.min(1, speed.current / 6)
    if (tilt.current) {
      tilt.current.rotation.x = Math.sin(phi.current) * amp + (mob ? 0 : -st.pointer.y * 0.06) - 0.08
      tilt.current.rotation.y = Math.cos(phi.current) * amp + (mob ? -0.35 : -0.45 + st.pointer.x * 0.1)
      tilt.current.position.y = Math.sin(phi.current * 2) * amp * 0.6
    }
  })
  const click = e => {
    e.stopPropagation()
    if (speed.current > 0.5 || !rot.current) return
    const p = rot.current.worldToLocal(e.point.clone())
    onPlace(Math.atan2(p.y, p.x))
  }
  const onRim = a => [Math.cos(a) * 0.98, Math.sin(a) * 0.98, 0.2]
  return (
    <group ref={tilt}>
      {/* shaft + machine nose */}
      <mesh rotation-x={Math.PI / 2} position-z={-0.9}><cylinderGeometry args={[0.09, 0.09, 1.6, 24]} /><meshStandardMaterial color="#9a9a9a" metalness={1} roughness={0.25} /></mesh>
      <mesh rotation-x={Math.PI / 2} position-z={0.42}><cylinderGeometry args={[0.16, 0.22, 0.22, 24]} /><meshStandardMaterial color={ORANGE} metalness={0.3} roughness={0.4} /></mesh>
      <group ref={rot} onPointerDown={click} onPointerOver={() => (document.body.style.cursor = 'pointer')} onPointerOut={() => (document.body.style.cursor = '')}>
        <mesh scale={[1, 1, 1.5]}><torusGeometry args={[1.3, 0.38, 20, 48]} /><meshStandardMaterial color="#1c1c1c" roughness={0.85} /></mesh>
        {grooves.map(z => <mesh key={z} position-z={z} scale={[1, 1, 1]}><torusGeometry args={[1.685, 0.025, 6, 48]} /><meshStandardMaterial color="#0b0b0b" roughness={1} /></mesh>)}
        <mesh rotation-x={Math.PI / 2}><cylinderGeometry args={[1.02, 1.02, 0.5, 48, 1, true]} /><meshStandardMaterial color="#d9d9d6" metalness={1} roughness={0.22} side={THREE.DoubleSide} /></mesh>
        <mesh position-z={0.25}><torusGeometry args={[1.0, 0.045, 10, 48]} /><meshStandardMaterial color="#efefec" metalness={1} roughness={0.15} /></mesh>
        <mesh position-z={0.08}><circleGeometry args={[1.0, 48]} /><meshStandardMaterial color="#2a2a2a" metalness={0.6} roughness={0.5} side={THREE.DoubleSide} /></mesh>
        {spokes.map(a => (
          <mesh key={a} position={[Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.16]} rotation-z={a}>
            <boxGeometry args={[0.86, 0.17, 0.08]} /><meshStandardMaterial color="#e3e3e0" metalness={1} roughness={0.2} />
          </mesh>
        ))}
        <mesh rotation-x={Math.PI / 2} position-z={0.2}><cylinderGeometry args={[0.24, 0.24, 0.14, 24]} /><meshStandardMaterial color="#cfcfcc" metalness={1} roughness={0.25} /></mesh>
        {/* heavy spot chalk mark on the tyre */}
        <mesh position={[Math.cos(heavyA) * 1.3, Math.sin(heavyA) * 1.3, 0.56]} rotation-z={heavyA}>
          <boxGeometry args={[0.36, 0.07, 0.02]} /><meshStandardMaterial color="#ff2b2b" emissive="#ff2b2b" emissiveIntensity={0.6} />
        </mesh>
        {weightA != null && (
          <mesh position={onRim(weightA)} rotation-z={weightA + Math.PI / 2}>
            <boxGeometry args={[0.3, 0.07, 0.1]} /><meshStandardMaterial color={ORANGE} metalness={0.5} roughness={0.3} emissive={ORANGE} emissiveIntensity={0.25} />
          </mesh>
        )}
      </group>
    </group>
  )
}

export default function BalancerScene(props) {
  return (
    <Canvas frameloop={props.active === false ? 'never' : 'always'} dpr={[1, 1.6]} camera={{ position: [0, 0, props.mob ? 8.4 : 7.6], fov: 34 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 6]} intensity={1.8} />
      <Wheel {...props} />
      <ContactShadows position={[0, -2.05, 0]} opacity={0.35} scale={8} blur={2.4} far={3} />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={2.5} position={[0, 5, 4]} scale={[10, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.4} position={[-5, 0, 3]} rotation-y={Math.PI / 2} scale={[6, 6, 1]} color="#ffe2d2" />
        <Lightformer form="rect" intensity={1} position={[5, -1, 2]} rotation-y={-Math.PI / 2} scale={[4, 4, 1]} color="#dfe8ff" />
      </Environment>
    </Canvas>
  )
}
