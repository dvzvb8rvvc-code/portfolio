import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useScroll, useTransform, useMotionValueEvent, useInView, AnimatePresence, MotionConfig } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, MapPin, Clock, Star, Plus, Minus, Check, Send, Bell, MessageCircle, Coffee, Scissors } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, useIsMobile, IG, TG } from '../lib/kit'

const Scene = lazy(() => import('./zloy3d'))

const b = {
  name: 'Zloy', addr: 'ул. Ежи Гедройца, 14', district: 'Малиновка', metro: 'м. Малиновка, 490 м', city: 'Минск',
  phone: '+375 29 153-70-10', tg: 'https://t.me/zloy_barbershop', ig: 'https://instagram.com/barbershop_zloy', vk: 'https://vk.ru/zloy_barbershop',
  rating: '5,0', ratings: 433, reviews: 161, oid: '233284579233', slug: 'zloy',
}
const PAPER = '#ebe6dc', INK = '#0f0f0f', RED = '#e5301b', LINE = 'rgba(15,15,15,.14)', MUTED = 'rgba(15,15,15,.66)'
const DISP = "font-['Dela_Gothic_One',sans-serif]"
const go = id => { const el = document.querySelector(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { offset: -72 }) : el.scrollIntoView({ behavior: 'smooth' }) }
const pick = svc => { window.dispatchEvent(new CustomEvent('zl-pick', { detail: svc })); go('#book') }
const Eyebrow = ({ children, light }) => <p className="flex items-center gap-2 text-[14px] font-bold uppercase tracking-[.18em]" style={{ color: light ? '#fff' : INK }}><span className="h-2.5 w-2.5" style={{ background: RED }} />{children}</p>
const H2 = ({ children, className = '' }) => <h2 className={`${DISP} text-[clamp(34px,5vw,72px)] uppercase leading-[0.95] ${className}`}>{children}</h2>

/* ---------------- hero ---------------- */
function LiteClipper() {
  return (
    <svg viewBox="0 0 200 320" className="absolute inset-0 m-auto h-[80%] w-auto" aria-hidden="true">
      <g transform="rotate(-18 100 160)"><rect x="60" y="60" width="80" height="220" rx="26" fill="#141414" /><rect x="72" y="150" width="56" height="100" rx="4" fill={RED} /><rect x="54" y="44" width="92" height="24" fill="#d0d4da" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={57 + i * 7.5} y="30" width="3.5" height="16" fill="#e8ebef" />)}</g>
    </svg>
  )
}
function Hero({ lite }) {
  const ref = useRef(null)
  const mob = useIsMobile()
  const near = useInView(ref, { margin: '150px 0px' })
  const buzz = useRef(false)
  return (
    <section ref={ref} id="top" className="relative overflow-hidden px-5 pb-14 pt-8 md:px-10 md:pb-20 md:pt-12" style={{ background: PAPER }}>
      <div className="relative mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative z-10">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-semibold" style={{ color: MUTED }}><span className="font-bold" style={{ color: RED }}>Барбершоп</span><span>·</span><span>{b.addr}</span><span>·</span><span>{b.metro}</span></p>
          <h1 className={`${DISP} mt-5 text-[clamp(36px,6.8vw,104px)] uppercase leading-[0.92]`}>
            <motion.span className="block" initial={{ clipPath: 'inset(0 100% 0 0)' }} animate={{ clipPath: 'inset(0 0% 0 0)' }} transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}>Барбершоп</motion.span>
            <motion.span className="block" initial={{ clipPath: 'inset(0 100% 0 0)' }} animate={{ clipPath: 'inset(0 0% 0 0)' }} transition={{ duration: 0.8, delay: 0.12, ease: [0.7, 0, 0.2, 1] }}>на <span style={{ color: RED }}>Малиновке</span></motion.span>
          </h1>
          <p className="mt-6 max-w-[520px] text-[19px] leading-relaxed" style={{ color: MUTED }}>Мужские стрижки, уход за бородой, воск и уход за лицом «Антистресс». Злые мы только к лишней длине — а кофе тут хвалят все.</p>
          <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-6 inline-flex flex-wrap items-center gap-2 text-[17px] font-bold hover:underline"><span className="flex" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={18} fill={RED} stroke={RED} />)}</span>{b.rating} · {b.ratings} оценки · {b.reviews} отзыв на Яндекс Картах</a>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#book" className="inline-flex h-16 items-center justify-center gap-2 px-8 text-[18px] font-bold text-white transition hover:bg-black" style={{ background: RED }}>Записаться <ArrowRight size={19} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-16 items-center justify-center gap-3 border-2 px-7 text-[18px] font-bold transition hover:bg-black hover:text-white" style={{ borderColor: INK }}><Phone size={19} />{b.phone}</a>
          </div>
          <p className="mt-4 text-[15px]" style={{ color: MUTED }}>Работаем до 21:00 · вечером, около 18:00, лучше записаться заранее</p>
        </div>
        <div className="relative h-[380px] md:h-[600px]" onPointerEnter={() => { buzz.current = true }} onPointerLeave={() => { buzz.current = false }} onPointerDown={() => { buzz.current = true; clearTimeout(buzz.t); buzz.t = setTimeout(() => { buzz.current = false }, 1200) }}>
          <div aria-hidden="true" className={`${DISP} pointer-events-none absolute inset-0 grid select-none place-items-center text-[clamp(90px,11vw,170px)] leading-none text-transparent`} style={{ WebkitTextStroke: `2px ${INK}`, opacity: 0.14 }}>ZLOY</div>
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 aspect-square h-[64%] max-w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: RED }} />
          {lite ? <LiteClipper /> : near && <Suspense fallback={<LiteClipper />}><Scene buzz={buzz} active={near} scale={mob ? 0.8 : 1} /></Suspense>}
          <p className="absolute bottom-2 right-2 bg-black px-3 py-1.5 text-[13px] font-bold uppercase tracking-[.14em] text-white"><span className="hidden md:inline">Наведите</span><span className="md:hidden">Коснитесь</span> — зажужжит</p>
        </div>
      </div>
    </section>
  )
}

/* ---------------- kinetic trim with falling clippings ---------------- */
function Trim() {
  const ref = useRef(null), stage = useRef(null), block = useRef(null), cv = useRef(null)
  const parts = useRef([]), raf = useRef(0), last = useRef(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const cut = useTransform(scrollYProgress, [0.08, 0.62], [0, 54], { clamp: true })
  const clip = useTransform(cut, v => `inset(${v}% -10% -25% -10%)`)
  const lineTop = useTransform(cut, v => `${v}%`)
  const msgO = useTransform(scrollYProgress, [0.6, 0.75], [0, 1])
  const msgY = useTransform(scrollYProgress, [0.6, 0.75], [24, 0])
  const loop = () => {
    const c = cv.current; if (!c) return
    const ctx = c.getContext('2d'), w = c.width, h = c.height, dpr = c._dpr || 1
    ctx.clearRect(0, 0, w, h)
    ctx.lineCap = 'round'
    parts.current = parts.current.filter(p => p.y < h + 20)
    for (const p of parts.current) {
      p.vy += 0.18 * dpr; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.s
      ctx.strokeStyle = p.c; ctx.lineWidth = p.wd
      ctx.beginPath(); ctx.moveTo(p.x - Math.cos(p.a) * p.l, p.y - Math.sin(p.a) * p.l); ctx.lineTo(p.x + Math.cos(p.a) * p.l, p.y + Math.sin(p.a) * p.l); ctx.stroke()
    }
    raf.current = parts.current.length ? requestAnimationFrame(loop) : 0
  }
  useEffect(() => {
    const c = cv.current, s = stage.current; if (!c || !s) return
    const fit = () => { const dpr = Math.min(1.6, devicePixelRatio || 1); c._dpr = dpr; c.width = s.clientWidth * dpr; c.height = s.clientHeight * dpr }
    fit(); window.addEventListener('resize', fit)
    return () => { window.removeEventListener('resize', fit); cancelAnimationFrame(raf.current) }
  }, [])
  useMotionValueEvent(cut, 'change', v => {
    const d = v - last.current; last.current = v
    if (d <= 0 || !cv.current || !block.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = cv.current, dpr = c._dpr || 1
    const sr = stage.current.getBoundingClientRect(), br = block.current.getBoundingClientRect()
    const y = (br.top - sr.top + br.height * v / 100) * dpr
    const n = Math.min(60, Math.ceil(d * 14))
    for (let i = 0; i < n; i++) parts.current.push({ x: (br.left - sr.left + Math.random() * br.width) * dpr, y, vx: (Math.random() - 0.5) * 2.4 * dpr, vy: (Math.random() * -1.5) * dpr, a: Math.random() * 6.28, s: (Math.random() - 0.5) * 0.25, l: (3 + Math.random() * 7) * dpr, wd: (1.2 + Math.random() * 1.6) * dpr, c: Math.random() < 0.12 ? RED : INK })
    if (parts.current.length > 900) parts.current.splice(0, parts.current.length - 900)
    if (!raf.current) raf.current = requestAnimationFrame(loop)
  })
  return (
    <section ref={ref} aria-label="Стрижём столько, сколько попросили" className="relative h-[230vh]" style={{ background: PAPER }}>
      <div ref={stage} className="sticky top-[64px] flex h-[calc(100svh-64px)] flex-col items-center justify-center overflow-hidden px-4 md:top-[72px] md:h-[calc(100svh-72px)]">
        <canvas ref={cv} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
        <p className="relative mb-6 text-[15px] font-bold uppercase tracking-[.2em]" style={{ color: MUTED }}>Листайте — подстрижём</p>
        <div ref={block} className={`${DISP} relative text-center text-[clamp(64px,15.5vw,250px)] uppercase leading-[0.86]`}>
          <div aria-hidden="true" className="text-transparent" style={{ WebkitTextStroke: `1.5px rgba(15,15,15,.25)` }}><div>Лишняя</div><div>длина</div></div>
          <motion.div className="absolute inset-0" style={{ clipPath: clip }}><div>Лишняя</div><div style={{ color: RED }}>длина</div></motion.div>
          <motion.div aria-hidden="true" className="absolute -inset-x-6 h-[4px]" style={{ top: lineTop, background: RED, boxShadow: '0 0 0 1px #ebe6dc' }}>
            <span className="absolute -top-[18px] right-0 grid h-10 w-10 place-items-center rounded-full bg-black text-white"><Scissors size={18} /></span>
          </motion.div>
        </div>
        <motion.div style={{ opacity: msgO, y: msgY }} className="relative mt-10 max-w-[640px] text-center">
          <p className={`${DISP} text-[clamp(24px,3vw,40px)] uppercase leading-tight`}>Ровно столько, сколько вы попросили</p>
          <p className="mt-3 text-[17px] leading-relaxed" style={{ color: MUTED }}>Пожелания к длине можно оставить прямо в записи — барбер увидит их ещё до вашего прихода.</p>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
const SVC = [
  { t: 'Мужская стрижка', p: '45 BYN', d: 'Машинка, ножницы, укладка. Форму обсудим до начала.' },
  { t: 'Стрижка + воск', p: '55 BYN', d: 'Стрижка плюс воск — что именно входит, подскажет барбер.' },
  { t: 'Уход за бородой', p: 'уточняйте', d: 'Форма, контуры, уход. В отзывах хвалят мастера Жанну.' },
  { t: 'Уход за лицом «Антистресс»', p: '25 BYN', d: 'Расслабляющий уход — хорошо после стрижки.' },
]
function Services() {
  return (
    <section id="services" className="px-5 py-24 md:px-10 md:py-32" style={{ background: INK, color: '#fff' }}>
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow light>Услуги</Eyebrow>
        <div className="mt-4 grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <H2>Что делаем <span style={{ color: RED }}>без лишнего</span></H2>
          <p className="text-[17px] leading-relaxed text-white/65">Цены — из карточки на Яндекс Картах. Актуальную стоимость уточняйте при записи.</p>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden border border-white/15 bg-white/15 md:grid-cols-2">
          {SVC.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.05} className="group flex flex-col justify-between gap-8 bg-[#0f0f0f] p-7 transition-colors hover:bg-[#1a1a1a] md:p-9">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className={`${DISP} text-[26px] uppercase leading-tight md:text-[30px]`}>{s.t}</h3>
                  <span className="shrink-0 text-[20px] font-bold" style={{ color: s.p.includes('BYN') ? '#fff' : 'rgba(255,255,255,.55)' }}>{s.p}</span>
                </div>
                <p className="mt-3 max-w-[420px] text-[17px] leading-relaxed text-white/65">{s.d}</p>
              </div>
              <button type="button" onClick={() => pick(s.t)} className="inline-flex h-12 w-fit items-center gap-2 border-2 border-white px-6 text-[16px] font-bold transition group-hover:border-[#e5301b] group-hover:bg-[#e5301b]">Записаться <ArrowRight size={16} /></button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- zlometr ---------------- */
const LV = [
  { t: 'Спокоен', d: 'Всё по форме. Освежим, чтобы так и оставалось.', svc: 'Мужская стрижка' },
  { t: 'Слегка зарос', d: 'Форма поплыла — классическая стрижка вернёт её.', svc: 'Мужская стрижка' },
  { t: 'Борода бунтует', d: 'Уход за бородой: форма и контуры. В отзывах хвалят Жанну.', svc: 'Уход за бородой' },
  { t: 'Злой', d: 'Стрижка плюс воск — чтобы ничего лишнего.', svc: 'Стрижка + воск' },
  { t: 'Очень злой', d: 'Стрижка и уход «Антистресс». И кофе — его хвалят в отзывах.', svc: 'Мужская стрижка + «Антистресс»' },
]
function Face({ lv }) {
  const k = lv / 4
  const brow = 4 + k * 22, mouth = 18 - k * 34
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <motion.circle cx="100" cy="100" r="86" animate={{ fill: k > 0.6 ? RED : '#f6f2ea' }} stroke={INK} strokeWidth="6" />
      <motion.line x1="52" x2="88" animate={{ y1: 66 - brow * 0.2, y2: 66 + brow * 0.6 }} stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <motion.line x1="148" x2="112" animate={{ y1: 66 - brow * 0.2, y2: 66 + brow * 0.6 }} stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <circle cx="72" cy="92" r="8" fill={INK} /><circle cx="128" cy="92" r="8" fill={INK} />
      <motion.path animate={{ d: `M62 140 Q100 ${140 + mouth} 138 140` }} fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
    </svg>
  )
}
function Knob({ lv, set }) {
  const ref = useRef(null)
  const ang = -120 + lv * 60
  const fromPointer = e => {
    const r = ref.current.getBoundingClientRect()
    let a = Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180 / Math.PI
    a = Math.max(-130, Math.min(130, a))
    set(Math.max(0, Math.min(4, Math.round((a + 120) / 60))))
  }
  return (
    <div ref={ref} role="slider" tabIndex={0} aria-label="Уровень злости" aria-valuemin={0} aria-valuemax={4} aria-valuenow={lv} aria-valuetext={LV[lv].t}
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e) }} onPointerMove={e => { if (e.buttons) fromPointer(e) }}
      onKeyDown={e => { if (['ArrowRight', 'ArrowUp'].includes(e.key)) { e.preventDefault(); set(Math.min(4, lv + 1)) } if (['ArrowLeft', 'ArrowDown'].includes(e.key)) { e.preventDefault(); set(Math.max(0, lv - 1)) } }}
      className="relative mx-auto aspect-square w-full max-w-[300px] cursor-grab touch-none select-none rounded-full focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#e5301b] active:cursor-grabbing">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {[0, 1, 2, 3, 4].map(i => { const a = (-120 + i * 60 - 90) * Math.PI / 180; return <line key={i} x1={100 + Math.cos(a) * 88} y1={100 + Math.sin(a) * 88} x2={100 + Math.cos(a) * 98} y2={100 + Math.sin(a) * 98} stroke={i <= lv ? RED : INK} strokeWidth="5" /> })}
      </svg>
      <motion.div className="absolute inset-[14%] rounded-full shadow-[0_20px_40px_-12px_rgba(0,0,0,.5),inset_0_2px_0_rgba(255,255,255,.12)]" style={{ background: 'radial-gradient(circle at 35% 30%, #3a3a3a, #0f0f0f 70%)' }} animate={{ rotate: ang }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}>
        <span className="absolute left-1/2 top-[8%] h-[22%] w-[6%] -translate-x-1/2 rounded-full" style={{ background: RED }} />
      </motion.div>
    </div>
  )
}
function Zlometr() {
  const [lv, setLv] = useState(1)
  const L = LV[lv]
  return (
    <section id="zlometr" className="px-5 py-24 md:px-10 md:py-32" style={{ background: PAPER }}>
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Злометр</Eyebrow>
        <H2 className="mt-4 max-w-[860px]">Насколько вы <span style={{ color: RED }}>злой</span> сегодня?</H2>
        <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed" style={{ color: MUTED }}>Покрутите ручку — подскажем, с какой услуги начать. Или просто нажмите на нужный уровень.</p>
        <div className="mt-12 grid grid-cols-1 items-center gap-10 md:grid-cols-[300px_1fr] lg:grid-cols-[300px_220px_1fr]">
          <Knob lv={lv} set={setLv} />
          <div className="mx-auto h-[180px] w-[180px] lg:h-[220px] lg:w-[220px]"><Face lv={lv} /></div>
          <div className="md:col-span-2 lg:col-span-1">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Выберите уровень">
              {LV.map((x, i) => <button key={x.t} type="button" aria-pressed={lv === i} onClick={() => setLv(i)} className={`h-11 border-2 px-4 text-[15px] font-bold transition ${lv === i ? 'border-[#e5301b] bg-[#e5301b] text-white' : 'border-black/20 hover:border-black'}`}>{i}. {x.t}</button>)}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={lv} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="mt-6 border-2 bg-white p-6 md:p-7" style={{ borderColor: INK }} aria-live="polite">
                <p className="text-[14px] font-bold uppercase tracking-[.16em]" style={{ color: RED }}>Рекомендуем</p>
                <p className={`${DISP} mt-2 text-[28px] uppercase leading-tight`}>{L.svc}</p>
                <p className="mt-2 text-[17px] leading-relaxed" style={{ color: MUTED }}>{L.d}</p>
                <button type="button" onClick={() => pick(L.svc)} className="mt-5 inline-flex h-12 items-center gap-2 px-6 text-[16px] font-bold text-white hover:bg-black" style={{ background: RED }}>Записаться на это <ArrowRight size={16} /></button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const HOW = [
  ['Запись', 'На сайте, в Telegram или по телефону. Оставьте пожелания — например, «чёлку не короче, чем сейчас».'],
  ['Кофе', 'Приходите, барбер предложит кофе. Атмосферу и кофе в отзывах хвалят единогласно.'],
  ['Сверяем', 'Перед началом обсуждаем форму и длину по вашим пожеланиям. Есть фото-референс — покажите.'],
  ['Стрижка', 'Работаем спокойно. В конце покажем результат со всех сторон и подскажем укладку.'],
]
function How() {
  return (
    <section id="how" className="border-t px-5 py-24 md:px-10 md:py-32" style={{ background: PAPER, borderColor: LINE }}>
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Как проходит визит</Eyebrow>
        <H2 className="mt-4">Четыре шага <span style={{ color: RED }}>без сюрпризов</span></H2>
        <ol className="mt-14 grid gap-4 md:grid-cols-4">
          {HOW.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.06} className="border-2 bg-white p-7" style={{ borderColor: INK }}>
              <span className={`${DISP} text-[52px] leading-none`} style={{ color: RED }}>{i + 1}</span>
              <h3 className={`${DISP} mt-5 text-[22px] uppercase`}>{t}</h3>
              <p className="mt-2 text-[16px] leading-relaxed" style={{ color: MUTED }}>{d}</p>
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
    <section id="reviews" className="px-5 py-24 md:px-10 md:py-32" style={{ background: RED, color: '#fff' }}>
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <Eyebrow light>Отзывы</Eyebrow>
          <p className={`${DISP} mt-4 text-[clamp(110px,16vw,220px)] leading-[0.85]`}>{b.rating}</p>
          <p className="mt-4 text-[19px] font-semibold">{b.ratings} оценки · {b.reviews} отзыв на Яндекс Картах</p>
          <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 text-[17px] font-bold underline underline-offset-4">Читать отзывы <ArrowUpRight size={18} /></a>
        </div>
        <div className="grid gap-4">
          {[
            [Coffee, 'Атмосфера и кофе', '100% положительных упоминаний в отзывах на Яндекс Картах.'],
            [Star, 'Персонал', '98% положительных упоминаний — вежливо и внимательно.'],
            [Scissors, 'Мастер Жанна', 'Отдельно благодарят за уход за бородой.'],
          ].map(([I, t, d], i) => (
            <Reveal key={t} delay={i * 0.06} className="flex gap-5 bg-[#0f0f0f] p-6 md:p-7">
              <span className="grid h-12 w-12 shrink-0 place-items-center bg-white text-black"><I size={22} /></span>
              <span><span className={`${DISP} block text-[22px] uppercase`}>{t}</span><span className="mt-1 block text-[17px] leading-relaxed text-white/70">{d}</span></span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- bot ---------------- */
function Bot() {
  return (
    <section id="bot" className="px-5 py-20 md:px-10" style={{ background: PAPER }}>
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-8 border-2 bg-white p-8 md:grid-cols-[1fr_auto] md:p-12" style={{ borderColor: INK, boxShadow: `10px 10px 0 ${INK}` }}>
        <div>
          <p className="text-[14px] font-bold uppercase tracking-[.18em]" style={{ color: RED }}>Telegram</p>
          <h2 className={`${DISP} mt-2 text-[clamp(30px,4vw,54px)] uppercase leading-[0.95]`}>Запись через Telegram-бот</h2>
          <p className="mt-4 max-w-[600px] text-[18px] leading-relaxed" style={{ color: MUTED }}>Три касания — и вы в расписании. Бот напомнит за 2 часа до стрижки, а барбершоп сразу получит запись в Telegram.</p>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[16px] font-semibold">
            <li className="flex items-center gap-2"><Send size={17} color={RED} />3 касания</li>
            <li className="flex items-center gap-2"><Bell size={17} color={RED} />напомнит за 2 часа</li>
            <li className="flex items-center gap-2"><MessageCircle size={17} color={RED} />запись сразу у барбера</li>
          </ul>
        </div>
        <a href={`/portfolio/bot/?b=${b.slug}`} target="_blank" rel="noopener" className="inline-flex h-16 items-center justify-center gap-2 px-8 text-[18px] font-bold text-white hover:bg-[#e5301b]" style={{ background: INK }}>Посмотреть бота <ArrowUpRight size={19} /></a>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const B_SVC = [...SVC.map(s => s.t), 'Мужская стрижка + «Антистресс»']
const WISH = ['Чёлку не короче, чем сейчас', 'Длину оставить — только форма', 'Как в прошлый раз', 'Покажу фото-референс', 'Виски покороче', 'Бороду не трогать']
const MASTERS = ['Любой барбер', 'Жанна']
const PART = ['Утро', 'День', 'Вечер, до 21:00']
const DAYN = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб']
function days() { const out = [], d = new Date(); for (let i = 0; i < 6; i++) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i); out.push({ k: x.toDateString(), top: i === 0 ? 'Сегодня' : i === 1 ? 'Завтра' : DAYN[x.getDay()], num: x.getDate() + '.' + String(x.getMonth() + 1).padStart(2, '0') }) } return out }
function Chip({ on, onClick, children, className = '' }) {
  return <button type="button" aria-pressed={!!on} onClick={onClick} className={`min-h-[52px] border-2 px-4 py-2.5 text-left text-[16px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5301b] ${on ? 'border-[#e5301b] bg-[#e5301b] text-white' : 'border-black/15 bg-white hover:border-black'} ${className}`}>{children}</button>
}
const inputCls = 'mt-2 h-16 w-full border-2 bg-white px-5 text-[18px] outline-none focus:border-[#e5301b]'
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0), [wish, setWish] = useState([]), [note, setNote] = useState(''), [master, setMaster] = useState('Любой барбер'), [day, setDay] = useState(''), [part, setPart] = useState(''), [err, setErr] = useState('')
  const [D] = useState(days)
  const head = useRef(null)
  useEffect(() => { if (step) head.current?.focus() }, [step])
  useEffect(() => { const h = e => { bk.upd('svc', e.detail); if (e.detail === 'Уход за бородой') setMaster('Жанна'); setStep(0); setErr('') }; window.addEventListener('zl-pick', h); return () => window.removeEventListener('zl-pick', h) }, [])
  const next = e => {
    e.preventDefault()
    if (step === 0 && !bk.s.svc) return setErr('Выберите услугу')
    if (step === 1 && (!day || !part)) return setErr('Выберите день и время')
    setErr(''); if (step < 2) setStep(step + 1); else bk.submit()
  }
  const dl = D.find(x => x.k === day)
  const titles = ['Услуга и пожелания', 'Когда и к кому', 'Контакты']
  return (
    <section id="book" className="px-5 py-24 md:px-10 md:py-32" style={{ background: INK, color: '#fff' }}>
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <Eyebrow light>Запись</Eyebrow>
          <H2 className="mt-4">Запись <span style={{ color: RED }}>в Zloy</span></H2>
          <p className="mt-6 max-w-[400px] text-[17px] leading-relaxed text-white/70">Три шага. Пожелания к длине уйдут вместе с записью — барбер увидит их заранее.</p>
          <div className="mt-8 grid gap-3">
            <a href={'tel:' + tel(b.phone)} className="flex items-center gap-4 border-2 border-white/20 p-5 hover:border-[#e5301b]"><span className="grid h-12 w-12 shrink-0 place-items-center text-white" style={{ background: RED }}><Phone size={20} /></span><span><span className="block text-[14px] text-white/60">Позвонить</span><span className="block text-[21px] font-bold sm:text-[23px]">{b.phone}</span></span></a>
            <a href={b.tg} target="_blank" rel="noopener" className="flex items-center gap-4 border-2 border-white/20 p-5 hover:border-[#e5301b]"><span className="grid h-12 w-12 shrink-0 place-items-center bg-white text-black"><TG width="20" height="20" /></span><span><span className="block text-[14px] text-white/60">Написать</span><span className="block text-[20px] font-bold">Telegram</span></span></a>
          </div>
        </div>
        <div className="border-2 border-white/15 bg-[#161616] p-6 md:p-10">
          {bk.s.sent ? (
            <div className="py-10 text-center" role="status">
              <CheckDraw className="mx-auto text-[#e5301b]" size={84} />
              <p className={`${DISP} mt-6 text-[34px] uppercase`}>Записали</p>
              <p className="mx-auto mt-3 max-w-[440px] text-[17px] leading-relaxed text-white/75">Перезвоним и подтвердим время. В готовом сайте заявка с пожеланиями сразу придёт в Telegram барбершопа.</p>
              <button type="button" onClick={() => { bk.reset(); setStep(0); setWish([]); setNote(''); setDay(''); setPart(''); setMaster('Любой барбер') }} className="mt-8 h-12 text-[17px] font-bold underline underline-offset-4">Новая запись</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex gap-2" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} className="h-1.5 flex-1" style={{ background: i <= step ? RED : 'rgba(255,255,255,.12)' }} />)}</div>
              <p className="mt-4 text-[15px] font-bold text-white/55">Шаг {step + 1} из 3</p>
              <h3 ref={head} tabIndex={-1} className={`${DISP} mb-6 mt-1 text-[28px] uppercase outline-none`}>{titles[step]}</h3>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.2 }} className="text-black">
                  {step === 0 && (<>
                    <div className="grid gap-2 sm:grid-cols-2">{B_SVC.map(s => <Chip key={s} on={bk.s.svc === s} onClick={() => { bk.upd('svc', s); setErr('') }}>{s}</Chip>)}</div>
                    <p className="mt-7 text-[16px] font-bold text-white">Пожелания барберу <span className="font-normal text-white/50">(можно несколько)</span></p>
                    <div className="mt-3 flex flex-wrap gap-2">{WISH.map(w => <Chip key={w} on={wish.includes(w)} onClick={() => setWish(l => l.includes(w) ? l.filter(x => x !== w) : [...l, w])}>{wish.includes(w) && <Check size={15} className="mr-1 inline" />}{w}</Chip>)}</div>
                    <label htmlFor="zl-note" className="mt-5 block text-[16px] font-bold text-white">Своими словами <span className="font-normal text-white/50">(необязательно)</span></label>
                    <input id="zl-note" value={note} onChange={e => setNote(e.target.value)} placeholder="Например: сверху оставить сантиметров пять" className={inputCls + ' border-black/10'} />
                  </>)}
                  {step === 1 && (<>
                    <p className="text-[16px] font-bold text-white">День</p>
                    <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">{D.map(d => <Chip key={d.k} on={day === d.k} onClick={() => { setDay(d.k); setErr('') }} className="text-center"><span className="block text-[14px] font-medium opacity-70">{d.top}</span><span className="block text-[17px]">{d.num}</span></Chip>)}</div>
                    <p className="mt-6 text-[16px] font-bold text-white">Время</p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">{PART.map(p => <Chip key={p} on={part === p} onClick={() => { setPart(p); setErr('') }}>{p}</Chip>)}</div>
                    <p className="mt-6 text-[16px] font-bold text-white">Барбер</p>
                    <div className="mt-2 flex flex-wrap gap-2">{MASTERS.map(m => <Chip key={m} on={master === m} onClick={() => setMaster(m)}>{m}</Chip>)}</div>
                  </>)}
                  {step === 2 && (<div className="space-y-5">
                    <div><label htmlFor="zl-name" className="text-[16px] font-bold text-white">Имя</label><input id="zl-name" value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className={inputCls + ' border-black/10'} /></div>
                    <div><label htmlFor="zl-phone" className="text-[16px] font-bold text-white">Телефон</label>
                      <input id="zl-phone" value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby={bk.s.err ? 'zl-perr' : undefined} className={inputCls + (bk.s.err ? ' border-[#e5301b]' : ' border-black/10')} /></div>
                    {bk.s.err && <p id="zl-perr" className="text-[16px] font-bold text-[#ff8a7a]">Проверьте номер: нужно 12 цифр, начиная с +375.</p>}
                    <div className="bg-white/[.06] p-4 text-[16px] text-white/85">
                      <p>{bk.s.svc} · {master} · {dl ? dl.top + ' ' + dl.num : ''}, {part.toLowerCase()}</p>
                      {(wish.length > 0 || note) && <p className="mt-2 text-white/65">Пожелания: {[...wish, note].filter(Boolean).join('; ')}</p>}
                    </div>
                  </div>)}
                </motion.div>
              </AnimatePresence>
              {err && <p className="mt-4 text-[16px] font-bold text-[#ff8a7a]" role="alert">{err}</p>}
              <div className="mt-8 flex items-center justify-between gap-4">
                {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="h-14 px-2 text-[17px] font-bold text-white/70 hover:text-white">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-16 items-center gap-2 px-8 text-[18px] font-bold text-white hover:brightness-110 disabled:opacity-60" style={{ background: RED }}>{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Записаться'} <ArrowRight size={19} /></button>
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
  ['Как сделать, чтобы не подстригли короче, чем хочу?', 'Отметьте пожелания при записи или покажите фото-референс. Перед началом обсудите с барбером длину — так проще получить ровно то, что хотели.'],
  ['Сколько длится стрижка?', 'Зависит от услуги и сложности. Точное время подскажем при записи.'],
  ['Можно к конкретному мастеру?', 'Да. Выберите барбера в форме или скажите при звонке. За уход за бородой в отзывах благодарят Жанну.'],
  ['Есть ли кофе?', 'Есть — атмосферу и кофе в отзывах отмечают все.'],
  ['Как добраться?', 'Ул. Ежи Гедройца, 14 — около 490 метров от метро «Малиновка». Точка на карте ниже.'],
  ['Как оплатить?', 'Способы оплаты уточняйте по телефону или в Telegram.'],
]
function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="px-5 py-24 md:px-10 md:py-28" style={{ background: PAPER }}>
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Вопросы</Eyebrow>
          <H2 className="mt-4">Частые вопросы</H2>
          <p className="mt-5 text-[17px]" style={{ color: MUTED }}>Не нашли ответ? <a href={'tel:' + tel(b.phone)} className="font-bold underline decoration-[#e5301b] decoration-2 underline-offset-4" style={{ color: INK }}>{b.phone}</a></p>
        </div>
        <div className="border-t-2" style={{ borderColor: INK }}>
          {FAQ.map(([q, a], i) => (
            <div key={q} className="border-b-2" style={{ borderColor: INK }}>
              <h3><button type="button" aria-expanded={open === i} aria-controls={'zf-' + i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-[72px] w-full items-center justify-between gap-4 py-4 text-left text-[19px] font-bold">
                {q}<span className="grid h-10 w-10 shrink-0 place-items-center" style={{ background: open === i ? RED : INK, color: '#fff' }}>{open === i ? <Minus size={18} /> : <Plus size={18} />}</span>
              </button></h3>
              <AnimatePresence initial={false}>{open === i && <motion.div id={'zf-' + i} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><p className="pb-6 text-[17px] leading-relaxed" style={{ color: MUTED }}>{a}</p></motion.div>}</AnimatePresence>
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
    <section id="contact" className="border-t-2 px-5 py-24 md:px-10 md:py-28" style={{ background: PAPER, borderColor: INK }}>
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Контакты</Eyebrow>
          <H2 className="mt-4">Гедройца, 14 <span className="block" style={{ color: RED }}>Малиновка</span></H2>
          <ul className="mt-8 space-y-5 text-[18px]">
            <li className="flex items-start gap-3"><MapPin className="mt-1 shrink-0" size={21} color={RED} /><span>{b.addr}, {b.city}<br /><span style={{ color: MUTED }}>{b.metro}</span></span></li>
            <li className="flex items-start gap-3"><Clock className="mt-1 shrink-0" size={21} color={RED} /><span>До 21:00<br /><span style={{ color: MUTED }}>полный график уточняйте по телефону</span></span></li>
            <li><a href={'tel:' + tel(b.phone)} className="flex items-center gap-3 text-[26px] font-bold"><Phone size={21} color={RED} />{b.phone}</a></li>
            <li className="flex flex-wrap gap-x-6 gap-y-3 font-bold">
              <a href={b.tg} target="_blank" rel="noopener" className="flex items-center gap-2 hover:underline"><TG width="20" height="20" color={RED} />Telegram</a>
              <a href={b.ig} target="_blank" rel="noopener" className="flex items-center gap-2 hover:underline"><IG width="20" height="20" color={RED} />Instagram</a>
              <a href={b.vk} target="_blank" rel="noopener" className="flex items-center gap-2 hover:underline"><span className="grid h-5 w-5 place-items-center text-[11px] font-black text-white" style={{ background: RED }}>vk</span>ВКонтакте</a>
            </li>
          </ul>
          <a href={`https://yandex.by/maps/org/${b.oid}/`} target="_blank" rel="noopener" className="mt-8 inline-flex h-14 items-center gap-2 border-2 px-7 text-[17px] font-bold hover:bg-black hover:text-white" style={{ borderColor: INK }}>Построить маршрут <ArrowUpRight size={18} /></a>
        </div>
        <div className="h-[380px] overflow-hidden border-2 md:h-[480px]" style={{ borderColor: INK }}><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

/* ---------------- header ---------------- */
const NAV = [['#services', 'Услуги'], ['#zlometr', 'Злометр'], ['#how', 'Как проходит'], ['#reviews', 'Отзывы'], ['#contact', 'Контакты']]
function useActive() {
  const [a, setA] = useState('')
  useEffect(() => {
    const els = ['#services', '#zlometr', '#how', '#reviews', '#bot', '#book', '#faq', '#contact'].map(h => document.querySelector(h)).filter(Boolean)
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setA('#' + e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [])
  return a === '#bot' || a === '#book' ? '#reviews' : a === '#faq' ? '#contact' : a
}
function Header() {
  const active = useActive()
  return (
    <header className="sticky top-0 z-50 border-b-2 backdrop-blur" style={{ borderColor: INK, background: 'rgba(235,230,220,.92)' }}>
      <div className="mx-auto flex h-[64px] max-w-[1320px] items-center justify-between gap-4 px-4 md:h-[72px] md:px-10">
        <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="Zloy — наверх">
          <span className={`${DISP} bg-black px-2 py-1 text-[22px] leading-none text-white`}>ZL<span style={{ color: RED }}>O</span>Y</span>
          <span className="hidden text-[13px] font-bold uppercase leading-tight tracking-[.12em] sm:block" style={{ color: MUTED }}>барбершоп<br />Малиновка</span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([h, t]) => <a key={h} href={h} aria-current={active === h ? 'true' : undefined} className="relative px-3.5 py-2 text-[16px] font-bold" style={{ color: active === h ? '#fff' : INK }}>{active === h && <motion.span layoutId="zl-nav" className="absolute inset-0 -z-10 bg-black" />}{t}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <a href={'tel:' + tel(b.phone)} className="hidden text-[17px] font-bold xl:inline">{b.phone}</a>
          <a href={'tel:' + tel(b.phone)} className="grid h-11 w-11 place-items-center border-2 sm:hidden" style={{ borderColor: INK }} aria-label="Позвонить"><Phone size={18} /></a>
          <a href="#book" className="hidden h-11 items-center px-5 text-[16px] font-bold text-white sm:inline-flex hover:bg-black" style={{ background: RED }}>Записаться</a>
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
      <div className="font-['Inter_Tight',sans-serif] text-[18px]" style={{ background: PAPER, color: INK, '--sel': RED, '--selc': '#fff' }}>
        <Ribbon name={b.name} bg={INK} fg="#fff" />
        <Header />
        <main>
          <Hero lite={lite} />
          <Services />
          <Trim />
          <Zlometr />
          <How />
          <Reviews />
          <Bot />
          <Book />
          <Faq />
          <Contact />
        </main>
        <footer className="px-5 py-10 text-[16px] text-white/60 md:px-10" style={{ background: INK }}>
          <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4"><span>© 2026 Барбершоп {b.name} · Концепт сайта — Артём</span><span>{b.addr}, {b.city}</span></div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#ebe6dc]/95 backdrop-blur border-t-2 border-black" callCls="border-2 border-black text-black text-[18px]" bookCls="bg-[#e5301b] text-white text-[18px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
