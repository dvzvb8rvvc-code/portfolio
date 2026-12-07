import React, { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows } from '@react-three/drei'

/* PFM ESCOBAR: a plaster barber's bust whose head morphs between face shapes
   (oval / round / square / long / heart). Hair volume and an optional beard follow the
   recommendation for the chosen shape. Pointer turns the head. */

export const SHAPES = [
  { k: 'oval', w: 0.82, h: 1.16, jaw: 0.7, sq: 0, top: 0.92 },
  { k: 'round', w: 0.98, h: 1.0, jaw: 0.9, sq: 0, top: 1 },
  { k: 'square', w: 0.9, h: 1.04, jaw: 1.02, sq: 0.9, top: 0.96 },
  { k: 'long', w: 0.74, h: 1.34, jaw: 0.8, sq: 0.3, top: 0.88 },
  { k: 'heart', w: 0.92, h: 1.12, jaw: 0.56, sq: 0, top: 1.04 },
]

function deform(v, s, out) {
  const y = v.y
  const lower = y < 0 ? Math.min(1, -y) : 0
  let f = y < 0 ? THREE.MathUtils.lerp(s.w, s.w * s.jaw, Math.pow(lower, 1.4)) : s.w * THREE.MathUtils.lerp(1, s.top, y)
  const box = 1 + s.sq * 0.28 * (1 - v.x * v.x) * (y < 0.3 ? 1 : 0.4)
  let z = v.z * 0.94 * (1 + s.sq * 0.12 * (1 - v.z * v.z))
  if (y < -0.55 && v.z > 0) z += (-0.55 - y) * 0.25 * v.z // chin
  out.set(v.x * f * box, y * s.h, z)
  return out
}

function morphGeo(base) {
  const pos = base.attributes.position, n = pos.count
  const v = new THREE.Vector3(), o = new THREE.Vector3()
  const targets = [], normals = []
  SHAPES.forEach(s => {
    const arr = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) { v.fromBufferAttribute(pos, i); deform(v, s, o); arr.set([o.x, o.y, o.z], i * 3) }
    const g = base.clone(); g.setAttribute('position', new THREE.BufferAttribute(arr, 3)); g.computeVertexNormals()
    targets.push(new THREE.BufferAttribute(arr, 3)); normals.push(g.attributes.normal.clone()); g.dispose()
  })
  const g = base.clone()
  g.setAttribute('position', targets[0].clone()); g.setAttribute('normal', normals[0].clone())
  g.morphAttributes.position = targets
  g.morphAttributes.normal = normals
  return g
}

function Bust({ shape, vol, side, beard }) {
  const root = useRef(), hairWrap = useRef(), beardWrap = useRef(), nose = useRef(), earL = useRef(), earR = useRef(), neck = useRef()
  const { pointer, size } = useThree()
  const mob = size.width < 560
  const plaster = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e9e2d6', roughness: 0.78 }), [])
  const hairMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#1d1714', roughness: 0.95 }), [])
  const { head, hair, bear } = useMemo(() => {
    const h = new THREE.SphereGeometry(1, 48, 40); h.rotateY(-Math.PI / 2)
    const hr = new THREE.SphereGeometry(1.075, 48, 20, 0, Math.PI * 2, 0, 1.18); hr.rotateY(-Math.PI / 2); hr.rotateX(-0.42)
    const bd = new THREE.SphereGeometry(1.05, 40, 16, 0.32, 2.5, 1.95, 0.95)
    return { head: morphGeo(h), hair: morphGeo(hr), bear: morphGeo(bd) }
  }, [])
  const meshes = useMemo(() => {
    const m = [new THREE.Mesh(head, plaster), new THREE.Mesh(hair, hairMat), new THREE.Mesh(bear, hairMat)]
    m.forEach(x => { x.updateMorphTargets(); x.morphTargetInfluences.fill(0) })
    return m
  }, [head, hair, bear, plaster, hairMat])
  // anchors per shape
  const anchors = useMemo(() => SHAPES.map(s => {
    const o = new THREE.Vector3()
    return {
      nose: deform(new THREE.Vector3(0, -0.1, 1), s, o.clone()),
      ear: deform(new THREE.Vector3(1, -0.08, 0), s, o.clone()),
      neck: -s.h * 0.82,
    }
  }), [])
  const cur = useRef({ nose: anchors[0].nose.clone(), ear: anchors[0].ear.clone(), neck: anchors[0].neck })
  useEffect(() => () => { head.dispose(); hair.dispose(); bear.dispose() }, [head, hair, bear])

  useFrame((st, dt) => {
    const t = st.clock.elapsedTime
    const k = Math.min(1, dt * 5)
    meshes.forEach(m => { const inf = m.morphTargetInfluences; for (let i = 0; i < inf.length; i++) inf[i] += ((i === shape ? 1 : 0) - inf[i]) * k })
    const a = anchors[shape], c = cur.current
    c.nose.lerp(a.nose, k); c.ear.lerp(a.ear, k); c.neck += (a.neck - c.neck) * k
    nose.current.position.copy(c.nose).multiplyScalar(1.0)
    earL.current.position.set(-c.ear.x, c.ear.y, c.ear.z); earR.current.position.set(c.ear.x, c.ear.y, c.ear.z)
    neck.current.position.y = c.neck - 0.35
    const hw = hairWrap.current
    hw.scale.y += (1 + vol * 0.22 - hw.scale.y) * k
    hw.scale.x += (side - hw.scale.x) * k; hw.scale.z += (1 + (side - 1) * 0.5 - hw.scale.z) * k
    hw.position.y += (vol * 0.06 - hw.position.y) * k
    const bs = beardWrap.current.scale.x + ((beard ? 1 : 0.94) - beardWrap.current.scale.x) * k
    beardWrap.current.scale.setScalar(bs); beardWrap.current.visible = beard || bs > 0.945
    root.current.rotation.y += (Math.sin(t * 0.35) * 0.45 + pointer.x * 0.9 - root.current.rotation.y) * Math.min(1, dt * 2.5)
    root.current.rotation.x += (-pointer.y * 0.12 + 0.04 - root.current.rotation.x) * Math.min(1, dt * 2.5)
  })

  return (
    <group ref={root} scale={mob ? 0.8 : 0.92} position={[0, mob ? 0.25 : 0.3, 0]}>
      <primitive object={meshes[0]} />
      <group ref={hairWrap}><primitive object={meshes[1]} /></group>
      <group ref={beardWrap}><primitive object={meshes[2]} /></group>
      <mesh ref={nose} material={plaster} rotation-x={1.78}><coneGeometry args={[0.13, 0.34, 20]} /></mesh>
      <mesh ref={earL} material={plaster} scale={[0.08, 0.24, 0.15]}><sphereGeometry args={[1, 20, 16]} /></mesh>
      <mesh ref={earR} material={plaster} scale={[0.08, 0.24, 0.15]}><sphereGeometry args={[1, 20, 16]} /></mesh>
      <mesh ref={neck} material={plaster}><cylinderGeometry args={[0.42, 0.5, 1.0, 32]} /></mesh>
      <mesh material={plaster} position={[0, -2.1, -0.05]} scale={[1.9, 0.62, 0.8]}><sphereGeometry args={[1, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      <mesh position={[0, -2.12, -0.05]} rotation-x={-Math.PI / 2}><circleGeometry args={[1, 40]} /><meshStandardMaterial color="#b8893d" metalness={0.6} roughness={0.35} /></mesh>
    </group>
  )
}

export default function BustScene({ active = true, shape = 0, vol = 0.5, side = 1, beard = false }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 0.1, 6.4], fov: 34 }} gl={{ antialias: true, alpha: true }} style={{ touchAction: 'pan-y' }}>
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 4, 4]} intensity={2.3} color="#fff3e2" />
      <directionalLight position={[-4, 1, -2]} intensity={1.1} color="#e9b49a" />
      <Bust shape={shape} vol={vol} side={side} beard={beard} />
      <ContactShadows position={[0, -1.66, 0]} opacity={0.35} scale={6} blur={2.6} far={2} color="#2a1410" />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={2.2} position={[0, 5, 3]} scale={[8, 2, 1]} color="#fff6ea" />
        <Lightformer form="rect" intensity={1} position={[5, 1, 0]} rotation-y={-Math.PI / 2} scale={[5, 3, 1]} color="#ffd9c2" />
      </Environment>
    </Canvas>
  )
}
