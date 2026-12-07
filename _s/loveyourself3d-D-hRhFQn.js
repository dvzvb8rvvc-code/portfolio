import{j as x,r as a}from"./kit-C3K-oYhp.js";import{C as H,a as V,b as g,h as k,P as b,u as C}from"./react-three-fiber.esm-WbcUbvSj.js";const i=[[-1.55,.55,1],[-.55,-.5,1],[.35,.65,1],[1.35,-.15,1],[2.05,.75,1],[-2.25,-.55,1]],E=`
uniform float uT; uniform vec3 uK[6]; uniform vec3 uP;
varying vec3 vN; varying float vK; varying vec3 vV;
float g(vec2 d, float r){ return exp(-dot(d,d)/(r*r)); }
float H(vec2 p, out float k){
  k = 0.;
  for(int i=0;i<6;i++){ k += uK[i].z * g(p-uK[i].xy, .4); }
  float w = sin(p.x*1.25+uT*.55)*.06 + sin(p.y*1.8-uT*.4+p.x*.4)*.045;
  float press = -uP.z*.32*g(p-uP.xy,.42) + uP.z*.05*g(p-uP.xy,.9);
  return k*.36 + w + press;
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
}`,N=`
uniform vec3 uBase; uniform vec3 uHot; uniform vec3 uShade;
varying vec3 vN; varying float vK; varying vec3 vV;
void main(){
  vec3 n = normalize(vN); vec3 v = normalize(vV);
  vec3 L = normalize(vec3(.35,.85,.55));
  float d = max(dot(n,L),0.);
  float fr = pow(1.-max(dot(n,v),0.),2.6);
  float sp = pow(max(dot(reflect(-L,n),v),0.),28.);
  vec3 c = mix(uBase, uHot, clamp(vK*.85,0.,1.));
  vec3 col = mix(uShade, c, .55+.5*d) + fr*.18*vec3(1.,.93,.9) + sp*.22;
  gl_FragColor = vec4(col,1.);
}`;function R({onProgress:f,reset:m,interactive:p}){const c=a.useRef(),n=a.useRef(i.map(()=>1)),v=a.useRef({x:0,y:0,s:0,target:0}),y=a.useRef(-1),{size:z}=V(),l=z.width<640,h=a.useMemo(()=>({uT:{value:0},uK:{value:i.map(e=>new k(e[0],e[1],1))},uP:{value:new k},uBase:{value:new g("#efd9cd")},uHot:{value:new g("#e79c7c")},uShade:{value:new g("#b8968a")}}),[]),K=a.useMemo(()=>new b(12,8,l?130:190,l?90:130),[l]);a.useEffect(()=>{m&&(n.current=i.map(()=>1))},[m]);const M=(e,r)=>{let t=!1;return i.forEach((o,u)=>{const s=Math.hypot(o[0]-e.x,o[1]-e.y);s<.55&&n.current[u]>0&&(n.current[u]=Math.max(0,n.current[u]-r*(1-s/.55)),t=!0)}),t},w=e=>c.current.worldToLocal(e.point.clone()),S=e=>{if(!p)return;const r=w(e),t=v.current,o=Math.hypot(r.x-t.x,r.y-t.y);t.x=r.x,t.y=r.y,t.target=e.buttons?1:.7,M(r,Math.min(.08,o*.09)*(e.buttons?1.6:1))},T=e=>{if(!p)return;const r=w(e),t=v.current;t.x=r.x,t.y=r.y,t.target=1,M(r,.28)},j=()=>{v.current.target=0};return C((e,r)=>{const t=e.clock.elapsedTime;h.uT.value=t;const o=v.current;o.s+=(o.target-o.s)*Math.min(1,r*8),o.target>0&&o.target<1&&(o.target=Math.max(.7,o.target)),h.uP.value.set(o.x,o.y,o.s);let u=0;i.forEach((L,d)=>{const P=h.uK.value[d];P.z+=(n.current[d]-P.z)*Math.min(1,r*5),u+=n.current[d]});const s=Math.round((1-u/i.length)*100);s!==y.current&&(y.current=s,f&&f(s)),c.current&&(c.current.rotation.z=Math.sin(t*.15)*.03+e.pointer.x*.03)}),x.jsx("mesh",{ref:c,geometry:K,"rotation-x":-.95,position:[0,l?-.15:-.25,0],scale:l?.78:1,onPointerMove:S,onPointerDown:T,onPointerOut:j,onPointerUp:()=>{v.current.target=.7},children:x.jsx("shaderMaterial",{vertexShader:E,fragmentShader:N,uniforms:h})})}function D({active:f=!0,onProgress:m,reset:p,interactive:c=!0}){return x.jsx(H,{frameloop:f?"always":"never",dpr:[1,1.6],camera:{position:[0,2.5,4.1],fov:40},onCreated:({camera:n})=>n.lookAt(0,-.2,0),gl:{antialias:!0,alpha:!0},style:{touchAction:"pan-y"},children:x.jsx(R,{onProgress:m,reset:p,interactive:c})})}export{D as default};
