import React, { useRef, useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, MapPin, Clock, Star, Plus, Minus, RotateCcw, Send, Bell, Copy, Check } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, LineReveal, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, IG, TG } from '../lib/kit'

const b = {
  name: 'Brows & Wine', addr: 'ул. Димитрова, 5', metro: 'м. Фрунзенская — 540 м, рядом Немига', city: 'Минск',
  phone: '+375 33 377-90-65', tg: 'https://t.me/Brows_and_wine', ig: 'https://instagram.com/brows_and_wine', igName: '@brows_and_wine',
  rating: '5,0', marks: 208, reviews: 108, oid: '34454723805', slug: 'browswine',
}
const BG = '#f4ece2', WINE = '#5a1424', DEEP = '#2b0a12', ROSE = '#e8b9a9', INK = '#2a1a1c', LINE = 'rgba(90,20,36,.16)'
const SERIF = "font-['Cormorant_Garamond',serif]", BODY = "font-['Onest',sans-serif]"
const go = id => { const el = document.querySelector(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { offset: -70 }) : el.scrollIntoView({ behavior: 'smooth' }) }
const pick = (svc, master) => { window.dispatchEvent(new CustomEvent('bw-pick', { detail: { svc, master } })); go('#book') }

/* ---------------- brow canvas: comb the hairs ---------------- */
const SHADES = [
  { k: 'henna', t: 'Хна, тёплый коричневый', c: [107, 59, 34] },
  { k: 'taupe', t: 'Тауп', c: [93, 74, 64] },
  { k: 'graphite', t: 'Графит', c: [52, 47, 46] },
  { k: 'light', t: 'Светло-коричневый', c: [150, 110, 76] },
]
const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
function makeRnd(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 } }
function browAt(t, w, h) {
  const x0 = w * 0.1, x1 = w * 0.88
  const arch = t < 0.64 ? Math.sin(t / 0.64 * Math.PI / 2) : 1 - Math.pow((t - 0.64) / 0.36, 1.5) * 0.85
  return [x0 + t * (x1 - x0), h * 0.7 - h * 0.3 * arch]
}
function buildHairs(w, h, n) {
  const r = makeRnd(11), out = []
  for (let i = 0; i < n; i++) {
    const t = Math.pow(r(), 0.92), u = r() - 0.5
    const [cx, cy] = browAt(t, w, h), [nx, ny] = browAt(Math.min(1, t + 0.01), w, h)
    const th = h * 0.26 * (1 - 0.78 * Math.pow(t, 1.3))
    const ta = Math.atan2(ny - cy, nx - cx)
    const ideal = (-Math.PI / 2 + 0.35) * (1 - ss(0.04, 0.3, t)) + (ta - 0.22 - u * 0.35) * ss(0.04, 0.3, t)
    out.push({ x: cx + (r() - 0.5) * w * 0.012, y: cy + u * th, t, ideal, off: (r() - 0.5) * 2.6, m: 1, bend: 0, L: h * (0.075 + r() * 0.07) * (1 - 0.35 * t), v: r(), wd: 0.8 + r() * 0.7 })
  }
  return out
}
function BrowCanvas({ shade, resetKey, onProgress }) {
  const cv = useRef(null), st = useRef({ hairs: [], w: 0, h: 0, dpr: 1, p: null, pp: null, col: [...SHADES[0].c], vis: true, auto: 0, last: -1 })
  useEffect(() => { st.current.hairs.forEach(hh => { hh.m = 1 }); st.current.last = -1 }, [resetKey])
  useEffect(() => {
    const c = cv.current, S = st.current, ctx = c.getContext('2d')
    const size = () => {
      const r = c.getBoundingClientRect(); S.dpr = Math.min(1.6, devicePixelRatio || 1)
      S.w = r.width; S.h = r.height; c.width = r.width * S.dpr; c.height = r.height * S.dpr
      const old = S.hairs; S.hairs = buildHairs(S.w, S.h, r.width < 500 ? 620 : 950)
      if (old.length === S.hairs.length) S.hairs.forEach((hh, i) => { hh.m = old[i].m })
    }
    size()
    const ro = new ResizeObserver(size); ro.observe(c)
    const io = new IntersectionObserver(([e]) => { S.vis = e.isIntersecting }); io.observe(c)
    const brush = (x, y, px, py, k) => {
      const R = S.h * 0.15, vx = x - px, vy = y - py, sp = Math.min(1, Math.hypot(vx, vy) / 14)
      for (const hh of S.hairs) {
        const d = Math.hypot(hh.x - x, hh.y - y)
        if (d < R) { const f = (1 - d / R) * k; hh.m = Math.max(0, hh.m - f * (0.14 + sp * 0.32)); hh.bend += (Math.atan2(vy, vx) - hh.ideal > 0 ? 1 : -1) * f * sp * 0.25 }
      }
    }
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const t0 = performance.now()
    let id
    const loop = now => {
      id = requestAnimationFrame(loop)
      if (!S.vis) return
      // auto demo: one sweep along the head of the brow
      const at = (now - t0 - 900) / 1700
      if (!reduce && at > 0 && at < 1 && !S.touched) {
        const [x, y] = browAt(at * 0.5, S.w, S.h), [px, py] = browAt(Math.max(0, at * 0.5 - 0.01), S.w, S.h)
        brush(x, y + S.h * 0.03, px, py + S.h * 0.03, 0.4); S.ghost = [x, y + S.h * 0.03]
      } else S.ghost = null
      if (S.p && S.pp && S.down) brush(S.p[0], S.p[1], S.pp[0], S.pp[1], 1)
      if (S.p) S.pp = S.p
      const tc = shadeRef.current
      for (let i = 0; i < 3; i++) S.col[i] += (tc[i] - S.col[i]) * 0.08
      ctx.setTransform(S.dpr, 0, 0, S.dpr, 0, 0); ctx.clearRect(0, 0, S.w, S.h)
      ctx.lineCap = 'round'
      let sum = 0
      for (const hh of S.hairs) {
        hh.bend *= 0.9; sum += hh.m
        const a = hh.ideal + hh.m * hh.off + hh.bend
        const ca = Math.cos(a), sa = Math.sin(a), cu = a - 0.32 * (1 - hh.m * 0.5)
        const tx = hh.x + ca * hh.L, ty = hh.y + sa * hh.L
        const k = 0.75 + hh.v * 0.5
        ctx.strokeStyle = `rgba(${S.col[0] * k | 0},${S.col[1] * k | 0},${S.col[2] * k | 0},${0.55 + hh.v * 0.4})`
        ctx.lineWidth = hh.wd * (1.5 - hh.t * 0.6)
        ctx.beginPath(); ctx.moveTo(hh.x, hh.y); ctx.quadraticCurveTo(hh.x + Math.cos(cu) * hh.L * 0.6, hh.y + Math.sin(cu) * hh.L * 0.6, tx, ty); ctx.stroke()
      }
      const g = S.ghost || (S.p && S.fine ? S.p : null)
      if (g) {
        ctx.save(); ctx.translate(g[0], g[1]); ctx.rotate(-0.5)
        ctx.strokeStyle = 'rgba(43,10,18,.75)'; ctx.lineWidth = 1.2
        for (let j = -5; j <= 5; j++) { ctx.beginPath(); ctx.moveTo(j * 2.6, -9); ctx.lineTo(j * 2.6, 9); ctx.stroke() }
        ctx.fillStyle = WINE; ctx.fillRect(-15, -2, -40, 4); ctx.restore()
      }
      const prog = Math.round((1 - sum / S.hairs.length) * 100)
      if (prog !== S.last) { S.last = prog; onProgress(prog) }
    }
    id = requestAnimationFrame(loop)
    const pos = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
    const dn = e => { S.down = true; S.touched = true; S.p = pos(e); S.pp = S.p; S.fine = e.pointerType === 'mouse'; c.setPointerCapture?.(e.pointerId) }
    const mv = e => { S.fine = e.pointerType === 'mouse'; S.p = pos(e); if (e.pointerType === 'mouse') { S.down = true; S.touched = true } }
    const up = () => { if (S.fine) return; S.down = false }
    const lv = () => { S.p = null; S.pp = null; S.down = false }
    c.addEventListener('pointerdown', dn); c.addEventListener('pointermove', mv); c.addEventListener('pointerup', up); c.addEventListener('pointerleave', lv)
    return () => { cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); c.removeEventListener('pointerdown', dn); c.removeEventListener('pointermove', mv); c.removeEventListener('pointerup', up); c.removeEventListener('pointerleave', lv) }
  }, [])
  const shadeRef = useRef(shade.c)
  shadeRef.current = shade.c
  return <canvas ref={cv} className="absolute inset-0 h-full w-full touch-none" style={{ cursor: 'none' }} aria-label="Интерактивная бровь: проведите по ней, чтобы расчесать волоски" role="img" />
}

function Mirror() {
  const [shade, setShade] = useState(SHADES[0]), [prog, setProg] = useState(0), [rk, setRk] = useState(0)
  const done = prog >= 85
  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-[999px_999px_40px_40px] border" style={{ borderColor: LINE, background: 'radial-gradient(80% 70% at 50% 40%, #fbe9df, #efd3c3 70%, #e5c0ad)' }}>
        <div className="relative h-[300px] sm:h-[380px] lg:h-[440px]">
          <BrowCanvas shade={shade} resetKey={rk} onProgress={setProg} />
          <div className="pointer-events-none absolute inset-x-0 bottom-5 px-6 text-center">
            <p className={`${SERIF} text-[22px] italic text-[#5a1424]/80`}>{done ? 'Форма видна — можно делать коррекцию' : 'Проведите по брови — расчешите волоски'}</p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 border-t px-6 py-4" style={{ borderColor: LINE, background: 'rgba(255,255,255,.45)' }}>
          <div className="flex min-w-0 items-center gap-3">
            <span className="h-2 w-28 overflow-hidden rounded-full bg-[#5a1424]/15"><motion.span className="block h-full rounded-full" style={{ background: WINE }} animate={{ width: prog + '%' }} /></span>
            <span className="whitespace-nowrap text-[15px] font-semibold tabular-nums">уложено {prog}%</span>
          </div>
          <button type="button" onClick={() => setRk(k => k + 1)} className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-[15px] font-semibold hover:bg-[#5a1424]/10"><RotateCcw size={16} />Растрепать</button>
        </div>
      </div>
      <div className="mt-4">
        <p className="text-[15px] font-semibold text-[#2a1a1c]/70">Примерьте оттенок окрашивания: <b className="text-[#2a1a1c]">{shade.t}</b></p>
        <div className="mt-2 flex gap-2" role="group" aria-label="Оттенок">
          {SHADES.map(s => <button key={s.k} type="button" aria-pressed={shade.k === s.k} aria-label={s.t} onClick={() => setShade(s)} className={`h-11 w-11 rounded-full border-2 transition-transform ${shade.k === s.k ? 'scale-110 border-[#5a1424]' : 'border-white'}`} style={{ background: `rgb(${s.c.join(',')})` }} />)}
        </div>
      </div>
    </div>
  )
}

/* ---------------- hero ---------------- */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-20 pt-10 md:px-10 md:pt-16">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-[14px] font-semibold uppercase tracking-[.2em] text-[#5a1424]">Салон бровей и ресниц · {b.addr}</p>
          <h1 className={`${SERIF} mt-5 text-[clamp(48px,5.6vw,92px)] font-semibold leading-[.9] tracking-[-0.02em] text-[#2b0a12]`}>
            <LineReveal delay={0.05}>Брови, ресницы</LineReveal>
            <LineReveal delay={0.13}><span className="italic text-[#5a1424]">и укладки</span></LineReveal>
            <LineReveal delay={0.21}>в центре Минска</LineReveal>
          </h1>
          <p className="mt-7 max-w-[520px] text-[19px] leading-relaxed text-[#2a1a1c]/75">Коррекция и окрашивание бровей, в том числе хной. Ламинирование ресниц, макияж, укладки и воск. У м. Фрунзенская и Немиги.</p>
          <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-6 inline-flex flex-wrap items-center gap-2 text-[17px] font-semibold hover:underline">
            <span className="flex gap-0.5" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={17} fill={WINE} stroke={WINE} />)}</span>
            {b.rating} · {b.marks} оценок, {b.reviews} отзывов на Яндекс Картах
          </a>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#book" className="inline-flex h-16 items-center justify-center gap-2 rounded-full px-9 text-[19px] font-semibold text-white hover:brightness-110" style={{ background: WINE }}>Записаться <ArrowRight size={20} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-16 items-center justify-center gap-3 rounded-full border px-8 text-[19px] font-semibold hover:bg-[#5a1424] hover:text-white" style={{ borderColor: 'rgba(90,20,36,.35)' }}><Phone size={20} />{b.phone}</a>
          </div>
        </div>
        <Mirror />
      </div>
    </section>
  )
}

/* ---------------- menu (services as a list card) ---------------- */
const MENU = [
  { g: 'Брови', items: [['Коррекция бровей', 'Форма под черты лица'], ['Окрашивание бровей', 'Краской — подберём оттенок'], ['Окрашивание хной', 'С прокрашиванием кожи — эффект плотнее']] },
  { g: 'Ресницы', items: [['Ламинирование ресниц', 'Изгиб и уход для своих ресниц']] },
  { g: 'Макияж и укладки', items: [['Макияж', 'Дневной или вечерний'], ['Укладка, локоны', 'Объём и форма'], ['Вечерняя и свадебная укладка', 'Под образ и событие'], ['Афрокосы', 'Плетение']] },
  { g: 'Воск', items: [['Депиляция воском', 'Зону уточните при записи']] },
]
function Menu() {
  return (
    <section id="services" className="px-5 py-24 md:px-10 md:py-32" style={{ background: DEEP, color: BG }}>
      <div className="mx-auto max-w-[1120px]">
        <div className="text-center">
          <p className="text-[14px] font-semibold uppercase tracking-[.24em] text-[#e8b9a9]">Услуги</p>
          <h2 className={`${SERIF} mt-3 text-[clamp(48px,6.4vw,96px)] font-semibold leading-[.95]`}>Карта <span className="italic text-[#e8b9a9]">процедур</span></h2>
          <p className="mx-auto mt-5 max-w-[560px] text-[17px] leading-relaxed text-[#f4ece2]/65">Как винная карта — только про брови и ресницы. Цены уточняйте при записи: мастер назовёт стоимость под вашу задачу.</p>
        </div>
        <div className="mt-16 grid gap-x-16 gap-y-14 md:grid-cols-2">
          {MENU.map((sec, si) => (
            <Reveal key={sec.g} delay={si * 0.05}>
              <h3 className={`${SERIF} border-b pb-3 text-[38px] font-semibold italic text-[#e8b9a9]`} style={{ borderColor: 'rgba(244,236,226,.18)' }}>{sec.g}</h3>
              <ul>
                {sec.items.map(([t, d]) => (
                  <li key={t} className="group border-b py-5" style={{ borderColor: 'rgba(244,236,226,.1)' }}>
                    <div className="flex items-baseline gap-3">
                      <span className="text-[19px] font-semibold">{t}</span>
                      <span aria-hidden="true" className="min-w-[20px] flex-1 translate-y-[-4px] border-b border-dotted border-[#f4ece2]/30" />
                      <button type="button" onClick={() => pick(t)} className="shrink-0 rounded-full border border-[#e8b9a9]/50 px-4 py-2 text-[15px] font-semibold text-[#e8b9a9] transition-colors hover:bg-[#e8b9a9] hover:text-[#2b0a12]">Записаться</button>
                    </div>
                    <p className="mt-1 text-[16px] text-[#f4ece2]/60">{d} · <span className="italic">цена — уточняйте</span></p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- masters + proof ---------------- */
function Proof() {
  return (
    <section id="reviews" className="px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-[14px] font-semibold uppercase tracking-[.2em] text-[#5a1424]">Отзывы</p>
            <h2 className={`${SERIF} mt-3 text-[clamp(48px,6vw,92px)] font-semibold leading-[.95] text-[#2b0a12]`}><span className="italic">{b.rating}</span> — и {b.reviews} отзывов</h2>
          </div>
          <p className="text-[18px] leading-relaxed text-[#2a1a1c]/70">По всем категориям на Яндекс Картах — 100% положительных: мастера, атмосфера, персонал. Ниже — кого называют по имени.</p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            ['Лиза', 'Брови', 'Коррекция и окрашивание хной — пишут про ухоженные, аккуратные брови.', 'Окрашивание хной'],
            ['Глория', 'Укладки', 'Объёмные укладки — за ней приходят на локоны и вечерние образы.', 'Укладка, локоны'],
          ].map(([n, k, d, s], i) => (
            <Reveal key={n} delay={i * 0.06} className="flex flex-col rounded-[32px] border p-8" style={{ borderColor: LINE, background: '#fbf6f0' }}>
              <p className="text-[14px] font-semibold uppercase tracking-[.2em] text-[#5a1424]">Мастер · {k}</p>
              <h3 className={`${SERIF} mt-4 text-[64px] font-semibold italic leading-none text-[#2b0a12]`}>{n}</h3>
              <p className="mt-4 flex-1 text-[17px] leading-relaxed text-[#2a1a1c]/75">{d}</p>
              <button type="button" onClick={() => pick(s, n)} className="mt-6 inline-flex h-12 w-fit items-center gap-2 rounded-full px-6 text-[16px] font-semibold text-white" style={{ background: WINE }}>Записаться к {n === 'Лиза' ? 'Лизе' : 'Глории'} <ArrowRight size={16} /></button>
            </Reveal>
          ))}
          <Reveal delay={0.12} className="flex flex-col justify-between rounded-[32px] p-8 text-white" style={{ background: WINE }}>
            <p className="text-[14px] font-semibold uppercase tracking-[.2em] text-white/70">Яндекс Карты</p>
            <div><p className={`${SERIF} text-[120px] font-semibold italic leading-[.85]`}>{b.rating}</p><p className="mt-3 text-[18px]">{b.marks} оценок · {b.reviews} отзывов</p></div>
            <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-6 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-white px-6 text-[16px] font-semibold text-[#5a1424]">Читать отзывы <ArrowUpRight size={17} /></a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- care memo (useful feature) ---------------- */
const MEMO = {
  'Брови и хна': { before: ['2–3 недели не выщипывайте брови сами — мастеру нужен материал для формы', 'Приходите без макияжа бровей', 'Скажите мастеру об аллергии или чувствительной коже'], after: ['Первые сутки не мочите и не трите брови', 'Несколько дней без скрабов и пилингов в зоне бровей', 'Баню и сауну лучше отложить на пару дней'] },
  'Ламинирование ресниц': { before: ['Приходите без туши, линзы лучше снять', 'Накануне не красьте ресницы', 'Если глаза раздражены — перенесите визит'], after: ['24 часа не мочите ресницы и не трите глаза', 'Первую ночь не спите лицом в подушку', 'Тушь в первые сутки не нужна'] },
  'Укладка': { before: ['Уточните у мастера, мыть ли голову накануне или в день укладки', 'Возьмите фото-пример образа', 'Для вечерней или свадебной — запишитесь заранее'], after: ['Не трогайте укладку руками', 'Берегите от дождя и влаги — возьмите зонт', 'Спать лучше на шёлковой наволочке'] },
  'Воск': { before: ['Волоски должны немного отрасти — длину подскажет мастер', 'Накануне не загорайте', 'В день процедуры — без скраба и крема в зоне'], after: ['Сутки без бани, солярия и горячей ванны', 'Через пару дней — мягкий скраб против врастания', 'Носите свободную одежду в день процедуры'] },
}
function Memo() {
  const keys = Object.keys(MEMO)
  const [k, setK] = useState(keys[0]), [copied, setCopied] = useState(false)
  const m = MEMO[k]
  const text = `Памятка Brows & Wine — ${k}\n\nДо визита:\n${m.before.map(x => '— ' + x).join('\n')}\n\nПосле:\n${m.after.map(x => '— ' + x).join('\n')}\n\n${b.addr}, ${b.phone}`
  const share = async () => {
    try { if (navigator.share) { await navigator.share({ title: 'Памятка: ' + k, text }); return } await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch (e) {}
  }
  return (
    <section id="memo" className="px-5 py-24 md:px-10 md:py-32" style={{ background: '#efe2d4' }}>
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p className="text-[14px] font-semibold uppercase tracking-[.2em] text-[#5a1424]">Памятка</p>
            <h2 className={`${SERIF} mt-3 text-[clamp(48px,6vw,92px)] font-semibold leading-[.95] text-[#2b0a12]`}>Что сделать <span className="italic text-[#5a1424]">до и после</span></h2>
          </div>
          <p className="text-[18px] leading-relaxed text-[#2a1a1c]/70">Чтобы результат держался дольше. Выберите процедуру и сохраните памятку себе. Это общие советы — детали мастер подскажет на месте.</p>
        </div>
        <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Процедура">
          {keys.map(x => <button key={x} type="button" role="tab" aria-selected={k === x} onClick={() => setK(x)} className={`h-12 rounded-full border px-6 text-[16px] font-semibold transition-colors ${k === x ? 'border-[#5a1424] bg-[#5a1424] text-white' : 'border-[#5a1424]/25 hover:border-[#5a1424]'}`}>{x}</button>)}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={k} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="mt-6 grid gap-4 md:grid-cols-2" role="tabpanel">
            {[['До визита', m.before], ['После', m.after]].map(([h, list], i) => (
              <div key={h} className="rounded-[32px] p-8" style={{ background: i ? WINE : '#fbf6f0', color: i ? '#fff' : INK }}>
                <h3 className={`${SERIF} text-[40px] font-semibold italic`}>{h}</h3>
                <ul className="mt-4 space-y-4">{list.map(x => <li key={x} className="flex gap-3 text-[17px] leading-relaxed"><Check size={20} className="mt-1 shrink-0" style={{ color: i ? ROSE : WINE }} />{x}</li>)}</ul>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={share} className="inline-flex h-14 items-center gap-2 rounded-full border px-7 text-[17px] font-semibold hover:bg-white" style={{ borderColor: 'rgba(90,20,36,.35)' }}>{copied ? <Check size={18} /> : <Copy size={18} />}{copied ? 'Скопировано' : 'Сохранить памятку'}</button>
          <button type="button" onClick={() => pick(k === 'Брови и хна' ? 'Окрашивание хной' : k === 'Ламинирование ресниц' ? k : k === 'Укладка' ? 'Укладка, локоны' : 'Депиляция воском')} className="inline-flex h-14 items-center gap-2 rounded-full px-7 text-[17px] font-semibold text-white" style={{ background: WINE }}>Записаться на эту процедуру <ArrowRight size={18} /></button>
        </div>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const HOW = [['Запись', 'На сайте, в Telegram-боте, в Instagram или по телефону.'], ['Консультация', 'Мастер посмотрит на брови или волосы и предложит форму и оттенок.'], ['Процедура', 'Без спешки. В отзывах отмечают дружелюбный персонал.'], ['Памятка', 'Расскажем, как сохранить результат дольше.']]
function How() {
  return (
    <section id="how" className="px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[14px] font-semibold uppercase tracking-[.2em] text-[#5a1424]">Как это работает</p>
        <h2 className={`${SERIF} mt-3 text-[clamp(48px,6vw,92px)] font-semibold leading-[.95] text-[#2b0a12]`}>Четыре <span className="italic">спокойных</span> шага</h2>
        <ol className="mt-14 grid gap-8 md:grid-cols-4">
          {HOW.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.06} className="border-t pt-6" style={{ borderColor: WINE }}>
              <p className={`${SERIF} text-[56px] font-semibold italic leading-none text-[#5a1424]`}>{['I', 'II', 'III', 'IV'][i]}</p>
              <h3 className="mt-4 text-[21px] font-semibold">{t}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-[#2a1a1c]/70">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- bot ---------------- */
function Bot() {
  return (
    <section id="bot" className="px-5 pb-24 md:px-10 md:pb-32">
      <Reveal className="mx-auto grid max-w-[1320px] items-center gap-10 overflow-hidden rounded-[40px] p-8 md:grid-cols-[1.2fr_0.8fr] md:p-14" style={{ background: `linear-gradient(135deg, ${WINE}, ${DEEP})`, color: '#fff' }}>
        <div>
          <p className="flex items-center gap-2 text-[14px] font-semibold uppercase tracking-[.2em] text-[#e8b9a9]"><Send size={15} />Запись через Telegram-бот</p>
          <h2 className={`${SERIF} mt-4 text-[clamp(40px,5vw,72px)] font-semibold leading-[.95]`}>Три касания <span className="italic text-[#e8b9a9]">— и вы записаны</span></h2>
          <p className="mt-5 max-w-[540px] text-[18px] leading-relaxed text-white/80">Процедура, мастер, время — в боте за 3 касания. За 2 часа до визита придёт напоминание, а салон сразу получит запись в Telegram.</p>
          <a href={`/portfolio/bot/?b=${b.slug}`} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-[#e8b9a9] px-7 text-[17px] font-semibold text-[#2b0a12]"><TG width="20" height="20" />Посмотреть бота</a>
        </div>
        <div className="mx-auto w-full max-w-[320px] rounded-[32px] bg-white/10 p-4 backdrop-blur">
          <p className="rounded-2xl rounded-bl-md bg-white/15 px-4 py-3 text-[15px]">Здравствуйте! Что запишем?</p>
          <p className="ml-auto mt-2 w-fit rounded-2xl rounded-br-md bg-[#e8b9a9] px-4 py-3 text-[15px] font-semibold text-[#2b0a12]">Брови хной · Лиза</p>
          <p className="mt-2 rounded-2xl rounded-bl-md bg-white/15 px-4 py-3 text-[15px]">Записала на пятницу, 17:00</p>
          <p className="mt-2 flex items-center gap-2 rounded-2xl rounded-bl-md bg-white/15 px-4 py-3 text-[15px]"><Bell size={16} className="text-[#e8b9a9]" />Напомню за 2 часа</p>
        </div>
      </Reveal>
    </section>
  )
}

/* ---------------- booking ---------------- */
const B_SVC = ['Коррекция бровей', 'Окрашивание бровей', 'Окрашивание хной', 'Ламинирование ресниц', 'Макияж', 'Укладка, локоны', 'Вечерняя и свадебная укладка', 'Афрокосы', 'Депиляция воском']
const MASTERS = ['Любой мастер', 'Лиза', 'Глория']
const DAYS = ['Сегодня', 'Завтра', 'На неделе', 'Другая дата']
const TIMES = ['Утро', 'День', 'Вечер, до 21:00']
function Chip({ on, onClick, children }) {
  return <button type="button" aria-pressed={!!on} onClick={onClick} className={`min-h-[52px] rounded-full border px-5 py-2 text-[16px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a1424] ${on ? 'border-[#5a1424] bg-[#5a1424] text-white' : 'border-[#5a1424]/20 bg-white/60 hover:border-[#5a1424]/60'}`}>{children}</button>
}
const inputCls = 'mt-2 h-16 w-full rounded-2xl border bg-white px-5 text-[18px] outline-none focus:border-[#5a1424]'
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0), [master, setMaster] = useState(MASTERS[0]), [day, setDay] = useState(''), [time, setTime] = useState(''), [err, setErr] = useState('')
  const head = useRef(null)
  useEffect(() => { if (step) head.current?.focus() }, [step])
  useEffect(() => { const h = e => { if (e.detail.svc) bk.upd('svc', e.detail.svc); if (e.detail.master) setMaster(e.detail.master); setStep(0); setErr('') }; window.addEventListener('bw-pick', h); return () => window.removeEventListener('bw-pick', h) }, [])
  const next = e => {
    e.preventDefault()
    if (step === 0 && !bk.s.svc) return setErr('Выберите процедуру')
    if (step === 1 && (!day || !time)) return setErr('Выберите день и время')
    setErr('')
    if (step < 2) setStep(step + 1); else bk.submit()
  }
  const titles = ['Процедура и мастер', 'Когда удобно', 'Как с вами связаться']
  return (
    <section id="book" className="px-5 py-24 md:px-10 md:py-32" style={{ background: '#efe2d4' }}>
      <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <p className="text-[14px] font-semibold uppercase tracking-[.2em] text-[#5a1424]">Запись</p>
          <h2 className={`${SERIF} mt-3 text-[clamp(48px,6vw,88px)] font-semibold leading-[.95] text-[#2b0a12]`}>Запишитесь <span className="italic text-[#5a1424]">к нам</span></h2>
          <p className="mt-6 max-w-[420px] text-[18px] leading-relaxed text-[#2a1a1c]/70">Три шага — администратор свяжется и подтвердит время. Или напишите напрямую:</p>
          <div className="mt-8 grid gap-3">
            <a href={'tel:' + tel(b.phone)} className="flex items-center gap-4 rounded-[24px] bg-[#fbf6f0] p-5"><span className="grid h-12 w-12 place-items-center rounded-full text-white" style={{ background: WINE }}><Phone size={20} /></span><span><span className="block text-[14px] text-[#2a1a1c]/60">Позвонить</span><span className="block text-[21px] font-semibold">{b.phone}</span></span></a>
            <a href={b.tg} target="_blank" rel="noopener" className="flex items-center gap-4 rounded-[24px] bg-[#fbf6f0] p-5"><span className="grid h-12 w-12 place-items-center rounded-full text-white" style={{ background: WINE }}><TG /></span><span><span className="block text-[14px] text-[#2a1a1c]/60">Написать в Telegram</span><span className="block text-[21px] font-semibold">@Brows_and_wine</span></span></a>
          </div>
        </div>
        <div className="rounded-[36px] border p-6 md:p-10" style={{ borderColor: LINE, background: '#fbf6f0' }}>
          {bk.s.sent ? (
            <div className="py-10 text-center" role="status">
              <CheckDraw className="mx-auto text-[#5a1424]" size={84} />
              <p className={`${SERIF} mt-6 text-[48px] font-semibold italic leading-none`}>Заявка принята</p>
              <p className="mx-auto mt-4 max-w-[440px] text-[18px] leading-relaxed text-[#2a1a1c]/75">{bk.s.svc} · {master} · {day}, {time.toLowerCase()}. Мы свяжемся и подтвердим время. В готовом сайте заявка сразу придёт вам в Telegram.</p>
              <button type="button" onClick={() => { bk.reset(); setStep(0); setDay(''); setTime(''); setMaster(MASTERS[0]) }} className="mt-8 h-12 text-[17px] font-semibold underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex gap-2" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} className="h-1 flex-1 rounded-full" style={{ background: i <= step ? WINE : 'rgba(90,20,36,.14)' }} />)}</div>
              <p className="mt-4 text-[15px] font-semibold text-[#2a1a1c]/55">Шаг {step + 1} из 3</p>
              <h3 ref={head} tabIndex={-1} className={`${SERIF} mb-6 mt-1 text-[38px] font-semibold italic outline-none`}>{titles[step]}</h3>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.2 }}>
                  {step === 0 && (<>
                    <div className="flex flex-wrap gap-2">{B_SVC.map(s => <Chip key={s} on={bk.s.svc === s} onClick={() => { bk.upd('svc', s); setErr('') }}>{s}</Chip>)}</div>
                    <p className="mt-6 text-[16px] font-semibold">Мастер</p>
                    <div className="mt-2 flex flex-wrap gap-2">{MASTERS.map(m => <Chip key={m} on={master === m} onClick={() => setMaster(m)}>{m}</Chip>)}</div>
                  </>)}
                  {step === 1 && (<>
                    <p className="text-[16px] font-semibold">День</p>
                    <div className="mt-2 flex flex-wrap gap-2">{DAYS.map(s => <Chip key={s} on={day === s} onClick={() => { setDay(s); setErr('') }}>{s}</Chip>)}</div>
                    <p className="mt-6 text-[16px] font-semibold">Время</p>
                    <div className="mt-2 flex flex-wrap gap-2">{TIMES.map(s => <Chip key={s} on={time === s} onClick={() => { setTime(s); setErr('') }}>{s}</Chip>)}</div>
                  </>)}
                  {step === 2 && (<div className="space-y-5">
                    <div><label htmlFor="bw-name" className="text-[16px] font-semibold">Имя</label>
                      <input id="bw-name" value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className={inputCls + ' border-[#5a1424]/20'} /></div>
                    <div><label htmlFor="bw-phone" className="text-[16px] font-semibold">Телефон</label>
                      <input id="bw-phone" value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby={bk.s.err ? 'bw-perr' : undefined} className={inputCls + (bk.s.err ? ' border-[#c0392b]' : ' border-[#5a1424]/20')} /></div>
                    {bk.s.err && <p id="bw-perr" className="text-[16px] font-semibold text-[#b03a2e]">Проверьте номер: 12 цифр, начиная с +375.</p>}
                    <p className="rounded-2xl bg-[#5a1424]/[.06] p-4 text-[16px]">{bk.s.svc} · {master} · {day}, {time}</p>
                  </div>)}
                </motion.div>
              </AnimatePresence>
              {err && <p className="mt-4 text-[16px] font-semibold text-[#b03a2e]" role="alert">{err}</p>}
              <div className="mt-8 flex items-center justify-between gap-4">
                {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="h-14 px-2 text-[17px] font-semibold text-[#2a1a1c]/60 hover:text-[#2a1a1c]">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-16 items-center gap-2 rounded-full px-9 text-[18px] font-semibold text-white hover:brightness-110 disabled:opacity-60" style={{ background: WINE }}>{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Записаться'} <ArrowRight size={19} /></button>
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
  ['Чем хна отличается от краски?', 'Хна окрашивает и волоски, и кожу — эффект получается плотнее, как лёгкий макияж бровей. Что подойдёт вам, подскажет мастер на консультации.'],
  ['Сколько длится процедура?', 'Зависит от услуги. Точное время скажем при записи.'],
  ['Можно записаться к конкретному мастеру?', 'Да. Выберите мастера в форме, в Telegram-боте или напишите нам.'],
  ['Делаете свадебные укладки?', 'Да, вечерние и свадебные укладки есть в услугах. Лучше записаться заранее и прислать фото образа.'],
  ['Как вас найти?', 'Ул. Димитрова, 5 — 540 м от м. Фрунзенская, рядом Немига.'],
  ['Как оплатить?', 'Способы оплаты уточняйте по телефону или в Telegram.'],
]
function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="px-5 py-24 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div><p className="text-[14px] font-semibold uppercase tracking-[.2em] text-[#5a1424]">Вопросы</p><h2 className={`${SERIF} mt-3 text-[clamp(48px,5vw,80px)] font-semibold leading-[.95] text-[#2b0a12]`}>Частые <span className="italic">вопросы</span></h2></div>
        <div className="border-t" style={{ borderColor: LINE }}>
          {FAQ.map(([q, a], i) => (
            <div key={q} className="border-b" style={{ borderColor: LINE }}>
              <h3><button type="button" aria-expanded={open === i} aria-controls={'bf-' + i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-[72px] w-full items-center justify-between gap-4 py-4 text-left text-[19px] font-semibold">
                {q}<span className="grid h-10 w-10 shrink-0 place-items-center rounded-full" style={{ background: open === i ? WINE : 'rgba(90,20,36,.08)', color: open === i ? '#fff' : WINE }}>{open === i ? <Minus size={18} /> : <Plus size={18} />}</span>
              </button></h3>
              <AnimatePresence initial={false}>
                {open === i && <motion.div id={'bf-' + i} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><p className="pb-6 text-[17px] leading-relaxed text-[#2a1a1c]/70">{a}</p></motion.div>}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- contact ---------------- */
function Contact() {
  return (
    <section id="contact" className="px-5 py-24 md:px-10 md:py-28" style={{ background: DEEP, color: BG }}>
      <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-[14px] font-semibold uppercase tracking-[.2em] text-[#e8b9a9]">Контакты</p>
          <h2 className={`${SERIF} mt-3 text-[clamp(48px,5vw,80px)] font-semibold leading-[.95]`}>Димитрова, 5 <span className="block italic text-[#e8b9a9]">у Немиги</span></h2>
          <ul className="mt-8 space-y-5 text-[18px]">
            <li className="flex items-start gap-3"><MapPin className="mt-1 shrink-0 text-[#e8b9a9]" size={22} /><span>{b.addr}, {b.city}<br /><span className="text-[#f4ece2]/60">{b.metro}</span></span></li>
            <li className="flex items-start gap-3"><Clock className="mt-1 shrink-0 text-[#e8b9a9]" size={22} />До 21:00 — точный график уточняйте по телефону</li>
            <li><a href={'tel:' + tel(b.phone)} className="flex items-center gap-3 text-[26px] font-semibold"><Phone size={22} className="text-[#e8b9a9]" />{b.phone}</a></li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={b.tg} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 rounded-full border border-[#f4ece2]/25 px-5 text-[16px] font-semibold hover:bg-[#f4ece2] hover:text-[#2b0a12]"><TG />Telegram</a>
            <a href={b.ig} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 rounded-full border border-[#f4ece2]/25 px-5 text-[16px] font-semibold hover:bg-[#f4ece2] hover:text-[#2b0a12]"><IG />{b.igName}</a>
            <a href={`https://yandex.by/maps/org/${b.oid}/`} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#e8b9a9] px-5 text-[16px] font-semibold text-[#2b0a12]">Маршрут <ArrowUpRight size={17} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[32px] md:h-[480px]"><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

/* ---------------- header ---------------- */
const NAV = [['#services', 'Услуги'], ['#reviews', 'Мастера'], ['#memo', 'Памятка'], ['#how', 'Как это работает'], ['#contact', 'Контакты']]
function useActive() {
  const [a, setA] = useState('')
  useEffect(() => {
    const els = ['#services', '#reviews', '#memo', '#how', '#bot', '#book', '#faq', '#contact'].map(h => document.querySelector(h)).filter(Boolean)
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setA('#' + e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [])
  return a === '#bot' || a === '#book' ? '#how' : a === '#faq' ? '#contact' : a
}
function Header() {
  const active = useActive()
  return (
    <header className="sticky top-0 z-50 border-b bg-[#f4ece2]/90 backdrop-blur" style={{ borderColor: LINE }}>
      <div className="mx-auto flex h-[64px] max-w-[1320px] items-center justify-between gap-4 px-4 md:h-[72px] md:px-10">
        <a href="#top" className="min-w-0 leading-none" aria-label="Brows & Wine — наверх">
          <span className={`${SERIF} block text-[28px] font-semibold text-[#2b0a12]`}>Brows <span className="italic text-[#5a1424]">&amp;</span> Wine</span>
          <span className="block truncate text-[11px] font-semibold uppercase tracking-[.18em] text-[#2a1a1c]/55">брови · ресницы · Немига</span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([h, t]) => <a key={h} href={h} aria-current={active === h ? 'true' : undefined} className={`relative px-3.5 py-2 text-[16px] font-medium transition-colors ${active === h ? 'text-[#5a1424]' : 'text-[#2a1a1c]/65 hover:text-[#2a1a1c]'}`}>{t}{active === h && <motion.span layoutId="bw-nav" className="absolute inset-x-3.5 -bottom-[2px] h-[2px] rounded-full" style={{ background: WINE }} />}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <a href={'tel:' + tel(b.phone)} className="hidden text-[17px] font-semibold xl:inline">{b.phone}</a>
          <a href={'tel:' + tel(b.phone)} className="grid h-11 w-11 place-items-center rounded-full text-white sm:hidden" style={{ background: WINE }} aria-label="Позвонить"><Phone size={18} /></a>
          <a href="#book" className="hidden h-11 items-center rounded-full px-6 text-[16px] font-semibold text-white sm:inline-flex" style={{ background: WINE }}>Записаться</a>
        </div>
      </div>
    </header>
  )
}

function App() {
  useSmooth()
  return (
    <MotionConfig reducedMotion="user">
      <div className={`${BODY} text-[18px]`} style={{ background: BG, color: INK, '--sel': WINE, '--selc': '#fff' }}>
        <Ribbon name={b.name} bg={WINE} fg="#fff" />
        <Header />
        <main>
          <Hero />
          <Menu />
          <Proof />
          <Memo />
          <How />
          <Bot />
          <Book />
          <Faq />
          <Contact />
        </main>
        <footer className="px-5 py-10 text-[16px] md:px-10" style={{ background: DEEP, color: 'rgba(244,236,226,.6)', borderTop: '1px solid rgba(244,236,226,.1)' }}>
          <div className="mx-auto flex max-w-[1320px] flex-wrap justify-between gap-4"><span>© 2026 {b.name} · Концепт сайта — Артём</span><span>{b.city}, {b.addr}</span></div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#f4ece2]/95 backdrop-blur border-t border-[#5a1424]/15" callCls="rounded-full border border-[#5a1424]/30 text-[#5a1424] text-[18px]" bookCls="rounded-full bg-[#5a1424] text-white text-[18px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
