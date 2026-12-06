import React, { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'

/* Soft "skin / silk" surface with tension knots (raised warm bumps).
   Pointer = hands: pressing and kneading over a knot slowly releases it. */

const KN = [[-1.55, 0.55, 1], [-0.55, -0.5, 1], [0.35, 0.65, 1], [1.35, -0.15, 1], [2.05, 0.75, 1], [-2.25, -0.55, 1]]

const vert = /* glsl */`
uniform float uT; uniform vec3 uK[6]; uniform vec3 uP;
varying vec3 vN; varying float vK; varying vec3 vV;
float g(vec2 d, float r){ return exp(-dot(d,d)/(r*r)); }
float H(vec2 p, out float k){
  k = 0.;
  for(int i=0;i<6;i++){ k += uK[i].z * g(p-uK[i].xy, .34); }
  float w = sin(p.x*1.25+uT*.55)*.06 + sin(p.y*1.8-uT*.4+p.x*.4)*.045;
  float press = -uP.z*.32*g(p-uP.xy,.42) + uP.z*.05*g(p-uP.xy,.9);
  return k*.46 + w + press;
}
void main(){
  vec2 p = position.xy; float k, k2;
  float h = H(p,k);
  float e = .035;
  float hx = H(p+vec2(e,0.),k2), hy = H(p+vec2(0.,e),k2);
  vec3 n = normalize(vec3(-(hx-h)/e, -(hy-h)/e, 1.));
  vN = normalize(normalMatrix*n); vK = k;
  vec4 mv = modelViewMatrix*vec4(p,h,1.);
  vV = -mv.xyz;
  gl_Position = projectionMatrix*mv;
}`
const frag = /* glsl */`
uniform vec3 uBase; uniform vec3 uHot; uniform vec3 uShade;
varying vec3 vN; varying float vK; varying vec3 vV;
void main(){
  vec3 n = normalize(vN); vec3 v = normalize(vV);
  vec3 L = normalize(vec3(.35,.85,.55));
  float d = max(dot(n,L),0.);
  float fr = pow(1.-max(dot(n,v),0.),2.6);
  float sp = pow(max(dot(reflect(-L,n),v),0.),28.);
  vec3 c = mix(uBase, uHot, clamp(vK*1.15,0.,1.));
  vec3 col = mix(uShade, c, .35+.7*d) + fr*.18*vec3(1.,.93,.9) + sp*.22;
  gl_FragColor = vec4(col,1.);
}`

function Surface({ onProgress, reset, interactive }) {
  const mesh = useRef()
  const heights = useRef(KN.map(() => 1))
  const press = useRef({ x: 0, y: 0, s: 0, target: 0 })
  const lastP = useRef(-1)
  const { size } = useThree()
  const mob = size.width < 640
  const uni = useMemo(() => ({
    uT: { value: 0 }, uK: { value: KN.map(k => new THREE.Vector3(k[0], k[1], 1)) }, uP: { value: new THREE.Vector3() },
    uBase: { value: new THREE.Color('#efd9cd') }, uHot: { value: new THREE.Color('#c8644e') }, uShade: { value: new THREE.Color('#8f6a5e') },
  }), [])
  const geo = useMemo(() => new THREE.PlaneGeometry(8, 5, mob ? 110 : 160, mob ? 70 : 100), [mob])
  useEffect(() => { if (reset) heights.current = KN.map(() => 1) }, [reset])

  const knead = (lp, amt) => {
    let changed = false
    KN.forEach((k, i) => {
      const d = Math.hypot(k[0] - lp.x, k[1] - lp.y)
      if (d < 0.55 && heights.current[i] > 0) { heights.current[i] = Math.max(0, heights.current[i] - amt * (1 - d / 0.55)); changed = true }
    })
    return changed
  }
  const local = e => mesh.current.worldToLocal(e.point.clone())
  const onMove = e => {
    if (!interactive) return
    const lp = local(e)
    const p = press.current
    const moved = Math.hypot(lp.x - p.x, lp.y - p.y)
    p.x = lp.x; p.y = lp.y; p.target = e.buttons ? 1 : 0.7
    knead(lp, Math.min(0.08, moved * 0.09) * (e.buttons ? 1.6 : 1))
  }
  const onDown = e => { if (!interactive) return; const lp = local(e); const p = press.current; p.x = lp.x; p.y = lp.y; p.target = 1; knead(lp, 0.28) }
  const onOut = () => { press.current.target = 0 }

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime
    uni.uT.value = t
    const p = press.current
    p.s += (p.target - p.s) * Math.min(1, dt * 8)
    if (p.target > 0 && p.target < 1) p.target = Math.max(0.7, p.target)
    uni.uP.value.set(p.x, p.y, p.s)
    let sum = 0
    KN.forEach((k, i) => {
      const v = uni.uK.value[i]
      v.z += (heights.current[i] - v.z) * Math.min(1, dt * 5)
      sum += heights.current[i]
    })
    const pc = Math.round((1 - sum / KN.length) * 100)
    if (pc !== lastP.current) { lastP.current = pc; onProgress && onProgress(pc) }
    if (mesh.current) {
      mesh.current.rotation.z = Math.sin(t * 0.15) * 0.03 + s.pointer.x * 0.03
    }
  })
  return (
    <mesh ref={mesh} geometry={geo} rotation-x={-0.95} position={[0, mob ? -0.15 : -0.25, 0]} scale={mob ? 0.78 : 1}
      onPointerMove={onMove} onPointerDown={onDown} onPointerOut={onOut} onPointerUp={() => { press.current.target = 0.7 }}>
      <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={uni} />
    </mesh>
  )
}

export default function SkinScene({ active = true, onProgress, reset, interactive = true }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.6]} camera={{ position: [0, 2.2, 3.6], fov: 40 }} onCreated={({ camera }) => camera.lookAt(0, -0.2, 0)}
      gl={{ antialias: true, alpha: true }} style={{ touchAction: 'pan-y' }}>
      <Surface onProgress={onProgress} reset={reset} interactive={interactive} />
    </Canvas>
  )
}
