import React, { useMemo, useRef, memo } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows, RoundedBox } from '@react-three/drei'

/* Non. Stop. Nails: a white LED nail lamp with a fingertip inside.
   st.current = { layer: 0..2, p: 0..1 (cure progress of current layer), hold: bool, done: bool }
   Holding lights the LED rows; the wet, wobbling gel layer flattens and hardens into gloss. */

const R = 1.15, DEPTH = 1.6
const LAYER_COL = ['#f1c9c0', '#d71921', '#d71921']
const ROWS = [-0.6, -0.3, 0, 0.3, 0.6], ANG = 9

function Lamp({ st }) {
  const root = useRef(), leds = useRef(), nail = useRef(), light = useRef(), dot = useRef()
  const glow = useRef(0)
  const { pointer, size } = useThree()
  const mob = size.width < 640
  const N = ROWS.length * ANG
  const ledPos = useMemo(() => {
    const out = []
    ROWS.forEach(z => { for (let i = 0; i < ANG; i++) { const a = 0.3 + (i / (ANG - 1)) * (Math.PI - 0.6); out.push(new THREE.Vector3(Math.cos(a) * (R - 0.07), 0.07 + Math.sin(a) * (R - 0.07), z)) } })
    return out
  }, [])
  const ledMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#d9d4ff', emissive: '#8f7bff', emissiveIntensity: 0, roughness: 0.3 }), [])
  const nailMat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: LAYER_COL[0], roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05, emissive: '#6b4cff', emissiveIntensity: 0 }), [])
  const tmpC = useMemo(() => new THREE.Color(), [])
  const shell = useMemo(() => new THREE.MeshStandardMaterial({ color: '#f7f7f5', roughness: 0.22, metalness: 0.05, side: THREE.DoubleSide }), [])

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime
    const S = st.current
    const target = S.hold ? 1 : 0
    glow.current += (target - glow.current) * Math.min(1, dt * 8)
    const g = glow.current
    if (root.current) {
      root.current.rotation.y += ((-0.5 + pointer.x * 0.35 + Math.sin(t * 0.3) * 0.08) - root.current.rotation.y) * 0.05
      root.current.rotation.x += ((pointer.y * -0.06) - root.current.rotation.x) * 0.05
    }
    ledMat.emissiveIntensity = 0.15 + g * (3.2 + Math.sin(t * 40) * 0.25)
    if (light.current) light.current.intensity = g * 6
    if (dot.current) dot.current.material.emissiveIntensity = S.hold ? 2 + Math.sin(t * 12) : 0.6
    if (nail.current) {
      const wet = S.done ? 0 : 1 - S.p
      const sy = 0.05 * (1 + 0.55 * wet) + Math.sin(t * 7) * 0.006 * wet
      nail.current.scale.set(0.17 + 0.01 * wet, sy, 0.25)
      tmpC.set(LAYER_COL[Math.min(2, S.layer)])
      nailMat.color.lerp(tmpC, Math.min(1, dt * 6))
      nailMat.roughness = 0.04 + (S.layer === 1 && !S.done ? 0.25 * S.p : 0)
      nailMat.clearcoat = S.layer === 2 || S.done ? 1 : 0.4 + 0.6 * wet
      nailMat.emissiveIntensity = g * 0.35
    }
  })

  const s = mob ? 0.82 : 1
  return (
    <group ref={root} scale={s} position={[mob ? 0 : 0.2, mob ? -0.45 : -0.55, 0]}>
      {/* base */}
      <RoundedBox args={[2.7, 0.14, 1.9]} radius={0.06} smoothness={4} position={[0, 0, 0]} material={shell} />
      <mesh position={[0, 0.072, 0]} rotation-x={-Math.PI / 2}><planeGeometry args={[2.2, 1.5]} /><meshStandardMaterial color="#e9e6f3" roughness={0.5} /></mesh>
      {/* arch */}
      <mesh rotation-x={Math.PI / 2} position={[0, 0.07, 0]} material={shell}>
        <cylinderGeometry args={[R, R, DEPTH, 48, 1, true, Math.PI / 2, Math.PI]} />
      </mesh>
      <mesh position={[0, 0.07, DEPTH / 2]} material={shell}><torusGeometry args={[R, 0.055, 12, 48, Math.PI]} /></mesh>
      <mesh position={[0, 0.07, -DEPTH / 2]} material={shell}><circleGeometry args={[R, 48, 0, Math.PI]} /></mesh>
      {/* top display */}
      <RoundedBox args={[0.72, 0.06, 0.36]} radius={0.025} smoothness={3} position={[0, 0.07 + R + 0.02, 0.25]}>
        <meshStandardMaterial color="#111" roughness={0.3} />
      </RoundedBox>
      <mesh ref={dot} position={[0.25, 0.07 + R + 0.055, 0.25]}><sphereGeometry args={[0.025, 12, 8]} /><meshStandardMaterial color="#d71921" emissive="#ff2a2a" emissiveIntensity={0.6} /></mesh>
      {/* LEDs */}
      <instancedMesh args={[null, ledMat, N]} ref={el => { if (el && !el.userData.done) { const m = new THREE.Matrix4(); ledPos.forEach((p, i) => { m.makeTranslation(p.x, p.y, p.z); el.setMatrixAt(i, m) }); el.instanceMatrix.needsUpdate = true; el.userData.done = true } leds.current = el }}>
        <sphereGeometry args={[0.04, 10, 8]} />
      </instancedMesh>
      <pointLight ref={light} position={[0, 0.85, 0]} color="#9d8bff" intensity={0} distance={3} />
      {/* finger */}
      <group position={[0, 0.3, 0]}>
        <mesh rotation-x={Math.PI / 2} position={[0, 0, 0.78]}>
          <capsuleGeometry args={[0.2, 1.4, 8, 20]} />
          <meshStandardMaterial color="#e6b39a" roughness={0.62} />
        </mesh>
        <mesh ref={nail} material={nailMat} position={[0, 0.17, 0.2]} rotation-x={-0.12} scale={[0.17, 0.05, 0.25]}>
          <sphereGeometry args={[1, 40, 20]} />
        </mesh>
      </group>
    </group>
  )
}
const MLamp = memo(Lamp)

export default function LampScene({ st, active = true }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 1.75, 3.6], fov: 34 }} onCreated={({ camera }) => camera.lookAt(0, 0.1, 0)} gl={{ antialias: true, alpha: true }} style={{ touchAction: 'pan-y' }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <directionalLight position={[-4, 2, -2]} intensity={0.5} color="#ffd9d9" />
      <MLamp st={st} />
      <ContactShadows position={[0, -0.63, 0]} opacity={0.35} scale={6} blur={2.6} far={2} />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={2.2} position={[0, 5, 2]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[5, 3, 1]} color="#ffe4e4" />
        <Lightformer form="ring" intensity={1.4} position={[4, 2, 3]} scale={2} color="#e8e4ff" />
      </Environment>
    </Canvas>
  )
}
