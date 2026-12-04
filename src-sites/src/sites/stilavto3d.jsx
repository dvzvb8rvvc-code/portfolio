import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows } from '@react-three/drei'

/* an alloy rim: scuffed and bent -> straightened -> repainted -> tyre goes on */
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ss = (a, b, v) => { const t = cl((v - a) / (b - a)); return t * t * (3 - 2 * t) }
export const FIN = {
  silver: { c: '#cfd2d6', m: 0.95, r: 0.2 },
  graphite: { c: '#55585e', m: 0.85, r: 0.28 },
  gloss: { c: '#141416', m: 0.55, r: 0.12 },
  matte: { c: '#222224', m: 0.25, r: 0.72 },
  bronze: { c: '#8f6b3e', m: 0.9, r: 0.26 },
  white: { c: '#e9e7e2', m: 0.2, r: 0.3 },
}
const WORN = new THREE.Color('#8d8a84')
const tmp = new THREE.Color()

function Rim({ progress, finish = 'graphite', still = false }) {
  const root = useRef(), wheel = useRef(), spin = useRef(), tyre = useRef(), dmg = useRef()
  const { size } = useThree()
  const lathe = useMemo(() => {
    const pts = [[0.84, -0.42], [0.93, -0.41], [0.95, -0.36], [0.88, -0.3], [0.86, 0], [0.88, 0.3], [0.95, 0.35], [1.0, 0.38], [1.02, 0.42], [0.97, 0.45], [0.9, 0.43]]
    return new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 72)
  }, [])
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#8d8a84', metalness: 0.6, roughness: 0.6 }), [])
  const rub = useMemo(() => new THREE.MeshStandardMaterial({ color: '#16171a', roughness: 0.85, metalness: 0 }), [])
  const spokeGeo = useMemo(() => {
    const sh = new THREE.Shape(); sh.moveTo(0.22, -0.03); sh.lineTo(0.9, -0.075); sh.lineTo(0.9, 0.075); sh.lineTo(0.22, 0.03); sh.closePath()
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 2 }); g.translate(0, 0, -0.03); return g
  }, [])
  const spokes = useMemo(() => Array.from({ length: 10 }, (_, i) => ((Math.floor(i / 2) / 5) * Math.PI * 2) + (i % 2 ? 0.11 : -0.11)), [])
  const marks = useMemo(() => [[0.4, 0.5], [0.62, 0.3], [0.95, 0.42], [2.5, 0.6], [2.75, 0.35], [4.6, 0.5]], [])
  useFrame((st, dt) => {
    const p = still ? 0.75 : progress.get(), t = st.clock.elapsedTime, mob = size.width < 768, k = 1 - Math.exp(-Math.min(dt, 0.1) * 5)
    const wob = 1 - ss(0.32, 0.5, p), paint = ss(0.56, 0.72, p), tin = ss(0.78, 0.92, p)
    const f = FIN[finish] || FIN.graphite
    tmp.copy(WORN).lerp(new THREE.Color(f.c), still ? 1 : paint)
    mat.color.lerp(tmp, k * 1.6)
    mat.metalness += ((still ? f.m : THREE.MathUtils.lerp(0.6, f.m, paint)) - mat.metalness) * k
    mat.roughness += ((still ? f.r : THREE.MathUtils.lerp(0.62, f.r, paint)) - mat.roughness) * k
    const sc = (still ? (mob ? 1.35 : 1.5) : mob ? 0.92 : 1.18) * (1 - tin * 0.2)
    root.current.scale.setScalar(sc)
    root.current.position.set(still || mob ? 0 : 1.55, still ? 0.05 : mob ? 0.1 : 0.05, 0)
    const yaw = still ? -0.35 : THREE.MathUtils.lerp(-0.55, -0.25, ss(0.0, 0.3, p)) - ss(0.78, 0.96, p) * 0.2
    root.current.rotation.y += (yaw + st.pointer.x * 0.18 - root.current.rotation.y) * k
    root.current.rotation.x += (0.08 - st.pointer.y * 0.1 - root.current.rotation.x) * k
    // bent rim wobbles until it is straightened
    wheel.current.rotation.x = Math.sin(t * 5) * 0.07 * wob
    wheel.current.rotation.y = Math.cos(t * 5) * 0.05 * wob
    spin.current.rotation.z = -t * (still ? 0.25 : 0.35 + tin * 1.6)
    dmg.current.visible = !still && paint < 0.98
    dmg.current.scale.setScalar(Math.max(0.001, 1 - paint))
    tyre.current.visible = !still && tin > 0.01
    tyre.current.position.z = (1 - tin) * -3.2
    tyre.current.scale.setScalar(0.85 + tin * 0.15)
  })
  return (
    <group ref={root}>
      <group ref={wheel}>
        <group ref={spin}>
          <mesh geometry={lathe} material={mat} rotation-x={Math.PI / 2} />
          {spokes.map((a, i) => (
            <mesh key={i} material={mat} geometry={spokeGeo} position-z={0.3} rotation={[0, 0.1, a, 'ZYX']} />
          ))}
          <mesh material={mat} rotation-x={Math.PI / 2} position-z={0.28}><cylinderGeometry args={[0.24, 0.27, 0.16, 40]} /></mesh>
          <mesh rotation-x={Math.PI / 2} position-z={0.37}><cylinderGeometry args={[0.1, 0.1, 0.03, 32]} /><meshStandardMaterial color="#1b1b1d" metalness={0.6} roughness={0.3} /></mesh>
          {[0, 1, 2, 3, 4].map(i => { const a = (i / 5) * Math.PI * 2 + Math.PI / 5; return (
            <mesh key={i} rotation-x={Math.PI / 2} position={[Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0.37]}><cylinderGeometry args={[0.028, 0.028, 0.04, 12]} /><meshStandardMaterial color="#c9c9c9" metalness={1} roughness={0.2} /></mesh>) })}
          <mesh rotation-x={Math.PI / 2} position-z={-0.12}><cylinderGeometry args={[0.7, 0.7, 0.06, 48]} /><meshStandardMaterial color="#6d6f73" metalness={0.9} roughness={0.35} /></mesh>
          <mesh rotation-x={Math.PI / 2} position-z={-0.08}><cylinderGeometry args={[0.36, 0.36, 0.08, 40]} /><meshStandardMaterial color="#2a2b2e" metalness={0.7} roughness={0.4} /></mesh>
          <group ref={dmg}>
            {marks.map(([a, l], i) => (
              <mesh key={i} position={[Math.cos(a) * 1.0, Math.sin(a) * 1.0, 0.43]} rotation-z={a + Math.PI / 2}>
                <boxGeometry args={[l * 0.5, 0.03, 0.03]} /><meshStandardMaterial color="#3b3631" roughness={1} />
              </mesh>
            ))}
          </group>
          <group ref={tyre}>
            <mesh material={rub} scale={[1, 1, 1.25]}><torusGeometry args={[1.2, 0.28, 24, 72]} /></mesh>
            {Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2; return (
              <mesh key={i} material={rub} position={[Math.cos(a) * 1.45, Math.sin(a) * 1.45, 0]} rotation-z={a}><boxGeometry args={[0.04, 0.09, 0.56]} /></mesh>) })}
          </group>
        </group>
      </group>
    </group>
  )
}

export default function RimScene({ progress, active, finish, still }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 0.2, 7], fov: 32 }} gl={{ antialias: true, alpha: true }} style={{ pointerEvents: 'none' }}
      eventSource={typeof document !== 'undefined' ? document.getElementById('root') : undefined} eventPrefix="client">
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 6]} intensity={1.2} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} position={[0, 5, 2]} scale={[12, 1.5, 1]} />
        <Lightformer form="rect" intensity={2.4} position={[-5, 0.5, 3]} rotation-y={Math.PI / 2.4} scale={[7, 1.2, 1]} />
        <Lightformer form="rect" intensity={2} color="#ffe2b8" position={[5, -1, 3]} rotation-y={-Math.PI / 2.4} scale={[7, 2, 1]} />
        <Lightformer form="ring" intensity={1.5} position={[0, 0, 6]} scale={3} />
      </Environment>
      <Rim progress={progress} finish={finish} still={still} />
      <ContactShadows position={[0, -1.85, 0]} opacity={0.35} scale={10} blur={2.6} far={3} resolution={256} />
    </Canvas>
  )
}
