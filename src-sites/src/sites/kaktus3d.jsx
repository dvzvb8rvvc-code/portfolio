import React, { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows } from '@react-three/drei'

/* Cactus in a terracotta pot. Pointer = trimmer: spines under it get cut to the nozzle length,
   clippings fall, then spines slowly grow back (like hair). */

const FULL = 0.17
const PARTS = [
  // [x, y, z, radius, half-length of cylinder part, ribs, rows]
  [0, 1.05, 0, 0.52, 0.62, 14, 9],
  [-0.92, 1.18, 0, 0.27, 0.26, 10, 4],
  [0.86, 1.52, 0, 0.25, 0.2, 10, 3],
]
function buildSpines() {
  const out = []
  PARTS.forEach(([cx, cy, cz, r, h, ribs, rows]) => {
    for (let i = 0; i < ribs; i++) {
      const a = (i / ribs) * Math.PI * 2 + (i % 2) * 0.05
      for (let j = 0; j < rows; j++) {
        const y = -h + (j + (i % 2) * 0.5) * (2 * h / rows)
        if (y > h) continue
        out.push({ p: new THREE.Vector3(cx + Math.cos(a) * r, cy + y, cz + Math.sin(a) * r), n: new THREE.Vector3(Math.cos(a), 0, Math.sin(a)) })
      }
      // cap rings
      for (let k = 1; k <= 2; k++) {
        const phi = (k / 3) * (Math.PI / 2)
        if (k === 2 && i % 2) continue
        const n = new THREE.Vector3(Math.cos(a) * Math.cos(phi), Math.sin(phi), Math.sin(a) * Math.cos(phi))
        out.push({ p: new THREE.Vector3(cx, cy + h, cz).addScaledVector(n, r), n })
      }
    }
    out.push({ p: new THREE.Vector3(cx, cy + h + r, cz), n: new THREE.Vector3(0, 1, 0) })
  })
  return out
}

const UP = new THREE.Vector3(0, 1, 0)
const NCLIP = 90

function Cactus({ nozzle, onProgress, regrow, interactive }) {
  const root = useRef(), inst = useRef(), clips = useRef(), ring = useRef()
  const spines = useMemo(buildSpines, [])
  const N = spines.length
  const len = useRef(new Float32Array(N).fill(FULL))
  const target = useRef(new Float32Array(N).fill(FULL))
  const last = useRef(-10)
  const hit = useRef({ on: false, p: new THREE.Vector3() })
  const clip = useRef(Array.from({ length: NCLIP }, () => ({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3(), r: 0 })))
  const ci = useRef(0)
  const tmp = useMemo(() => ({ m: new THREE.Matrix4(), q: new THREE.Quaternion(), s: new THREE.Vector3(), v: new THREE.Vector3(), w: new THREE.Vector3() }), [])
  const spineGeo = useMemo(() => { const g = new THREE.ConeGeometry(0.011, 1, 5); g.translate(0, 0.5, 0); return g }, [])
  const green = useMemo(() => new THREE.MeshStandardMaterial({ color: '#3f8f5a', roughness: 0.55, flatShading: true }), [])
  const pot = useMemo(() => new THREE.MeshStandardMaterial({ color: '#d0663a', roughness: 0.75 }), [])
  const potDark = useMemo(() => new THREE.MeshStandardMaterial({ color: '#b5532c', roughness: 0.8 }), [])
  const potGeo = useMemo(() => new THREE.LatheGeometry([new THREE.Vector2(0, -0.02), new THREE.Vector2(0.48, 0), new THREE.Vector2(0.62, 0.62), new THREE.Vector2(0.6, 0.64)], 40), [])
  const { pointer, size } = useThree()
  const mob = size.width < 640
  const ang = useRef(0)
  const lastProg = useRef(-1)

  useEffect(() => { if (regrow) target.current.fill(FULL) }, [regrow])

  const trim = worldPoint => {
    if (!root.current) return
    const lp = root.current.worldToLocal(worldPoint.clone())
    const cut = nozzle
    let any = false
    for (let i = 0; i < N; i++) {
      const d = spines[i].p.distanceTo(lp)
      if (d < 0.26 && target.current[i] > cut + 0.005) {
        // spawn clipping at the old tip
        const c = clip.current[ci.current++ % NCLIP]
        c.life = 1; c.p.copy(spines[i].p).addScaledVector(spines[i].n, len.current[i] * 0.8)
        c.v.copy(spines[i].n).multiplyScalar(0.6 + Math.random() * 0.5); c.v.y += 0.4; c.r = Math.random() * 6
        target.current[i] = cut; len.current[i] = cut; any = true
      }
    }
    if (any) last.current = performance.now() / 1000
  }
  const onMove = e => { if (!interactive) return; e.stopPropagation(); hit.current.on = true; hit.current.p.copy(e.point); trim(e.point) }
  const onOut = () => { hit.current.on = false }

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime
    ang.current += dt * 0.22
    if (root.current) { root.current.rotation.y = ang.current + pointer.x * 0.5; root.current.rotation.x = 0.06 - pointer.y * 0.05 }
    // regrow after a pause
    const since = performance.now() / 1000 - last.current
    let sum = 0
    for (let i = 0; i < N; i++) {
      if (since > 4 && target.current[i] < FULL) target.current[i] = Math.min(FULL, target.current[i] + dt * 0.02)
      len.current[i] += (target.current[i] - len.current[i]) * Math.min(1, dt * 10)
      sum += len.current[i]
      const sp = spines[i]
      tmp.q.setFromUnitVectors(UP, sp.n)
      tmp.s.set(1, Math.max(0.002, len.current[i]), 1)
      tmp.m.compose(sp.p, tmp.q, tmp.s)
      inst.current.setMatrixAt(i, tmp.m)
    }
    inst.current.instanceMatrix.needsUpdate = true
    const prog = Math.round((1 - sum / (N * FULL)) / (1 - nozzle / FULL) * 100)
    const pc = Math.max(0, Math.min(100, prog))
    if (pc !== lastProg.current && onProgress) { lastProg.current = pc; onProgress(pc) }
    // clippings (in local space of root)
    clip.current.forEach((c, i) => {
      if (c.life > 0) {
        c.life -= dt * 0.9; c.v.y -= dt * 3.2; c.p.addScaledVector(c.v, dt); c.r += dt * 8
        if (c.p.y < 0.65) { c.p.y = 0.65; c.v.set(0, 0, 0) }
        tmp.q.setFromEuler(new THREE.Euler(c.r, c.r * 0.7, 0))
        tmp.s.setScalar(c.life > 0 ? 1 : 0)
        tmp.m.compose(c.p, tmp.q, tmp.s)
      } else tmp.m.makeScale(0, 0, 0)
      clips.current.setMatrixAt(i, tmp.m)
    })
    clips.current.instanceMatrix.needsUpdate = true
    if (ring.current) {
      ring.current.visible = hit.current.on && interactive
      ring.current.position.copy(hit.current.p)
      ring.current.lookAt(s.camera.position)
      ring.current.scale.setScalar(1 + Math.sin(t * 10) * 0.05)
    }
  })
  return (
    <>
      <group ref={root} scale={mob ? 0.85 : 1} position={[0, mob ? -1.0 : -1.1, 0]}>
        <mesh geometry={potGeo} material={pot} position={[0, -0.02, 0]} />
        <mesh material={potDark} position={[0, 0.66, 0]}><cylinderGeometry args={[0.68, 0.66, 0.16, 40]} /></mesh>
        <mesh position={[0, 0.745, 0]}><cylinderGeometry args={[0.6, 0.6, 0.02, 32]} /><meshStandardMaterial color="#4a3426" roughness={1} /></mesh>
        <group onPointerMove={onMove} onPointerOut={onOut}>
          <mesh material={green} position={[PARTS[0][0], PARTS[0][1], 0]}><capsuleGeometry args={[0.52, 1.24, 8, 14]} /></mesh>
          <mesh material={green} position={[PARTS[1][0], PARTS[1][1], 0]}><capsuleGeometry args={[0.27, 0.52, 6, 10]} /></mesh>
          <mesh material={green} position={[-0.6, 0.86, 0]} rotation-z={Math.PI / 2}><capsuleGeometry args={[0.2, 0.42, 6, 10]} /></mesh>
          <mesh material={green} position={[PARTS[2][0], PARTS[2][1], 0]}><capsuleGeometry args={[0.25, 0.4, 6, 10]} /></mesh>
          <mesh material={green} position={[0.58, 1.27, 0]} rotation-z={Math.PI / 2}><capsuleGeometry args={[0.18, 0.36, 6, 10]} /></mesh>
        </group>
        <instancedMesh ref={inst} args={[spineGeo, null, N]} frustumCulled={false}><meshStandardMaterial color="#f6eedb" roughness={0.4} /></instancedMesh>
        <instancedMesh ref={clips} args={[null, null, NCLIP]} frustumCulled={false}><boxGeometry args={[0.012, 0.07, 0.012]} /><meshStandardMaterial color="#f6eedb" /></instancedMesh>
      </group>
      <mesh ref={ring} visible={false}><ringGeometry args={[0.2, 0.235, 32]} /><meshBasicMaterial color="#e2582b" transparent opacity={0.9} depthTest={false} /></mesh>
    </>
  )
}

export default function CactusScene({ active = true, nozzle = 0.03, onProgress, regrow, interactive = true }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 0.6, 5.2], fov: 36 }} gl={{ antialias: true, alpha: true }} style={{ touchAction: 'pan-y' }}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 4]} intensity={2} color="#fff1d6" />
      <directionalLight position={[-4, 2, -3]} intensity={0.8} color="#ffcfa8" />
      <Cactus nozzle={nozzle} onProgress={onProgress} regrow={regrow} interactive={interactive} />
      <ContactShadows position={[0, -1.12, 0]} opacity={0.4} scale={5} blur={2.4} far={2} color="#3b2414" />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={2} position={[0, 5, 3]} scale={[8, 2, 1]} color="#fff6e6" />
        <Lightformer form="rect" intensity={1} position={[-5, 1, 0]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} color="#ffd2a8" />
      </Environment>
    </Canvas>
  )
}
