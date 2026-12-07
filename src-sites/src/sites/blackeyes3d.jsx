import React, { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'

/* BLACK EYES: a single stylised eye. The eyeball follows the pointer, lids blink (tap = blink),
   lashes on the upper lid are rebuilt live for the chosen effect: own lashes / lamination / 1D / 2D,
   curl C / D / L and length in mm. */

const R = 1.06 // lid radius
const NL = 44 // lash roots
const SPAN = 1.22

const CURVES = {
  nat: [[0, 0, 0], [0, -0.02, 0.5], [0, 0.1, 1]],
  lam: [[0, 0, 0], [0, 0.22, 0.42], [0, 0.78, 0.7]],
  C: [[0, 0, 0], [0, 0.04, 0.55], [0, 0.46, 0.95]],
  D: [[0, 0, 0], [0, 0.1, 0.5], [0, 0.72, 0.84]],
  L: [[0, 0, 0], [0, 0.02, 0.48], [0, 0.32, 0.64], [0, 0.88, 0.74]],
}
function lashGeo(key) {
  const pts = CURVES[key].map(p => new THREE.Vector3(...p))
  const curve = new THREE.CatmullRomCurve3(pts)
  const seg = 14, rad = 4
  const g = new THREE.TubeGeometry(curve, seg, 0.02, rad, false)
  const pos = g.attributes.position, c = new THREE.Vector3(), v = new THREE.Vector3()
  for (let i = 0; i <= seg; i++) {
    const t = i / seg
    curve.getPointAt(t, c)
    for (let j = 0; j <= rad; j++) {
      const k = i * (rad + 1) + j
      v.fromBufferAttribute(pos, k).sub(c).multiplyScalar(1 - 0.88 * t).add(c)
      pos.setXYZ(k, v.x, v.y, v.z)
    }
  }
  g.computeVertexNormals()
  return g
}

function irisGeo() {
  const g = new THREE.SphereGeometry(1.004, 48, 26, 0, Math.PI * 2, 0, 0.52)
  g.rotateX(Math.PI / 2)
  const p = g.attributes.position, col = new Float32Array(p.count * 3)
  const a = new THREE.Color('#2a1408'), m = new THREE.Color('#7a4a22'), o = new THREE.Color('#b9864a'), ring = new THREE.Color('#1a0d06'), blk = new THREE.Color('#050404')
  const c = new THREE.Color()
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i)
    const th = Math.acos(Math.min(1, z / 1.004))
    const ang = Math.atan2(y, x)
    const st = 0.5 + 0.5 * Math.sin(ang * 37 + Math.sin(ang * 11) * 2) * Math.sin(ang * 23)
    if (th < 0.17) c.copy(blk)
    else if (th < 0.21) c.copy(a)
    else if (th < 0.44) { const t = (th - 0.21) / 0.23; c.copy(o).lerp(m, t).lerp(a, st * 0.45) }
    else c.copy(ring)
    col.set([c.r, c.g, c.b], i * 3)
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  return g
}

const EFFECTS = {
  nat: { curl: 'nat', len: 0.2, dbl: false, thick: 0.8 },
  lam: { curl: 'lam', len: 0.23, dbl: false, thick: 1.05 },
  '1d': { dbl: false, thick: 1 },
  '2d': { dbl: true, thick: 0.9 },
}

function Eye({ effect, curl, mm, blinkReq }) {
  const root = useRef(), ball = useRef(), up = useRef(), low = useRef()
  const { size, pointer } = useThree()
  const mob = size.width < 560
  const geos = useMemo(() => Object.fromEntries(Object.keys(CURVES).map(k => [k, lashGeo(k)])), [])
  const iris = useMemo(irisGeo, [])
  const lashMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#0b0909', roughness: 0.38, metalness: 0.1 }), [])
  const inst = useMemo(() => { const m = new THREE.InstancedMesh(geos.C, lashMat, NL * 2); m.frustumCulled = false; return m }, [geos, lashMat])
  const cur = useRef(new Float32Array(NL * 2).fill(0.01))
  const blink = useRef({ t: 1, next: 2.2 })
  const tmp = useMemo(() => ({ m: new THREE.Matrix4(), b: new THREE.Matrix4(), q: new THREE.Quaternion(), s: new THREE.Vector3(), p: new THREE.Vector3(), o: new THREE.Vector3(), u: new THREE.Vector3(0, 1, 0), x: new THREE.Vector3(), yq: new THREE.Quaternion(), Y: new THREE.Vector3(0, 1, 0) }), [])

  const cfg = EFFECTS[effect]
  const key = cfg.curl || curl
  const L = cfg.len || 0.2 + (mm - 7) * 0.034
  useEffect(() => { inst.geometry = geos[key]; for (let i = 0; i < cur.current.length; i++) cur.current[i] *= 0.45 }, [key, effect, inst, geos])
  useEffect(() => { if (blinkReq) blink.current.t = 0 }, [blinkReq])
  useEffect(() => () => { Object.values(geos).forEach(g => g.dispose()); iris.dispose() }, [geos, iris])

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime
    // blink
    const bl = blink.current
    if (t > bl.next && bl.t >= 1) { bl.t = 0; bl.next = t + 3 + Math.random() * 3 }
    if (bl.t < 1) bl.t = Math.min(1, bl.t + dt / 0.26)
    const close = bl.t < 1 ? Math.sin(bl.t * Math.PI) : 0
    up.current.rotation.x = THREE.MathUtils.lerp(-0.6, 0.44, close)
    low.current.rotation.x = THREE.MathUtils.lerp(0.46, 0.4, close)
    // gaze
    ball.current.rotation.y += (pointer.x * 0.42 - ball.current.rotation.y) * Math.min(1, dt * 6)
    ball.current.rotation.x += (-pointer.y * 0.26 - ball.current.rotation.x) * Math.min(1, dt * 6)
    root.current.rotation.y += (pointer.x * 0.16 + Math.sin(t * 0.3) * 0.05 - root.current.rotation.y) * Math.min(1, dt * 3)
    root.current.rotation.x += (-pointer.y * 0.08 - root.current.rotation.x) * Math.min(1, dt * 3)
    // lashes
    const n = cfg.dbl ? NL * 2 : NL
    inst.count = n
    for (let i = 0; i < n; i++) {
      const k = i % NL, second = i >= NL
      const u = k / (NL - 1)
      const phi = -SPAN + u * SPAN * 2 + (second ? 0.012 : 0)
      const outer = 0.72 + 0.42 * Math.pow(u, 1.6) - 0.1 * Math.pow(1 - u, 3)
      const jitter = 0.92 + 0.16 * Math.abs(Math.sin(k * 12.9898) * 43758.5453 % 1)
      const target = L * outer * jitter * (second ? 0.88 : 1)
      cur.current[i] += (target - cur.current[i]) * Math.min(1, dt * 7)
      tmp.p.set(Math.sin(phi) * R, -0.006, Math.cos(phi) * R)
      tmp.o.set(Math.sin(phi), 0, Math.cos(phi))
      tmp.x.crossVectors(tmp.u, tmp.o).normalize()
      tmp.b.makeBasis(tmp.x, tmp.u, tmp.o)
      tmp.q.setFromRotationMatrix(tmp.b)
      if (cfg.dbl) { tmp.yq.setFromAxisAngle(tmp.Y, second ? 0.16 : -0.1); tmp.q.multiply(tmp.yq) }
      const l = Math.max(0.002, cur.current[i])
      tmp.s.set(l * cfg.thick, l, l)
      tmp.m.compose(tmp.p, tmp.q, tmp.s)
      inst.setMatrixAt(i, tmp.m)
    }
    inst.instanceMatrix.needsUpdate = true
  })

  return (
    <group ref={root} scale={mob ? 0.72 : 0.92} position={[0, mob ? -0.12 : -0.12, 0]}>
      <group ref={ball}>
        <mesh><sphereGeometry args={[1, 48, 32]} /><meshPhysicalMaterial color="#f1e8e2" roughness={0.25} clearcoat={1} clearcoatRoughness={0.05} /></mesh>
        <mesh geometry={iris}><meshPhysicalMaterial vertexColors roughness={0.35} clearcoat={1} clearcoatRoughness={0.03} /></mesh>
      </group>
      <group ref={up} rotation-x={-0.6}>
        <mesh><sphereGeometry args={[R, 48, 18, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#d7a088" roughness={0.6} side={THREE.DoubleSide} /></mesh>
        <mesh rotation-x={Math.PI / 2}><torusGeometry args={[R, 0.035, 10, 64]} /><meshStandardMaterial color="#1a0f0c" roughness={0.5} /></mesh>
        <primitive object={inst} />
      </group>
      <group ref={low} rotation-x={0.46}>
        <mesh><sphereGeometry args={[R, 48, 18, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} /><meshStandardMaterial color="#d39b84" roughness={0.65} side={THREE.DoubleSide} /></mesh>
        <mesh rotation-x={Math.PI / 2}><torusGeometry args={[R, 0.03, 10, 64]} /><meshStandardMaterial color="#c98977" roughness={0.5} /></mesh>
      </group>
    </group>
  )
}

export default function EyeScene({ active = true, effect = '1d', curl = 'C', mm = 10, blinkReq = 0 }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 0.1, 5.6], fov: 32 }} gl={{ antialias: true, alpha: true }} style={{ touchAction: 'pan-y' }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[2.5, 3, 4]} intensity={2.2} color="#fff2ea" />
      <directionalLight position={[-3, -1, 2]} intensity={0.6} color="#f3b6a8" />
      <Eye effect={effect} curl={curl} mm={mm} blinkReq={blinkReq} />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={3} position={[0, 3, 4]} scale={[5, 1.2, 1]} color="#ffffff" />
        <Lightformer form="ring" intensity={2} position={[2, 1, 3]} scale={1} color="#ffe6dc" />
        <Lightformer form="rect" intensity={0.8} position={[-4, 0, 1]} rotation-y={Math.PI / 2} scale={[4, 3, 1]} color="#e9b8a8" />
      </Environment>
    </Canvas>
  )
}
