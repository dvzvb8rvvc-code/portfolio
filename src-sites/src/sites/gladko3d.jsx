import React, { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows } from '@react-three/drei'

/* A ball of sugaring paste. Grab and pull: it stretches like warm caramel and snaps back.
   The more you knead, the paler and more opaque it gets — exactly what a master does before work. */

const RAW = new THREE.Color('#b8650f'), READY = new THREE.Color('#f0d9b5')
const SIG = 0.42

function Paste({ onKnead, reset }) {
  const mesh = useRef(), mat = useRef()
  const { camera, gl, size } = useThree()
  const mob = size.width < 640
  const geo = useMemo(() => new THREE.SphereGeometry(1, 48, 48), [])
  const base = useMemo(() => Float32Array.from(geo.attributes.position.array), [geo])
  const st = useRef({ grab: null, drag: new THREE.Vector3(), vel: new THREE.Vector3(), target: new THREE.Vector3(), held: false, plane: new THREE.Plane(), work: 0, lastSent: -1, prev: new THREE.Vector3() })
  const tmp = useMemo(() => ({ ray: new THREE.Raycaster(), v: new THREE.Vector3(), ndc: new THREE.Vector2(), g: new THREE.Vector3() }), [])

  useEffect(() => { st.current.work = 0 }, [reset])

  useEffect(() => {
    const el = gl.domElement
    const move = e => {
      const s = st.current
      if (!s.held) return
      const r = el.getBoundingClientRect()
      tmp.ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
      tmp.ray.setFromCamera(tmp.ndc, camera)
      if (tmp.ray.ray.intersectPlane(s.plane, tmp.v)) {
        mesh.current.localToWorld(tmp.g.copy(s.grab))
        s.target.copy(tmp.v).sub(tmp.g)
        // world drag -> local (mesh is only rotated around y slightly / scaled)
        s.target.divideScalar(mesh.current.scale.x)
        if (s.target.length() > 1.6) s.target.setLength(1.6)
      }
    }
    const up = () => { st.current.held = false; st.current.target.set(0, 0, 0) }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up) }
  }, [camera, gl])

  const down = e => {
    e.stopPropagation()
    const s = st.current
    s.held = true
    s.grab = mesh.current.worldToLocal(e.point.clone()).normalize()
    s.plane.setFromNormalAndCoplanarPoint(camera.getWorldDirection(tmp.v).clone().negate(), e.point)
    s.drag.set(0, 0, 0); s.vel.set(0, 0, 0); s.target.set(0, 0, 0)
  }

  useFrame((state, dt) => {
    const s = st.current, t = state.clock.elapsedTime
    dt = Math.min(dt, 0.05)
    // spring towards target (elastic when released)
    const k = s.held ? 60 : 38, damp = s.held ? 12 : 5.5
    tmp.v.copy(s.target).sub(s.drag).multiplyScalar(k).addScaledVector(s.vel, -damp)
    s.vel.addScaledVector(tmp.v, dt)
    s.drag.addScaledVector(s.vel, dt)
    if (s.held) {
      const d = s.drag.distanceTo(s.prev)
      s.work = Math.min(1, s.work + d * 0.045)
    }
    s.prev.copy(s.drag)
    const p = geo.attributes.position.array
    const g = s.grab, L = s.drag.length()
    for (let i = 0; i < p.length; i += 3) {
      const bx = base[i], by = base[i + 1], bz = base[i + 2]
      // idle breathing
      const wob = 1 + Math.sin(bx * 3 + t * 1.3) * Math.sin(by * 2.6 + t * 1.1) * 0.025
      let x = bx * wob, y = by * wob, z = bz * wob
      if (g && L > 0.001) {
        const dx = bx - g.x, dy = by - g.y, dz = bz - g.z
        const w = Math.exp(-(dx * dx + dy * dy + dz * dz) / (2 * SIG * SIG))
        x += s.drag.x * w; y += s.drag.y * w; z += s.drag.z * w
        // neck thinning around the pulled strand
        const thin = 1 - Math.min(0.35, L * 0.22) * w * (1 - w) * 4
        x = x * thin + s.drag.x * w * (1 - thin); y = y * thin + s.drag.y * w * (1 - thin); z = z * thin + s.drag.z * w * (1 - thin)
      }
      p[i] = x; p[i + 1] = y; p[i + 2] = z
    }
    geo.attributes.position.needsUpdate = true
    geo.computeVertexNormals()
    const w = s.work
    mat.current.color.copy(RAW).lerp(READY, w)
    mat.current.roughness = 0.12 + w * 0.4
    mat.current.clearcoat = 1 - w * 0.6
    mat.current.sheen = w
    if (mesh.current && !s.held) mesh.current.rotation.y += dt * 0.15
    const pc = Math.round(w * 100)
    if (pc !== s.lastSent && onKnead) { s.lastSent = pc; onKnead(pc) }
  })

  return (
    <mesh ref={mesh} geometry={geo} onPointerDown={down} scale={mob ? 0.82 : 1} position={[mob ? 0 : 0.1, mob ? 0.1 : 0.05, 0]}
      onPointerOver={() => (document.body.style.cursor = 'grab')} onPointerOut={() => (document.body.style.cursor = '')}>
      <meshPhysicalMaterial ref={mat} color={RAW} roughness={0.12} clearcoat={1} clearcoatRoughness={0.08} sheenColor="#fff3dc" sheenRoughness={0.6} />
    </mesh>
  )
}

export default function PasteScene({ active = true, onKnead, reset }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 0.2, 4.6], fov: 38 }} gl={{ antialias: true, alpha: true }} style={{ touchAction: 'pan-y' }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[2.5, 4, 3]} intensity={1.6} color="#fff0d8" />
      <Paste onKnead={onKnead} reset={reset} />
      <ContactShadows position={[0, -1.25, 0]} opacity={0.35} scale={5} blur={2.6} far={2.5} color="#6b3a10" />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[7, 2, 1]} color="#fff5e6" />
        <Lightformer form="circle" intensity={2} position={[-4, 1, 2]} scale={2} color="#ffd9b0" />
        <Lightformer form="rect" intensity={1.2} position={[4, -1, -2]} rotation-y={-Math.PI / 2} scale={[5, 3, 1]} color="#ffc9a3" />
      </Environment>
    </Canvas>
  )
}
