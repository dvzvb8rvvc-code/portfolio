import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows } from '@react-three/drei'

/* a pearly infinity loop; three beads (hair · nails · care) travel around it */
class Lemniscate extends THREE.Curve {
  getPoint(u, target = new THREE.Vector3()) {
    const t = u * Math.PI * 2, s = Math.sin(t), d = 1 + s * s
    return target.set((1.75 * Math.cos(t)) / d, (1.75 * s * Math.cos(t)) / d, 0.32 * s)
  }
}
const BEADS = [['#ff9f7a', 0], ['#a88bff', 0.33], ['#4fd1a5', 0.66]]

function Loop() {
  const mob = useThree(s => s.size.width) < 640
  const root = useRef(), beads = useRef([])
  const curve = useMemo(() => new Lemniscate(), [])
  const geo = useMemo(() => new THREE.TubeGeometry(curve, 260, 0.26, 24, true), [curve])
  const v = useMemo(() => new THREE.Vector3(), [])
  useFrame((st, dt) => {
    const t = st.clock.elapsedTime, k = 1 - Math.exp(-Math.min(dt, 0.1) * 3)
    root.current.rotation.y += (Math.sin(t * 0.35) * 0.45 + st.pointer.x * 0.5 - root.current.rotation.y) * k
    root.current.rotation.x += (-0.25 + Math.cos(t * 0.3) * 0.12 - st.pointer.y * 0.3 - root.current.rotation.x) * k
    root.current.position.y = Math.sin(t * 0.8) * 0.06
    beads.current.forEach((m, i) => { if (!m) return; curve.getPoint((t * 0.06 + BEADS[i][1]) % 1, v); m.position.copy(v) })
  })
  return (
    <group ref={root} scale={mob ? 0.78 : 1}>
      <mesh geometry={geo}>
        <meshPhysicalMaterial color="#f6eefc" roughness={0.18} metalness={0.15} clearcoat={1} clearcoatRoughness={0.1} iridescence={1} iridescenceIOR={1.5} iridescenceThicknessRange={[200, 700]} />
      </mesh>
      {BEADS.map(([c], i) => (
        <mesh key={c} ref={el => (beads.current[i] = el)}>
          <sphereGeometry args={[0.36, 48, 48]} />
          <meshPhysicalMaterial color={c} roughness={0.2} clearcoat={1} emissive={c} emissiveIntensity={0.18} />
        </mesh>
      ))}
    </group>
  )
}

export default function LoopScene({ active }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 0, 7], fov: 35 }} gl={{ antialias: true, alpha: true }} style={{ pointerEvents: 'none' }}
      eventSource={typeof document !== 'undefined' ? document.getElementById('root') : undefined} eventPrefix="client">
      <ambientLight intensity={0.5} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} color="#fff4ea" position={[0, 5, 3]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={2.2} color="#d9c8ff" position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={2} color="#ffd2bd" position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="ring" intensity={1.4} color="#c8fff0" position={[0, -3, 4]} scale={2.5} />
      </Environment>
      <Loop />
      <ContactShadows position={[0, -1.7, 0]} opacity={0.25} scale={9} blur={2.8} far={3} resolution={256} color="#3b1f52" />
    </Canvas>
  )
}
