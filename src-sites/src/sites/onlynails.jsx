import React, { useRef, useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, AnimatePresence, MotionConfig, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, MapPin, Clock, Star, Plus, Minus, Check, Bell, Send, Hand, Footprints, Eye, Sparkles, Brush, Layers } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, LineReveal, Reveal, ScrollWords, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, useIsMobile, IG, TG, WA } from '../lib/kit'

const b = {
  name: 'Onlynails_studio', short: 'Onlynails', addr: 'Стариновская ул., 21', district: 'Уручье', metro: 'м. Уручье, ~720 м', city: 'Минск',
  phone: '+375 29 371-00-06', ig: 'https://instagram.com/onlynails_studio/', tg: 'https://t.me/onlynails_studio',
  viber: 'viber://chat?number=%2B375293710006', wa: 'https://wa.me/375293710006',
  rating: '5,0', marks: 109, rev: 55, oid: '97460454825', slug: 'onlynails',
}
const CREAM = '#f5efe9', PAPER = '#fffaf6', INK = '#1d1722', PLUM = '#3b1f4d', LILAC = '#b9a3d6', LINE = 'rgba(29,23,34,.12)'
const SERIF = "font-['Instrument_Serif',serif]", BODY = "font-['Manrope',sans-serif]"
const go = id => { const el = document.querySelector(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { offset: -72 }) : el.scrollIntoView({ behavior: 'smooth' }) }
const pick = detail => { window.dispatchEvent(new CustomEvent('on-pick', { detail })); go('#book') }

/* ---------------- cat-eye shader: cursor = magnet ---------------- */
const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const FRAG = `precision mediump float;
uniform vec2 r;uniform vec2 m;uniform float t;uniform float s;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec2 uv=gl_FragCoord.xy/r;float a=r.x/r.y;vec2 p=uv;p.x*=a;vec2 mm=m;mm.x*=a;
  vec2 d=p-mm;float ang=.5+.25*sin(t*.3);vec2 dir=vec2(cos(ang),sin(ang));
  float dist=abs(dot(d,vec2(-dir.y,dir.x)));
  float band=exp(-dist*dist*(26.+s*30.));
  float glow=exp(-length(d)*2.4);
  vec2 g=gl_FragCoord.xy*.42;
  float fl=pow(n(g+vec2(t*.6,0.)),9.)*1.6+pow(n(g*1.7-vec2(0.,t*.4)),12.)*1.2;
  float deep=n(uv*3.+t*.05);
  vec3 base=mix(vec3(.07,.04,.11),vec3(.24,.11,.32),uv.y*.8+deep*.25);
  vec3 sh=mix(vec3(.72,.62,.95),vec3(1.,.9,.97),glow);
  vec3 col=base+sh*band*(.45+.55*glow)+fl*(band*1.6+.12)*vec3(1.,.95,1.);
  float hl=smoothstep(.05,0.,abs(uv.x-.26-(uv.y-.8)*.25))*smoothstep(.45,.95,uv.y);
  col+=vec3(1.)*hl*.28;
  col*=1.-smoothstep(.55,1.05,length((uv-.5)*vec2(1.2,1.)))*.55;
  gl_FragColor=vec4(col,1.);
}`
function CatEye({ className = '', lite }) {
  const cv = useRef(null)
  const [touched, setTouched] = useState(false)
  useEffect(() => {
    const c = cv.current; if (!c || lite) return
    const gl = c.getContext('webgl', { antialias: false, alpha: false }); if (!gl) return
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o }
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr); gl.useProgram(pr)
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const U = { r: gl.getUniformLocation(pr, 'r'), m: gl.getUniformLocation(pr, 'm'), t: gl.getUniformLocation(pr, 't'), s: gl.getUniformLocation(pr, 's') }
    const dpr = Math.min(devicePixelRatio || 1, 1.5)
    const size = () => { const r = c.getBoundingClientRect(); c.width = Math.max(1, r.width * dpr); c.height = Math.max(1, r.height * dpr); gl.viewport(0, 0, c.width, c.height) }
    size(); const ro = new ResizeObserver(size); ro.observe(c)
    let tx = 0.5, ty = 0.55, mx = 0.5, my = 0.55, sharp = 0, ts = 0, last = -9999, vis = true, id
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting }); io.observe(c)
    const move = (x, y) => { const r = c.getBoundingClientRect(); tx = (x - r.left) / r.width; ty = 1 - (y - r.top) / r.height; ts = 1; last = performance.now(); setTouched(true) }
    const pm = e => move(e.clientX, e.clientY)
    const tm = e => { const t = e.touches[0]; if (t) move(t.clientX, t.clientY) }
    c.addEventListener('pointermove', pm); c.addEventListener('touchmove', tm, { passive: true })
    const t0 = performance.now()
    const loop = now => {
      id = requestAnimationFrame(loop); if (!vis) return
      const t = (now - t0) / 1000
      if (now - last > 2200) { tx = 0.5 + Math.sin(t * 0.5) * 0.28; ty = 0.5 + Math.sin(t * 0.33 + 1) * 0.25; ts = 0.2 }
      mx += (tx - mx) * 0.08; my += (ty - my) * 0.08; sharp += (ts - sharp) * 0.05
      gl.uniform2f(U.r, c.width, c.height); gl.uniform2f(U.m, mx, my); gl.uniform1f(U.t, t); gl.uniform1f(U.s, sharp)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    id = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); c.removeEventListener('pointermove', pm); c.removeEventListener('touchmove', tm) }
  }, [lite])
  return (
    <div className={'relative overflow-hidden ' + className} style={{ background: lite ? `linear-gradient(160deg, #241032, #0f0717 55%), radial-gradient(40% 20% at 50% 50%, ${LILAC}, transparent)` : '#120a1a' }}>
      {lite ? <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(115deg, transparent 38%, rgba(220,205,255,.75) 50%, transparent 62%)' }} /> : <canvas ref={cv} className="absolute inset-0 h-full w-full touch-pan-y" aria-hidden="true" />}
      <AnimatePresence>{!touched && !lite && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pointer-events-none absolute inset-x-0 top-[16%] text-center text-[13px] font-semibold uppercase tracking-[.18em] text-white/80">Проведите — как магнитом</motion.p>}</AnimatePresence>
    </div>
  )
}

/* ---------------- hero ---------------- */
function Hero({ lite }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const nailY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const nailR = useTransform(scrollYProgress, [0, 1], [0, 6])
  const mob = useIsMobile()
  return (
    <section ref={ref} id="top" className="relative overflow-hidden px-5 pb-16 pt-6 md:px-10 md:pb-24 md:pt-16" style={{ background: CREAM }}>
      <div className="mx-auto grid max-w-[1280px] items-center gap-6 md:grid-cols-[1.15fr_.85fr] md:gap-14">
        <div>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] font-bold uppercase tracking-[.16em] text-[#1d1722]/60">
            <span style={{ color: PLUM }}>Ногтевая студия</span><span aria-hidden="true">·</span><span>{b.district}, {b.addr}</span>
          </p>
          <h1 className={`${SERIF} mt-4 text-[clamp(46px,7.4vw,112px)] leading-[.92] tracking-[-0.02em]`}>
            <LineReveal delay={0.05}>Маникюр,</LineReveal>
            <LineReveal delay={0.12}>педикюр <i style={{ color: PLUM }}>и взгляд</i></LineReveal>
            <LineReveal delay={0.19}>на Уручье</LineReveal>
          </h1>
          <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-[17px] font-bold hover:underline">
            <span className="flex gap-0.5" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={18} fill={PLUM} stroke={PLUM} />)}</span>
            {b.rating} · {b.marks} оценок · {b.rev} отзывов на Яндекс Картах
          </a>
          <p className="mt-6 max-w-[520px] text-[18px] leading-relaxed text-[#1d1722]/75">Гель-лак, френч, педикюр, брови и ресницы. Можно в 4 руки — маникюр и педикюр одновременно, и мы проверим, что записали оба.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#book" className="inline-flex h-16 items-center justify-center gap-2 rounded-full px-8 text-[18px] font-bold text-white shadow-[0_20px_40px_-20px_rgba(59,31,77,.9)] hover:brightness-125" style={{ background: PLUM }}>Записаться <ArrowRight size={20} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-16 items-center justify-center gap-3 rounded-full border px-7 text-[18px] font-bold hover:bg-[#1d1722] hover:text-white" style={{ borderColor: 'rgba(29,23,34,.25)' }}><Phone size={19} />{b.phone}</a>
          </div>
          <p className="mt-5 text-[15px] text-[#1d1722]/60">{b.metro} · работаем до 21:00, график уточняйте</p>
        </div>
        <motion.div style={mob ? undefined : { y: nailY, rotate: nailR }} className="relative order-first mx-auto w-full md:order-none md:w-[min(78vw,400px)]">
          <CatEye lite={lite} className={mob ? 'h-[110px] w-full rounded-full shadow-[0_30px_60px_-30px_rgba(59,31,77,.75)]' : 'aspect-[3/4.3] w-full shadow-[0_50px_90px_-40px_rgba(59,31,77,.75)] [border-radius:50%_50%_44%_44%/38%_38%_62%_62%]'} />
          <div className="absolute -left-4 bottom-10 hidden rounded-2xl md:block border bg-white/85 px-4 py-3 text-[14px] font-semibold shadow-lg backdrop-blur md:-left-12" style={{ borderColor: LINE }}>
            <span className="block text-[12px] uppercase tracking-[.14em] text-[#1d1722]/55">Эффект</span>«кошачий глаз»
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
const SVC = [
  { k: 'mani', t: 'Маникюр с гель-лаком', d: 'Снятие, обработка, выравнивание и покрытие. Дизайн — по договорённости.', I: Hand, time: 'обычно 1,5–2 ч' },
  { k: 'pedi', t: 'Педикюр с гель-лаком', d: 'Обработка стоп и ногтей, покрытие. За педикюр студию отдельно хвалят в отзывах.', I: Footprints, time: 'обычно 1,5–2 ч' },
  { k: 'french', t: 'Френч', d: 'Классическая или цветная линия улыбки на гель-лаке.', I: Brush, time: 'к маникюру + время' },
  { k: 'fix', t: 'Снятие и коррекция', d: 'Аккуратно снимем старое покрытие, поправим чужую работу.', I: Layers, time: 'зависит от покрытия' },
  { k: 'brows', t: 'Брови', d: 'Коррекция формы и окрашивание.', I: Sparkles, time: 'обычно до часа' },
  { k: 'lashes', t: 'Ресницы', d: 'Наращивание или ламинирование — подскажем, что подойдёт.', I: Eye, time: 'обычно 1,5–2,5 ч' },
]
function Services() {
  return (
    <section id="services" className="px-5 py-24 md:px-10 md:py-32" style={{ background: PAPER }}>
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-6 md:grid-cols-[1.1fr_.9fr] md:items-end">
          <div>
            <p className="text-[14px] font-bold uppercase tracking-[.16em]" style={{ color: PLUM }}>Услуги</p>
            <h2 className={`${SERIF} mt-3 text-[clamp(42px,5.6vw,84px)] leading-[.95]`}>Руки, ноги, <i>взгляд</i></h2>
          </div>
          <p className="text-[17px] leading-relaxed text-[#1d1722]/70">Цену уточнит администратор при записи — она зависит от длины, дизайна и снятия. Время — ориентир.</p>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SVC.map((s, i) => (
            <Reveal key={s.k} delay={(i % 3) * 0.06} className="group flex flex-col rounded-[28px] border p-7 transition-shadow hover:shadow-[0_30px_60px_-35px_rgba(59,31,77,.5)]" style={{ borderColor: LINE, background: '#fff' }}>
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-full" style={{ background: '#efe6f6', color: PLUM }}><s.I size={22} /></span>
                <span className={`${SERIF} text-[28px] italic text-[#1d1722]/30`}>0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-[22px] font-extrabold leading-tight">{s.t}</h3>
              <p className="mt-2 flex-1 text-[16px] leading-relaxed text-[#1d1722]/70">{s.d}</p>
              <p className="mt-5 flex items-center gap-2 text-[15px] text-[#1d1722]/75"><Clock size={16} />{s.time}</p>
              <button type="button" onClick={() => pick({ svcs: [s.k] })} className="mt-5 inline-flex h-12 items-center justify-center gap-1.5 rounded-full border text-[16px] font-bold transition-colors hover:text-white group-hover:border-[#3b1f4d] hover:bg-[#3b1f4d]" style={{ borderColor: 'rgba(29,23,34,.2)' }}>Записаться</button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- 4 hands planner ---------------- */
const DUR = { mani: [1.5, 2], pedi: [1.5, 2], brows: [0.5, 1], lashes: [1.5, 2.5] }
const PL = [
  { k: 'mani', t: 'Маникюр + гель-лак', I: Hand, track: 'Руки' },
  { k: 'pedi', t: 'Педикюр + гель-лак', I: Footprints, track: 'Ноги' },
  { k: 'brows', t: 'Брови', I: Sparkles, track: 'Брови' },
  { k: 'lashes', t: 'Ресницы', I: Eye, track: 'Ресницы' },
]
const fmt = v => String(v).replace('.', ',')
function planOf(sel, four) {
  const par = four && sel.includes('mani') && sel.includes('pedi')
  let rows = [], cur = 0, lo = 0, hi = 0
  if (par) { rows.push({ k: 'mani', start: 0, len: 2, m: 1 }, { k: 'pedi', start: 0, len: 2, m: 2 }); cur = 2; lo = 1.5; hi = 2 }
  sel.filter(k => !(par && (k === 'mani' || k === 'pedi'))).forEach(k => { const [a, z] = DUR[k]; rows.push({ k, start: cur, len: z, m: 1 }); cur += z; lo += a; hi += z })
  return { rows, total: cur || 1, lo, hi, par }
}
function PlanRow({ r, total }) {
  const it = PL.find(x => x.k === r.k)
  return (
    <div className="grid grid-cols-[88px_1fr] items-center gap-3 md:grid-cols-[110px_1fr]">
      <span className="text-[15px] font-semibold text-white/70">{it.track}</span>
      <div className="relative h-12 rounded-full bg-white/[.06]">
        <motion.div layout transition={{ type: 'spring', stiffness: 160, damping: 22 }} className="absolute inset-y-1 flex items-center gap-2 overflow-hidden rounded-full px-4 text-[14px] font-bold text-[#1d1722]"
          style={{ left: `calc(${(r.start / total) * 100}% + 2px)`, width: `calc(${(r.len / total) * 100}% - 4px)`, background: r.m === 2 ? '#f2c6dc' : LILAC }}>
          <it.I size={16} className="shrink-0" /><span className="truncate">мастер {r.m}</span>
        </motion.div>
      </div>
    </div>
  )
}
function Planner() {
  const [sel, setSel] = useState(['mani', 'pedi'])
  const [four, setFour] = useState(true)
  const p = planOf(sel, four)
  const tog = k => setSel(s => s.includes(k) ? s.filter(x => x !== k) : PL.map(x => x.k).filter(x => s.includes(x) || x === k))
  const lines = sel.map(k => { const r = p.rows.find(x => x.k === k); return `${PL.find(x => x.k === k).t} — мастер ${r.m}${p.par && (k === 'mani' || k === 'pedi') ? ', одновременно' : ''}` })
  return (
    <section id="four" className="relative overflow-hidden px-5 py-24 text-white md:px-10 md:py-32" style={{ background: '#160d1d' }}>
      <div aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(50% 50% at 85% 0%, rgba(185,163,214,.25), transparent 70%)' }} />
      <div className="relative mx-auto max-w-[1280px]">
        <p className="text-[14px] font-bold uppercase tracking-[.16em]" style={{ color: LILAC }}>Полезное · визит в 4 руки</p>
        <div className="mt-3 grid gap-6 md:grid-cols-[1.1fr_.9fr] md:items-end">
          <h2 className={`${SERIF} text-[clamp(42px,5.6vw,84px)] leading-[.95]`}>Соберите визит — <i style={{ color: LILAC }}>увидите время</i></h2>
          <p className="text-[17px] leading-relaxed text-white/70">Отметьте услуги. В режиме «4 руки» маникюр и педикюр делают два мастера одновременно. Ниже — чек записи: каждая услуга отдельной строкой, чтобы ни одна не потерялась.</p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
          <div className="rounded-[28px] border border-white/10 bg-white/[.04] p-6 md:p-8">
            <p className="text-[16px] font-bold">Что делаем</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {PL.map(x => { const on = sel.includes(x.k); return (
                <button key={x.k} type="button" aria-pressed={on} onClick={() => tog(x.k)} className={`flex min-h-[64px] items-center gap-3 rounded-2xl border px-4 text-left text-[16px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${on ? 'border-[#b9a3d6] bg-[#b9a3d6] text-[#1d1722]' : 'border-white/15 hover:border-white/50'}`}>
                  <x.I size={20} className="shrink-0" />{x.t}
                </button>) })}
            </div>
            <label className="mt-6 flex min-h-[64px] cursor-pointer items-center justify-between gap-4 rounded-2xl border border-white/15 px-5">
              <span><span className="block text-[17px] font-bold">В 4 руки</span><span className="block text-[14px] text-white/60">маникюр и педикюр одновременно</span></span>
              <input type="checkbox" checked={four} onChange={e => setFour(e.target.checked)} className="peer sr-only" />
              <span aria-hidden="true" className={`relative h-8 w-14 shrink-0 rounded-full transition-colors ${four ? 'bg-[#b9a3d6]' : 'bg-white/20'}`}><span className={`absolute top-1 h-6 w-6 rounded-full bg-white transition-all ${four ? 'left-7' : 'left-1'}`} /></span>
            </label>
            {four && !(sel.includes('mani') && sel.includes('pedi')) && <p className="mt-3 text-[15px] text-white/60">Чтобы работали в 4 руки, отметьте и маникюр, и педикюр.</p>}
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/[.04] p-6 md:p-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <p className="text-[16px] font-bold">Ваш визит</p>
              <p className="text-[15px] text-white/60">ориентир — точное время скажет администратор</p>
            </div>
            <div className="mt-5 space-y-3">{sel.length ? p.rows.map(r => <PlanRow key={r.k} r={r} total={p.total} />) : <p className="py-6 text-white/60">Отметьте хотя бы одну услугу.</p>}</div>
            {sel.length > 0 && <p className="mt-6 text-[18px]">Всего примерно <b className={`${SERIF} text-[34px] font-normal`} style={{ color: LILAC }}>{fmt(p.lo)}–{fmt(p.hi)} ч</b>{p.par && <span className="text-white/60"> вместо {fmt(p.lo + 1.5)}–{fmt(p.hi + 2)} ч по очереди</span>}</p>}
            {sel.length > 0 && (
              <div className="mt-6 rounded-2xl bg-[#fffaf6] p-5 text-[#1d1722]">
                <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[.14em] text-[#1d1722]/55"><Check size={16} />Чек записи</p>
                <ul className="mt-3 space-y-2 text-[16px]">{lines.map(l => <li key={l} className="flex gap-2"><span style={{ color: PLUM }}>—</span>{l}</li>)}</ul>
                <button type="button" onClick={() => pick({ svcs: sel, four: p.par })} className="mt-5 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full text-[17px] font-bold text-white hover:brightness-125" style={{ background: PLUM }}>Записаться с этим чеком <ArrowRight size={18} /></button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- telegram bot ---------------- */
function Bot() {
  return (
    <section id="bot" className="px-5 py-20 md:px-10 md:py-24" style={{ background: CREAM }}>
      <div className="mx-auto grid max-w-[1280px] items-center gap-8 rounded-[36px] border p-7 md:grid-cols-[1.2fr_.8fr] md:p-12" style={{ borderColor: LINE, background: '#fff' }}>
        <div>
          <p className="flex items-center gap-2 text-[14px] font-bold uppercase tracking-[.16em]" style={{ color: PLUM }}><TG width="18" height="18" />Новое</p>
          <h2 className={`${SERIF} mt-3 text-[clamp(38px,4.6vw,68px)] leading-[.95]`}>Запись через <i>Telegram-бот</i></h2>
          <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-[#1d1722]/75">Запись в 3 касания: услуга, мастер, время. За 2 часа до визита бот напомнит, а студия сразу получит запись в Telegram — без «сбоя программы».</p>
          <a href={`/portfolio/bot/?b=${b.slug}`} target="_blank" rel="noopener" className="mt-7 inline-flex h-14 items-center gap-2 rounded-full px-7 text-[17px] font-bold text-white hover:brightness-125" style={{ background: '#2aa0da' }}>Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <ol className="space-y-3">
          {[['1', 'Выбрать услугу'], ['2', 'Выбрать мастера и время'], ['3', 'Подтвердить']].map(([n, t]) => (
            <li key={n} className="flex items-center gap-4 rounded-2xl px-5 py-4" style={{ background: '#f4eef9' }}><span className={`${SERIF} text-[30px] italic`} style={{ color: PLUM }}>{n}</span><span className="text-[17px] font-bold">{t}</span></li>
          ))}
          <li className="flex items-center gap-4 rounded-2xl border border-dashed px-5 py-4" style={{ borderColor: LILAC }}><Bell size={22} style={{ color: PLUM }} /><span className="text-[16px]">Напоминание за 2 часа</span></li>
        </ol>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const HOW = [
  { t: 'Записываетесь', d: 'На сайте, в Telegram, Viber, WhatsApp или по телефону. Отмечаете все услуги сразу.' },
  { t: 'Получаете чек записи', d: 'Список услуг, мастер и время — проверьте, что всё верно.' },
  { t: 'Приходите', d: `${b.addr}, ${b.district}. От метро Уручье — около 10 минут пешком.` },
  { t: 'Уходите с готовыми ногтями', d: 'Подскажем, когда прийти на коррекцию, и запишем заранее.' },
]
function How() {
  return (
    <section id="how" className="px-5 py-24 md:px-10 md:py-32" style={{ background: PAPER }}>
      <div className="mx-auto max-w-[1280px]">
        <p className="text-[14px] font-bold uppercase tracking-[.16em]" style={{ color: PLUM }}>Как это работает</p>
        <h2 className={`${SERIF} mt-3 text-[clamp(42px,5.6vw,84px)] leading-[.95]`}>Четыре шага, <i>ноль путаницы</i></h2>
        <ol className="mt-14 grid gap-4 md:grid-cols-4">
          {HOW.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.07} className="rounded-[28px] border p-7" style={{ borderColor: LINE, background: '#fff' }}>
              <span className={`${SERIF} block text-[56px] italic leading-none`} style={{ color: LILAC }}>{i + 1}</span>
              <h3 className="mt-5 text-[20px] font-extrabold">{s.t}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-[#1d1722]/70">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- reviews ---------------- */
function Reviews() {
  return (
    <section id="reviews" className="px-5 py-24 md:px-10 md:py-32" style={{ background: CREAM }}>
      <div className="mx-auto max-w-[1280px]">
        <p className="text-[14px] font-bold uppercase tracking-[.16em]" style={{ color: PLUM }}>Отзывы</p>
        <ScrollWords text="«Исправила работу другого мастера» — так пишут о мастере Юлии. А за педикюр отдельно благодарят Лилиану." className={`${SERIF} mt-5 max-w-[1100px] text-[clamp(34px,4.6vw,68px)] leading-[1.02]`} dim={0.18} />
        <div className="mt-14 grid gap-4 md:grid-cols-4">
          <Reveal className="rounded-[28px] p-8 text-white md:col-span-2 md:row-span-2" style={{ background: PLUM }}>
            <p className="text-[15px] font-semibold text-white/70">Яндекс Карты</p>
            <p className={`${SERIF} mt-3 text-[clamp(110px,14vw,190px)] leading-[.8]`}>{b.rating}</p>
            <div className="mt-5 flex gap-1" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={24} fill={LILAC} stroke={LILAC} />)}</div>
            <p className="mt-4 text-[19px]">{b.marks} оценок · {b.rev} отзывов</p>
            <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-8 inline-flex h-14 items-center gap-2 rounded-full border border-white/30 px-6 text-[17px] font-bold hover:bg-white hover:text-[#3b1f4d]">Читать отзывы <ArrowUpRight size={18} /></a>
          </Reveal>
          <Reveal delay={0.05} className="rounded-[28px] border p-7 md:col-span-2" style={{ borderColor: LINE, background: '#fff' }}>
            <p className={`${SERIF} text-[64px] leading-none`} style={{ color: PLUM }}>95%</p>
            <p className="mt-2 text-[17px]">положительных упоминаний уюта и атмосферы в отзывах</p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[28px] border p-7" style={{ borderColor: LINE, background: '#fff' }}>
            <p className={`${SERIF} text-[56px] leading-none`} style={{ color: PLUM }}>92%</p>
            <p className="mt-2 text-[16px]">положительных — о педикюре</p>
          </Reveal>
          <Reveal delay={0.15} className="rounded-[28px] border p-7" style={{ borderColor: LINE, background: '#fff' }}>
            <p className="text-[18px] font-extrabold">Записываются за недели</p>
            <p className="mt-2 text-[16px] text-[#1d1722]/70">Удобное время лучше бронировать заранее.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const MASTERS = ['Любой мастер', 'Юлия', 'Лилиана']
const WHEN = [{ t: 'Ближайшее окно', d: 'что есть свободного' }, { t: 'На этой неделе', d: 'подберём день' }, { t: 'Через 1–2 недели', d: 'спланируем заранее' }]
const BSVC = [...PL, { k: 'french', t: 'Френч', I: Brush }, { k: 'fix', t: 'Снятие / коррекция', I: Layers }]
function Chip({ on, onClick, children, className = '' }) {
  return <button type="button" aria-pressed={!!on} onClick={onClick} className={`min-h-[56px] rounded-2xl border px-4 py-3 text-left text-[16px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b1f4d] ${on ? 'border-[#3b1f4d] bg-[#3b1f4d] text-white' : 'border-[#1d1722]/15 bg-white hover:border-[#1d1722]/50'} ${className}`}>{children}</button>
}
const inputCls = 'mt-2 h-16 w-full rounded-2xl border bg-white px-5 text-[18px] outline-none focus:border-[#3b1f4d]'
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0), [svcs, setSvcs] = useState([]), [four, setFour] = useState(false), [master, setMaster] = useState(MASTERS[0]), [when, setWhen] = useState(''), [err, setErr] = useState('')
  const head = useRef(null)
  useEffect(() => { if (step) head.current?.focus() }, [step])
  useEffect(() => {
    const h = e => { setSvcs(e.detail.svcs || []); setFour(!!e.detail.four); setStep(0); setErr('') }
    window.addEventListener('on-pick', h); return () => window.removeEventListener('on-pick', h)
  }, [])
  const canFour = svcs.includes('mani') && svcs.includes('pedi')
  const tog = k => { setErr(''); setSvcs(s => s.includes(k) ? s.filter(x => x !== k) : [...s, k]) }
  const next = e => {
    e.preventDefault()
    if (step === 0 && !svcs.length) return setErr('Отметьте хотя бы одну услугу')
    if (step === 1 && !when) return setErr('Выберите, когда удобно')
    setErr('')
    if (step < 2) setStep(step + 1); else bk.submit()
  }
  const titles = ['Что делаем?', 'Мастер и время', 'Контакты и чек']
  return (
    <section id="book" className="px-5 py-24 md:px-10 md:py-32" style={{ background: PAPER }}>
      <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="text-[14px] font-bold uppercase tracking-[.16em]" style={{ color: PLUM }}>Запись</p>
          <h2 className={`${SERIF} mt-3 text-[clamp(42px,5vw,76px)] leading-[.95]`}>Записаться <i>за минуту</i></h2>
          <p className="mt-6 max-w-[420px] text-[17px] leading-relaxed text-[#1d1722]/70">Три шага — администратор перезвонит или напишет и подтвердит время. Или сразу:</p>
          <a href={'tel:' + tel(b.phone)} className="mt-8 flex items-center gap-5 rounded-[24px] border p-5 hover:border-[#3b1f4d]" style={{ borderColor: LINE, background: '#fff' }}>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full text-white" style={{ background: PLUM }}><Phone size={22} /></span>
            <span><span className="block text-[14px] font-semibold text-[#1d1722]/60">Позвонить в студию</span><span className="block text-[23px] font-extrabold">{b.phone}</span></span>
          </a>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={b.tg} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 rounded-full border px-5 text-[15px] font-bold hover:bg-white" style={{ borderColor: LINE }}><TG />Telegram</a>
            <a href={b.viber} className="inline-flex h-12 items-center gap-2 rounded-full border px-5 text-[15px] font-bold hover:bg-white" style={{ borderColor: LINE }}>Viber</a>
            <a href={b.wa} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 rounded-full border px-5 text-[15px] font-bold hover:bg-white" style={{ borderColor: LINE }}><WA />WhatsApp</a>
          </div>
        </div>
        <div className="rounded-[32px] border p-6 md:p-10" style={{ borderColor: LINE, background: '#f7f1fa' }}>
          {bk.s.sent ? (
            <div className="py-10 text-center" role="status">
              <CheckDraw className="mx-auto text-[#3b1f4d]" size={84} />
              <p className={`${SERIF} mt-6 text-[44px] leading-none`}>Заявка принята</p>
              <p className="mx-auto mt-4 max-w-[440px] text-[17px] leading-relaxed text-[#1d1722]/75">Подтвердим время и пришлём чек записи. В готовом сайте заявка сразу придёт вам в Telegram.</p>
              <button type="button" onClick={() => { bk.reset(); setStep(0); setSvcs([]); setWhen(''); setFour(false) }} className="mt-8 h-12 text-[16px] font-bold underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex gap-2" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} className="h-1.5 flex-1 rounded-full" style={{ background: i <= step ? PLUM : 'rgba(29,23,34,.12)' }} />)}</div>
              <p className="mt-4 text-[14px] font-semibold text-[#1d1722]/60">Шаг {step + 1} из 3</p>
              <h3 ref={head} tabIndex={-1} className={`${SERIF} mb-6 mt-1 text-[38px] leading-none outline-none`}>{titles[step]}</h3>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.2 }}>
                  {step === 0 && (<>
                    <div className="grid gap-2 sm:grid-cols-2">{BSVC.map(x => <Chip key={x.k} on={svcs.includes(x.k)} onClick={() => tog(x.k)}><span className="flex items-center gap-3"><x.I size={19} />{x.t}</span></Chip>)}</div>
                    {canFour && <label className="mt-4 flex min-h-[56px] cursor-pointer items-center gap-3 rounded-2xl border bg-white px-4 text-[16px] font-bold" style={{ borderColor: LINE }}><input type="checkbox" checked={four} onChange={e => setFour(e.target.checked)} className="h-5 w-5 accent-[#3b1f4d]" />В 4 руки — маникюр и педикюр одновременно</label>}
                  </>)}
                  {step === 1 && (<>
                    <p className="text-[16px] font-bold">Мастер</p>
                    <div className="mt-2 grid grid-cols-3 gap-2">{MASTERS.map(m => <Chip key={m} on={master === m} onClick={() => setMaster(m)} className="text-center">{m}</Chip>)}</div>
                    <p className="mt-6 text-[16px] font-bold">Когда удобно</p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">{WHEN.map(w => <Chip key={w.t} on={when === w.t} onClick={() => { setWhen(w.t); setErr('') }}><span className="block">{w.t}</span><span className="block text-[14px] font-normal opacity-75">{w.d}</span></Chip>)}</div>
                  </>)}
                  {step === 2 && (<div className="space-y-5">
                    <div><label htmlFor="on-name" className="text-[16px] font-bold">Имя</label><input id="on-name" value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className={inputCls + ' border-[#1d1722]/15'} /></div>
                    <div><label htmlFor="on-phone" className="text-[16px] font-bold">Телефон</label>
                      <input id="on-phone" value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby={bk.s.err ? 'on-perr' : undefined} className={inputCls + (bk.s.err ? ' border-[#c0392b]' : ' border-[#1d1722]/15')} /></div>
                    {bk.s.err && <p id="on-perr" className="text-[15px] font-semibold text-[#c0392b]">Проверьте номер: 12 цифр, начиная с +375.</p>}
                    <div className="rounded-2xl bg-white p-5">
                      <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[.14em] text-[#1d1722]/55"><Check size={15} />Чек записи</p>
                      <ul className="mt-2 space-y-1 text-[16px]">{svcs.map(k => <li key={k}>— {BSVC.find(x => x.k === k).t}{four && canFour && (k === 'mani' || k === 'pedi') ? ' (в 4 руки)' : ''}</li>)}</ul>
                      <p className="mt-2 text-[15px] text-[#1d1722]/65">{master} · {when}</p>
                    </div>
                  </div>)}
                </motion.div>
              </AnimatePresence>
              {err && <p className="mt-4 text-[15px] font-semibold text-[#c0392b]" role="alert">{err}</p>}
              <div className="mt-8 flex items-center justify-between gap-4">
                {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="h-14 px-2 text-[16px] font-bold text-[#1d1722]/65 hover:text-[#1d1722]">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-16 items-center gap-2 rounded-full px-8 text-[18px] font-bold text-white hover:brightness-125 disabled:opacity-60" style={{ background: PLUM }}>{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Записаться'} <ArrowRight size={19} /></button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

/* ---------------- faq ---------------- */
const FAQ = [
  ['Сколько длится маникюр с покрытием?', 'Обычно 1,5–2 часа, с дизайном или сложным снятием — дольше. Точное время подскажет администратор.'],
  ['Можно маникюр и педикюр одновременно?', 'Да, в 4 руки. При записи отметьте обе услуги — в чеке записи увидите, что записаны два мастера.'],
  ['Исправите покрытие после другого мастера?', 'Да, такие отзывы у студии есть. Напишите, что не так, — подберём время с запасом.'],
  ['Как узнать цену?', 'Стоимость зависит от длины, дизайна и снятия — администратор назовёт её при записи.'],
  ['За сколько записываться?', 'Удобное время разбирают заранее — лучше бронировать за 1–2 недели. Ближайшие окна уточняйте в мессенджере.'],
  ['Как добраться?', `${b.addr}, ${b.district}. От метро Уручье около 720 м. Парковку рядом уточните по телефону.`],
]
function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="px-5 py-24 md:px-10 md:py-28" style={{ background: CREAM }}>
      <div className="mx-auto grid max-w-[1280px] gap-10 md:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="text-[14px] font-bold uppercase tracking-[.16em]" style={{ color: PLUM }}>Вопросы</p>
          <h2 className={`${SERIF} mt-3 text-[clamp(42px,5vw,76px)] leading-[.95]`}>Частые <i>вопросы</i></h2>
        </div>
        <div className="border-t" style={{ borderColor: LINE }}>
          {FAQ.map(([q, a], i) => (
            <div key={q} className="border-b" style={{ borderColor: LINE }}>
              <h3><button type="button" aria-expanded={open === i} aria-controls={'onf-' + i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-[72px] w-full items-center justify-between gap-4 py-4 text-left text-[18px] font-extrabold">
                {q}<span className="grid h-10 w-10 shrink-0 place-items-center rounded-full" style={{ background: open === i ? PLUM : 'rgba(29,23,34,.07)', color: open === i ? '#fff' : INK }}>{open === i ? <Minus size={18} /> : <Plus size={18} />}</span>
              </button></h3>
              <AnimatePresence initial={false}>{open === i && <motion.div id={'onf-' + i} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><p className="pb-6 text-[17px] leading-relaxed text-[#1d1722]/75">{a}</p></motion.div>}</AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- contacts ---------------- */
function Contact() {
  return (
    <section id="contact" className="px-5 py-24 md:px-10 md:py-28" style={{ background: PAPER }}>
      <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="text-[14px] font-bold uppercase tracking-[.16em]" style={{ color: PLUM }}>Контакты</p>
          <h2 className={`${SERIF} mt-3 text-[clamp(42px,5vw,72px)] leading-[.95]`}>Уручье, <i>Стариновская, 21</i></h2>
          <ul className="mt-8 space-y-5 text-[17px]">
            <li className="flex items-start gap-3"><MapPin className="mt-1 shrink-0" size={21} style={{ color: PLUM }} /><span>{b.addr}<br /><span className="text-[#1d1722]/60">{b.district}, {b.metro}</span></span></li>
            <li className="flex items-start gap-3"><Clock className="mt-1 shrink-0" size={21} style={{ color: PLUM }} />До 21:00 — полный график уточняйте</li>
            <li><a href={'tel:' + tel(b.phone)} className="flex items-center gap-3 text-[25px] font-extrabold"><Phone size={21} style={{ color: PLUM }} />{b.phone}</a></li>
            <li className="flex flex-wrap gap-x-5 gap-y-2 font-semibold">
              <a href={b.ig} target="_blank" rel="noopener" className="flex items-center gap-2 hover:underline"><IG style={{ color: PLUM }} />Instagram</a>
              <a href={b.tg} target="_blank" rel="noopener" className="flex items-center gap-2 hover:underline"><TG style={{ color: PLUM }} />Telegram</a>
              <a href={b.viber} className="hover:underline">Viber</a>
              <a href={b.wa} target="_blank" rel="noopener" className="flex items-center gap-2 hover:underline"><WA style={{ color: PLUM }} />WhatsApp</a>
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-full px-7 text-[17px] font-bold text-white" style={{ background: PLUM }}><Phone size={18} />Позвонить</a>
            <a href={`https://yandex.by/maps/org/${b.oid}/`} target="_blank" rel="noopener" className="inline-flex h-14 items-center gap-2 rounded-full border px-6 text-[17px] font-bold hover:bg-white" style={{ borderColor: 'rgba(29,23,34,.25)' }}>Маршрут <ArrowUpRight size={18} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[32px] border md:h-[480px]" style={{ borderColor: LINE }}><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

/* ---------------- header ---------------- */
const NAV = [['#services', 'Услуги'], ['#four', 'В 4 руки'], ['#how', 'Как это работает'], ['#reviews', 'Отзывы'], ['#contact', 'Контакты']]
function useActive() {
  const [a, setA] = useState('')
  useEffect(() => {
    const els = ['#services', '#four', '#bot', '#how', '#reviews', '#book', '#faq', '#contact'].map(h => document.querySelector(h)).filter(Boolean)
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setA('#' + e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [])
  return { '#bot': '#four', '#book': '#reviews', '#faq': '#contact' }[a] || a
}
function Header() {
  const active = useActive()
  return (
    <header className="sticky top-0 z-50 border-b bg-[#f5efe9]/85 backdrop-blur-md" style={{ borderColor: LINE }}>
      <div className="mx-auto flex h-[64px] max-w-[1320px] items-center justify-between gap-4 px-4 md:h-[72px] md:px-10">
        <a href="#top" className="min-w-0 leading-none" aria-label="Onlynails — наверх">
          <span className={`${SERIF} block text-[26px] leading-none`}>only<i style={{ color: PLUM }}>nails</i></span>
          <span className="mt-0.5 block text-[12px] font-bold uppercase tracking-[.14em] text-[#1d1722]/55">студия · Уручье</span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([h, t]) => <a key={h} href={h} aria-current={active === h ? 'true' : undefined} className={`relative rounded-full px-4 py-2 text-[15px] font-bold transition-colors ${active === h ? 'text-white' : 'text-[#1d1722]/70 hover:text-[#1d1722]'}`}>{active === h && <motion.span layoutId="on-nav" className="absolute inset-0 rounded-full" style={{ background: PLUM }} />}<span className="relative">{t}</span></a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <a href={'tel:' + tel(b.phone)} className="hidden text-[16px] font-extrabold xl:inline">{b.phone}</a>
          <a href={'tel:' + tel(b.phone)} className="grid h-11 w-11 place-items-center rounded-full border sm:hidden" style={{ borderColor: 'rgba(29,23,34,.2)' }} aria-label="Позвонить"><Phone size={18} /></a>
          <a href="#book" className="hidden h-11 items-center rounded-full px-5 text-[15px] font-bold text-white sm:inline-flex hover:brightness-125" style={{ background: PLUM }}>Записаться</a>
        </div>
      </div>
    </header>
  )
}

function App() {
  useSmooth()
  const lite = useLite()
  return (
    <MotionConfig reducedMotion="user">
      <div className={`${BODY} text-[17px]`} style={{ background: CREAM, color: INK, '--sel': PLUM, '--selc': '#fff' }}>
        <Ribbon name={b.name} bg={PLUM} fg="#fff" />
        <Header />
        <main>
          <Hero lite={lite} />
          <Services />
          <Planner />
          <Bot />
          <How />
          <Reviews />
          <Book />
          <Faq />
          <Contact />
        </main>
        <footer className="border-t px-5 py-10 text-[15px] md:px-10" style={{ borderColor: LINE, color: 'rgba(29,23,34,.6)' }}>
          <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-4"><span>© 2026 {b.name} · Концепт сайта — Артём</span><span>{b.addr}, {b.city}</span></div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#f5efe9]/95 backdrop-blur border-t border-black/10" callCls="rounded-full border border-black/20 text-[17px]" bookCls="rounded-full bg-[#3b1f4d] text-white text-[17px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
