import React, { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows } from '@react-three/drei'

/* Toy dog made of soft shapes + fur puffs. Stages: 0 arrived (messy), 1 wash (wet, drops),
   2 dry (fluffed, jiggling), 3 groomed (tidy, bow). Petting = hover/drag: tail wags faster. */

const STAGE = [
  { s: 1.0, jit: 0.09, col: '#c99f74' },
  { s: 0.42, jit: 0.0, col: '#8f6a4b' },
  { s: 1.28, jit: 0.04, col: '#f0caa0' },
  { s: 0.78, jit: 0.0, col: '#f3c896' },
]
const rnd = (a => () => { a = (a * 16807) % 2147483647; return a / 2147483647 })(7)

function buildPuffs() {
  const out = []
  // body: capsule along x, radius .55, half-length .5, center (0, .95, 0)
  for (let i = 0; i < 110; i++) {
    const x = -0.75 + rnd() * 1.5, a = rnd() * Math.PI * 2
    const n = new THREE.Vector3(0, Math.cos(a), Math.sin(a))
    if (Math.abs(x) > 0.5) { const sx = Math.sign(x); n.x = sx * (Math.abs(x) - 0.5) / 0.25 * 0.8; n.normalize() }
    if (n.y < -0.55) continue
    out.push({ p: new THREE.Vector3(Math.max(-0.95, Math.min(0.95, x)), 0.95, 0).addScaledVector(n, 0.5), n, j: rnd() * 6.28, sz: 0.75 + rnd() * 0.5 })
  }
  // head top & back (keep face clear)
  for (let i = 0; i < 46; i++) {
    const u = rnd() * Math.PI * 2, v = Math.acos(2 * rnd() - 1)
    const n = new THREE.Vector3(Math.sin(v) * Math.cos(u), Math.cos(v), Math.sin(v) * Math.sin(u))
    if (n.x > 0.35 && n.y < 0.55) continue
    if (n.y < -0.4) continue
    out.push({ p: new THREE.Vector3(1.05, 1.6, 0).addScaledVector(n, 0.44), n, j: rnd() * 6.28, sz: 0.6 + rnd() * 0.4 })
  }
  return out
}

function Dog({ stage, onHappy, onBoop }) {
  const root = useRef(), head = useRef(), tail = useRef(), puffs = useRef(), drops = useRef(), bow = useRef(), bodyG = useRef()
  const P = useMemo(buildPuffs, [])
  const D = useMemo(() => Array.from({ length: 36 }, () => ({ p: new THREE.Vector3(-1 + rnd() * 2.4, 3 + rnd() * 2, -0.6 + rnd() * 1.2), v: 1.5 + rnd() * 2 })), [])
  const furMat = useMemo(() => new THREE.MeshStandardMaterial({ color: STAGE[0].col, roughness: 0.85, flatShading: true }), [])
  const skin = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e2b384', roughness: 0.7 }), [])
  const dark = useMemo(() => new THREE.MeshStandardMaterial({ color: '#1d1b3a', roughness: 0.3 }), [])
  const happy = useRef(0), cur = useRef({ s: 1, jit: 0.09 }), squash = useRef(0), lastH = useRef(-1)
  const col = useMemo(() => new THREE.Color(), [])
  const tmp = useMemo(() => ({ m: new THREE.Matrix4(), q: new THREE.Quaternion(), e: new THREE.Euler(), s: new THREE.Vector3(), v: new THREE.Vector3() }), [])
  const { pointer, size } = useThree()
  const mob = size.width < 640

  const pet = e => { e.stopPropagation(); happy.current = Math.min(1, happy.current + 0.03) }
  const boop = e => { e.stopPropagation(); squash.current = 1; happy.current = Math.min(1, happy.current + 0.2); onBoop && onBoop() }

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime
    const st = STAGE[stage]
    cur.current.s += (st.s - cur.current.s) * Math.min(1, dt * 4)
    cur.current.jit += (st.jit - cur.current.jit) * Math.min(1, dt * 4)
    col.set(st.col); furMat.color.lerp(col, Math.min(1, dt * 3))
    skin.color.lerp(col.set(stage === 1 ? '#b98d63' : '#e2b384'), Math.min(1, dt * 3))
    happy.current = Math.max(0, happy.current - dt * 0.04)
    const h = Math.round(happy.current * 10)
    if (h !== lastH.current) { lastH.current = h; onHappy && onHappy(h) }
    squash.current = Math.max(0, squash.current - dt * 3)
    const sq = Math.sin(squash.current * Math.PI) * 0.12
    if (bodyG.current) bodyG.current.scale.set(1 + sq, 1 - sq, 1 + sq)
    if (root.current) root.current.rotation.y = -0.55 + pointer.x * 0.35 + Math.sin(t * 0.4) * 0.05
    if (head.current) { head.current.rotation.z = pointer.y * 0.25 + Math.sin(t * 1.3) * 0.03; head.current.rotation.x = Math.sin(t * 0.9) * 0.08 + happy.current * Math.sin(t * 3) * 0.12 }
    if (tail.current) { const sp = 4 + happy.current * 16; tail.current.rotation.y = Math.sin(t * sp) * (0.25 + happy.current * 0.6); tail.current.rotation.z = 0.9 + (stage === 1 ? -0.6 : 0) }
    // puffs
    const shake = stage === 2 ? 0.05 : 0
    P.forEach((f, i) => {
      const j = cur.current.jit
      tmp.v.copy(f.p).addScaledVector(f.n, (cur.current.s - 1) * 0.12 + Math.sin(t * 22 + f.j) * shake)
      tmp.v.x += Math.sin(f.j * 3) * j; tmp.v.z += Math.cos(f.j * 5) * j
      tmp.e.set(f.j, f.j * 2, f.j * 0.5); tmp.q.setFromEuler(tmp.e)
      tmp.s.setScalar(0.2 * cur.current.s * f.sz * (stage === 3 ? 0.95 + 0 * f.sz : 1))
      tmp.m.compose(tmp.v, tmp.q, tmp.s)
      puffs.current.setMatrixAt(i, tmp.m)
    })
    puffs.current.instanceMatrix.needsUpdate = true
    // drops
    D.forEach((d, i) => {
      if (stage === 1) { d.p.y -= d.v * dt; if (d.p.y < 0) d.p.y = 2.8 + rnd() * 0.8 }
      tmp.s.setScalar(stage === 1 ? 1 : 0)
      tmp.q.identity(); tmp.m.compose(d.p, tmp.q, tmp.s)
      drops.current.setMatrixAt(i, tmp.m)
    })
    drops.current.instanceMatrix.needsUpdate = true
    if (bow.current) { const k = stage === 3 ? 1 : 0; bow.current.scale.lerp(tmp.v.setScalar(k + 0.0001), Math.min(1, dt * 6)) }
  })

  return (
    <group ref={root} position={[mob ? -0.15 : -0.2, mob ? -1.25 : -1.1, 0]} scale={mob ? 0.82 : 1}>
      <group ref={bodyG} onPointerMove={pet} onPointerDown={boop}>
        {/* body */}
        <mesh material={skin} position={[0, 0.95, 0]} rotation-z={Math.PI / 2}><capsuleGeometry args={[0.5, 1.0, 8, 20]} /></mesh>
        {/* legs */}
        {[[0.5, 0.25], [0.5, -0.25], [-0.5, 0.25], [-0.5, -0.25]].map(([x, z], i) => (
          <group key={i} position={[x, 0.35, z]}>
            <mesh material={skin}><capsuleGeometry args={[0.15, 0.45, 6, 12]} /></mesh>
            <mesh material={skin} position={[0.05, -0.32, 0]} scale={[1.3, 0.7, 1]}><sphereGeometry args={[0.17, 16, 12]} /></mesh>
          </group>
        ))}
        {/* tail */}
        <group ref={tail} position={[-0.95, 1.15, 0]}>
          <mesh material={furMat} position={[0, 0.3, 0]}><capsuleGeometry args={[0.11, 0.42, 6, 10]} /></mesh>
          <mesh material={furMat} position={[0, 0.62, 0]}><icosahedronGeometry args={[0.2, 1]} /></mesh>
        </group>
        {/* head */}
        <group ref={head} position={[1.05, 1.6, 0]}>
          <mesh material={skin}><sphereGeometry args={[0.46, 32, 24]} /></mesh>
          <mesh material={skin} position={[0.4, -0.12, 0]} scale={[1.25, 0.85, 1]}><sphereGeometry args={[0.24, 24, 16]} /></mesh>
          <mesh material={dark} position={[0.7, -0.06, 0]}><sphereGeometry args={[0.085, 16, 12]} /></mesh>
          <mesh material={dark} position={[0.33, 0.1, 0.25]}><sphereGeometry args={[0.065, 16, 12]} /></mesh>
          <mesh material={dark} position={[0.33, 0.1, -0.25]}><sphereGeometry args={[0.065, 16, 12]} /></mesh>
          <mesh material={furMat} position={[-0.08, 0.02, 0.42]} rotation-x={0.5} scale={[0.6, 1.5, 0.6]}><sphereGeometry args={[0.2, 16, 12]} /></mesh>
          <mesh material={furMat} position={[-0.08, 0.02, -0.42]} rotation-x={-0.5} scale={[0.6, 1.5, 0.6]}><sphereGeometry args={[0.2, 16, 12]} /></mesh>
          <group ref={bow} position={[-0.05, 0.5, 0.12]} scale={0.0001}>
            <mesh position={[0, 0, 0.12]} rotation-x={Math.PI / 2}><coneGeometry args={[0.12, 0.22, 4]} /><meshStandardMaterial color="#ff5c8a" roughness={0.4} /></mesh>
            <mesh position={[0, 0, -0.12]} rotation-x={-Math.PI / 2}><coneGeometry args={[0.12, 0.22, 4]} /><meshStandardMaterial color="#ff5c8a" roughness={0.4} /></mesh>
            <mesh><sphereGeometry args={[0.06, 12, 8]} /><meshStandardMaterial color="#ff2f6d" /></mesh>
          </group>
        </group>
        <instancedMesh ref={puffs} args={[null, furMat, P.length]} frustumCulled={false}><icosahedronGeometry args={[1, 1]} /></instancedMesh>
      </group>
      <instancedMesh ref={drops} args={[null, null, D.length]} frustumCulled={false}>
        <sphereGeometry args={[0.035, 8, 6]} /><meshStandardMaterial color="#7fc8ff" transparent opacity={0.85} roughness={0.1} />
      </instancedMesh>
    </group>
  )
}

export default function DogScene({ active = true, stage = 0, onHappy, onBoop }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 0.5, 5.4], fov: 36 }} gl={{ antialias: true, alpha: true }} style={{ touchAction: 'pan-y' }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={1.8} color="#fff4e6" />
      <Dog stage={stage} onHappy={onHappy} onBoop={onBoop} />
      <ContactShadows position={[0, -1.12, 0]} opacity={0.35} scale={6} blur={2.6} far={2} color="#1d1b3a" />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={2} position={[0, 5, 3]} scale={[8, 2, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.2} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} color="#d9ccff" />
        <Lightformer form="rect" intensity={1} position={[5, 1, 1]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} color="#ffd9c7" />
      </Environment>
    </Canvas>
  )
}
