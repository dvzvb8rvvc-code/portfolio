import React, { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'

/* A white cyclorama with a plaster still life. The visitor moves the key light (drag / presets)
   and changes its colour temperature — shadows react in real time. */

function cycloGeo() {
  const W = 14, FLOOR = 4.2, R = 1.6, WALL = 4.5
  const L = FLOOR + (Math.PI * R) / 2 + WALL
  const g = new THREE.PlaneGeometry(W, L, 1, 90)
  const p = g.attributes.position
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) + L / 2 // arc length from the front edge
    let y, z
    if (t <= FLOOR) { y = 0; z = 2.4 - t }
    else if (t <= FLOOR + (Math.PI * R) / 2) { const a = (t - FLOOR) / R; y = R - Math.cos(a) * R; z = 2.4 - FLOOR - Math.sin(a) * R }
    else { y = R + (t - FLOOR - (Math.PI * R) / 2); z = 2.4 - FLOOR - R }
    p.setXYZ(i, p.getX(i), y, z)
  }
  g.computeVertexNormals()
  // PlaneGeometry faces +z by default; after bending, ensure normals point up/forward
  const n = g.attributes.normal
  if (n.getY(0) < 0 || n.getZ(p.count - 1) < 0) { g.index.array.reverse(); g.computeVertexNormals() }
  return g
}

function Rig({ az, el, color, power }) {
  const spot = useRef(), box = useRef(), target = useRef()
  const cur = useRef({ az, el, c: new THREE.Color(color) })
  const { size } = useThree()
  useEffect(() => { if (spot.current && target.current) spot.current.target = target.current }, [])
  useFrame((_, dt) => {
    const c = cur.current, k = Math.min(1, dt * 5)
    c.az += (az - c.az) * k; c.el += (el - c.el) * k
    c.c.lerp(new THREE.Color(color), k)
    const r = 4.2
    const x = Math.sin(c.az) * Math.cos(c.el) * r, y = 0.6 + Math.sin(c.el) * r, z = Math.cos(c.az) * Math.cos(c.el) * r - 0.6
    spot.current.position.set(x, y, z)
    spot.current.color.copy(c.c)
    spot.current.intensity += (power - spot.current.intensity) * k
    box.current.position.set(x * 1.08, y * 1.04, z * 1.08 - 0.03)
    box.current.lookAt(0, 0.5, -0.6)
    box.current.material.color.copy(c.c)
  })
  return (
    <>
      <object3D ref={target} position={[0, 0.45, -0.6]} />
      <spotLight ref={spot} castShadow angle={0.62} penumbra={0.85} decay={0} intensity={power}
        shadow-mapSize-width={size.width < 640 ? 512 : 1024} shadow-mapSize-height={size.width < 640 ? 512 : 1024} shadow-bias={-0.0004} shadow-radius={6} />
      <mesh ref={box}>
        <planeGeometry args={[0.9, 0.9]} />
        <meshBasicMaterial side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
    </>
  )
}

function StillLife() {
  const plaster = useMemo(() => new THREE.MeshStandardMaterial({ color: '#f1ede6', roughness: 0.92 }), [])
  return (
    <group position={[0, 0, -0.6]}>
      <mesh castShadow receiveShadow material={plaster} position={[-0.25, 0.42, 0.1]} rotation-y={0.5}><boxGeometry args={[0.84, 0.84, 0.84]} /></mesh>
      <mesh castShadow receiveShadow material={plaster} position={[-0.25, 1.24, 0.1]}><sphereGeometry args={[0.4, 48, 32]} /></mesh>
      <mesh castShadow receiveShadow material={plaster} position={[0.85, 0.65, -0.35]}><coneGeometry args={[0.38, 1.3, 48]} /></mesh>
      <mesh castShadow receiveShadow material={plaster} position={[0.75, 0.22, 0.55]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.22, 0.22, 0.9, 40]} /></mesh>
    </group>
  )
}

function Camera() {
  const { camera, size, pointer } = useThree()
  const mob = size.width < 640
  useFrame((_, dt) => {
    const tx = pointer.x * 0.25, ty = 1.35 + pointer.y * 0.1
    camera.position.x += (tx - camera.position.x) * Math.min(1, dt * 2)
    camera.position.y += (ty - camera.position.y) * Math.min(1, dt * 2)
    camera.position.z = mob ? 6.4 : 5.2
    camera.lookAt(0.15, 0.62, -0.6)
  })
  return null
}

export default function StudioScene({ active = true, az, el, color, power = 2.6, onDrag }) {
  const drag = useRef(null)
  const down = e => { drag.current = { x: e.clientX, y: e.clientY } }
  const move = e => {
    if (!drag.current || !onDrag) return
    const dx = e.clientX - drag.current.x, dy = e.clientY - drag.current.y
    drag.current = { x: e.clientX, y: e.clientY }
    onDrag(dx * 0.01, -dy * 0.008)
  }
  const up = () => { drag.current = null }
  const geo = useMemo(cycloGeo, [])
  return (
    <div className="h-full w-full cursor-grab active:cursor-grabbing" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onPointerCancel={up} style={{ touchAction: 'pan-y' }}>
      <Canvas shadows frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 1.35, 5.2], fov: 34 }} gl={{ antialias: true }}>
        <color attach="background" args={['#18171a']} />
        <hemisphereLight args={['#ffffff', '#3a3632', 0.22]} />
        <mesh geometry={geo} receiveShadow><meshStandardMaterial color="#f4f2ee" roughness={0.95} side={THREE.DoubleSide} /></mesh>
        <StillLife />
        <Rig az={az} el={el} color={color} power={power} />
        <Camera />
      </Canvas>
    </div>
  )
}
