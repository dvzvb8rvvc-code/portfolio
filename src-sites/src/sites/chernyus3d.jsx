import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'

/* straight razor: black scales + steel blade that swings open on load and follows scroll / pointer */
function bladeShape() {
  const s = new THREE.Shape()
  s.moveTo(-0.05, 0.09)
  s.lineTo(0.38, 0.13)
  s.lineTo(2.05, 0.15)
  s.quadraticCurveTo(2.32, 0.14, 2.3, -0.08)
  s.quadraticCurveTo(2.26, -0.34, 2.12, -0.37)
  s.lineTo(0.62, -0.35)
  s.quadraticCurveTo(0.42, -0.3, 0.36, -0.12)
  s.lineTo(-0.05, -0.08)
  s.quadraticCurveTo(-0.14, 0, -0.05, 0.09)
  return s
}
function scaleShape() {
  const s = new THREE.Shape()
  s.moveTo(0.18, 0.12)
  s.quadraticCurveTo(0.24, 0, 0.18, -0.12)
  s.quadraticCurveTo(-1.2, -0.25, -2.55, -0.16)
  s.quadraticCurveTo(-2.72, 0, -2.55, 0.16)
  s.quadraticCurveTo(-1.2, 0.25, 0.18, 0.12)
  return s
}

function Razor({ progress, open, mobile }) {
  const g = useRef(), blade = useRef()
  const bGeo = useMemo(() => { const x = new THREE.ExtrudeGeometry(bladeShape(), { depth: 0.035, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2, curveSegments: 24 }); x.translate(0, 0, -0.0175); return x }, [])
  const sGeo = useMemo(() => new THREE.ExtrudeGeometry(scaleShape(), { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3, curveSegments: 28 }), [])
  const edge = useMemo(() => { const x = new THREE.BoxGeometry(1.5, 0.035, 0.012); return x }, [])
  useFrame((st, dt) => {
    const k = Math.min(1, dt * 4)
    const p = progress ? progress.get() : 0
    open.current += (1 - open.current) * Math.min(1, dt * 1.4)
    if (blade.current) blade.current.rotation.z = THREE.MathUtils.lerp(Math.PI * 0.97, -0.22, open.current)
    if (g.current) {
      const px = st.pointer.x, py = st.pointer.y
      g.current.rotation.x += ((0.12 - py * 0.12 + p * 0.7) - g.current.rotation.x) * k
      g.current.rotation.y += ((-0.25 + px * 0.3 - p * 0.5) - g.current.rotation.y) * k
      g.current.rotation.z += ((0.38 - p * 0.3) - g.current.rotation.z) * k
      g.current.position.y = Math.sin(st.clock.elapsedTime * 0.7) * 0.05
    }
  })
  return (
    <group ref={g} position={[mobile ? -0.1 : -0.45, mobile ? 0.1 : 0.15, 0]} scale={0.8}>
      <group position={[0.2, 0, 0]}>
        <mesh geometry={sGeo} position={[0, 0, 0.035]}><meshStandardMaterial color="#2b2420" roughness={0.28} metalness={0.25} /></mesh>
        <mesh geometry={sGeo} position={[0, 0, -0.125]}><meshStandardMaterial color="#2b2420" roughness={0.28} metalness={0.25} /></mesh>
        {[[0, 0], [-2.45, 0]].map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.045, 0.045, 0.32, 20]} /><meshStandardMaterial color="#c8925a" metalness={1} roughness={0.25} /></mesh>
        ))}
        <group ref={blade}>
          <mesh geometry={bGeo}><meshStandardMaterial color="#e8eaee" metalness={1} roughness={0.14} /></mesh>
          <mesh geometry={edge} position={[1.38, -0.355, 0]}><meshStandardMaterial color="#ffffff" metalness={1} roughness={0.05} /></mesh>
          <mesh position={[0.2, -0.005, 0]}><boxGeometry args={[0.32, 0.12, 0.05]} /><meshStandardMaterial color="#b7bac0" metalness={1} roughness={0.35} /></mesh>
        </group>
      </group>
    </group>
  )
}

export default function RazorScene({ progress, active = true, mobile }) {
  const open = useRef(0)
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 0, mobile ? 6.4 : 8.4], fov: 30 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[2, 3, 4]} intensity={1.4} color="#ffe9cc" />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={4} position={[0, 3, 4]} scale={[10, 0.8, 1]} />
        <Lightformer form="rect" intensity={2} color="#ffd2a1" position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 1.5, 1]} />
        <Lightformer form="rect" intensity={1.4} position={[5, -2, 1]} rotation-y={-Math.PI / 2} scale={[4, 3, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[1, 0, 6]} scale={[6, 3, 1]} />
        <Lightformer form="ring" intensity={2} color="#c8925a" position={[0, -3, 3]} scale={2} />
      </Environment>
      <Razor progress={progress} open={open} mobile={mobile} />
    </Canvas>
  )
}
