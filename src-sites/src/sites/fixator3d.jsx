import React, { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows } from '@react-three/drei'

/* Coil-over strut. Drag down (mouse) or "bump" button = compress; release → damped oscillation.
   zeta from props: worn shock bounces many times, healthy one settles in one-two swings.
   Writes displacement into sig.current.x for the 2D oscilloscope + kinetic letters. */

const L = 2.1, COILS = 7, R = 0.48
class Helix extends THREE.Curve {
  getPoint(t, out = new THREE.Vector3()) { const a = t * COILS * Math.PI * 2; return out.set(Math.cos(a) * R, t * L, Math.sin(a) * R) }
}

function Strut({ sig, zeta, bump }) {
  const spring = useRef(), top = useRef(), root = useRef()
  const st = useRef({ x: 0, v: 0, grab: false, y0: 0, x0: 0 })
  const { size, gl, pointer } = useThree()
  const mob = size.width < 640
  const geo = useMemo(() => new THREE.TubeGeometry(new Helix(), 260, 0.065, 10, false), [])
  const chrome = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e8eaee', metalness: 1, roughness: 0.12 }), [])
  const body = useMemo(() => new THREE.MeshStandardMaterial({ color: '#1a1a1a', metalness: 0.6, roughness: 0.35 }), [])
  const orange = useMemo(() => new THREE.MeshStandardMaterial({ color: '#ff5a00', metalness: 0.3, roughness: 0.35 }), [])
  const blue = useMemo(() => new THREE.MeshStandardMaterial({ color: '#2a5bd7', metalness: 0.4, roughness: 0.3 }), [])

  useEffect(() => { if (bump) { st.current.v = 3.2 } }, [bump])
  useEffect(() => {
    const el = gl.domElement
    const down = e => { if (e.pointerType !== 'mouse') return; const s = st.current; s.grab = true; s.y0 = e.clientY; s.x0 = s.x; el.setPointerCapture(e.pointerId) }
    const move = e => { const s = st.current; if (!s.grab) return; s.x = Math.max(-0.1, Math.min(0.42, s.x0 + (e.clientY - s.y0) / 320)); s.v = 0 }
    const up = () => { st.current.grab = false }
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
    return () => { el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up) }
  }, [gl])

  useFrame((s, dt) => {
    const S = st.current
    const h = Math.min(dt, 1 / 30)
    if (!S.grab) {
      const w = 2 * Math.PI * 1.35, k = w * w, c = 2 * zeta * w
      for (let i = 0; i < 4; i++) { const a = -k * S.x - c * S.v; S.v += a * h / 4; S.x += S.v * h / 4 }
      S.x = Math.max(-0.3, Math.min(0.48, S.x))
    }
    sig.current.x = S.x
    if (spring.current) spring.current.scale.y = 1 - S.x
    if (top.current) top.current.position.y = L * (1 - S.x)
    if (root.current) root.current.rotation.y = -0.5 + pointer.x * 0.3 + Math.sin(s.clock.elapsedTime * 0.3) * 0.1
  })

  return (
    <group ref={root} position={[0, mob ? -1.25 : -1.3, 0]} scale={mob ? 0.72 : 0.85}>
      {/* lower: shock body + knuckle mount */}
      <mesh material={body} position={[0, -0.25, 0]}><cylinderGeometry args={[0.24, 0.24, 1.3, 32]} /></mesh>
      <mesh material={blue} position={[0, -0.95, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[0.16, 0.07, 12, 28]} /></mesh>
      <mesh material={orange} position={[0, 0.02, 0]}><cylinderGeometry args={[0.6, 0.6, 0.06, 40]} /></mesh>
      <group ref={spring} position={[0, 0.05, 0]}><mesh geometry={geo} material={orange} /></group>
      {/* top: rod + seat + mount, moves with compression */}
      <group ref={top} position={[0, L, 0]}>
        <mesh material={chrome} position={[0, -0.9, 0]}><cylinderGeometry args={[0.08, 0.08, 1.8, 20]} /></mesh>
        <mesh material={orange} position={[0, 0.07, 0]}><cylinderGeometry args={[0.6, 0.6, 0.06, 40]} /></mesh>
        <mesh material={body} position={[0, 0.2, 0]}><cylinderGeometry args={[0.42, 0.5, 0.2, 32]} /></mesh>
        {[0, 1, 2].map(i => { const a = i * Math.PI * 2 / 3; return <mesh key={i} material={chrome} position={[Math.cos(a) * 0.3, 0.38, Math.sin(a) * 0.3]}><cylinderGeometry args={[0.035, 0.035, 0.22, 10]} /></mesh> })}
      </group>
    </group>
  )
}

export default function StrutScene({ active = true, sig, zeta = 0.4, bump }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 0.6, 6.2], fov: 34 }} gl={{ antialias: true, alpha: true }} style={{ touchAction: 'pan-y' }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <Strut sig={sig} zeta={zeta} bump={bump} />
      <ContactShadows position={[0, -2.25, 0]} opacity={0.35} scale={5} blur={2.4} far={2.5} />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={3} position={[0, 5, 2]} scale={[6, 1.5, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.5} position={[-4, 0, 2]} rotation-y={Math.PI / 2} scale={[1.2, 6, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.2} position={[4, 0, 1]} rotation-y={-Math.PI / 2} scale={[1.2, 6, 1]} color="#ffd8c2" />
      </Environment>
    </Canvas>
  )
}
