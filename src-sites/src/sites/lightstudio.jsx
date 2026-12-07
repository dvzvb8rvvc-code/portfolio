import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useInView, AnimatePresence, MotionConfig, useSpring, useMotionTemplate, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, Check, Plus, Star, MapPin, Clock, Send, Bell, Car, Camera, Sun, KeyRound } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, IG, TG, PORTFOLIO } from '../lib/kit'

const StudioScene = lazy(() => import('./lightstudio3d'))

const b = {
  slug: 'lightstudio', name: 'Light Studio', addr: 'Кальварийская ул., 33/5', floor: '2 этаж', city: 'Минск', metro: 'м. Молодёжная, ~580 м', phone: '+375 29 130-50-00',
  rating: '5,0', marks: 153, rev: 49, oid: '132312442902',
  ig: 'https://instagram.com/lightstudiominsk', vk: 'https://vk.ru/lightstudiominsk',
}
const BG = '#0f0e10', FG = '#f4f1ea', AMBER = '#ffb547', MUTE = 'rgba(244,241,234,.62)'
const DISP = "font-['Inter_Tight',sans-serif]"
const MONO = "font-['IBM_Plex_Mono',monospace]"
const SPR = { type: 'spring', stiffness: 380, damping: 30 }
const BOT = PORTFOLIO + 'bot/?b=' + b.slug
const VK = p => (<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...p}><path d="M12.8 17.5C6.9 17.5 3.4 13.4 3.3 6.6h3c.1 5 2.4 7.1 4.1 7.5V6.6h2.9v4.3c1.7-.2 3.4-2.1 4-4.3h2.8c-.5 2.6-2.4 4.5-3.8 5.3 1.4.6 3.6 2.3 4.4 5.6h-3.1c-.7-2.1-2.3-3.7-4.4-3.9v3.9h-.4Z" /></svg>)
const SOC = [{ k: 'Instagram', href: b.ig, Icon: IG }, { k: 'ВКонтакте', href: b.vk, Icon: VK }]

/* halls: prices from the Yandex card (and its mirror) */
const HALLS = [
  { id: 'cyc', t: 'Cyclorama', d: 'Белая циклорама — гости называют её «чистейшей». Для портретов, каталога, видео.', min: 1.5, p: 120, src: 'карточка' },
  { id: 'light', t: 'Light', d: 'Светлый зал для портретов и контента — интерьер покажем на фото при брони.', min: 2, p: 140, src: 'зеркало карточки' },
  { id: 'simple', t: 'Simple', d: 'Лаконичный зал — когда нужен чистый, спокойный фон.', min: 2, p: 120, src: 'зеркало карточки' },
  { id: 'welcome', t: 'Welcome-зона', d: 'Для встреч, праздников и небольших событий.', min: 2, p: 120, src: 'карточка' },
  { id: 'kino', t: 'Киновечер', d: 'Вечер с фильмом в студии на компанию.', min: 3, p: 150, src: 'карточка' },
]
const KELV = [['3200K', '#ffb067', 'тёплый'], ['4300K', '#ffd9b0', 'нейтральный'], ['5600K', '#fff6ec', 'дневной'], ['7000K', '#dfe8ff', 'холодный']]
const PRESETS = [['Рембрандт', 0.75, 0.62], ['Бабочка', 0, 0.95], ['Боковой', 1.45, 0.25], ['Контровой', 2.6, 0.55]]

function useSpy(ids) {
  const [a, setA] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setA(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return a
}
const pickHall = id => window.dispatchEvent(new CustomEvent('ls-pick', { detail: id }))

/* ---------------- header ---------------- */
const NAV = [['halls', 'Залы'], ['calc', 'Расчёт брони'], ['how', 'Как это работает'], ['reviews', 'Отзывы'], ['contact', 'Контакты']]
function Logo() {
  return <span className={`${DISP} flex items-center gap-2 text-[19px] font-semibold tracking-[-0.03em]`}><span className="h-3.5 w-3.5 rounded-full" style={{ background: AMBER, boxShadow: `0 0 18px ${AMBER}` }} />Light Studio</span>
}
function Header({ active }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0f0e10]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 md:px-8">
        <a href="#top" aria-label="Light Studio — наверх"><Logo /></a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([id, t]) => <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined} className={`rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors ${active === id ? 'bg-[#f4f1ea] text-[#0f0e10]' : 'text-[#f4f1ea]/75 hover:text-[#f4f1ea]'}`}>{t}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={'tel:' + tel(b.phone)} className="hidden items-center gap-2 px-2 text-[15px] font-semibold md:flex"><Phone size={16} />{b.phone}</a>
          <a href="#book" className="inline-flex h-10 items-center rounded-full bg-[#ffb547] px-4 text-[15px] font-bold text-[#0f0e10]">Забронировать</a>
        </div>
      </div>
    </header>
  )
}

/* ---------------- hero: light setup + light-reactive headline ---------------- */
function LiteStudio() {
  return <div aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(60% 50% at 40% 40%, #fff6ec 0%, #d9d4cc 45%, #2a2826 100%)' }} />
}
function ShadowTitle({ az, el, color }) {
  const sx = useSpring(0, { stiffness: 80, damping: 18 }), sy = useSpring(0, { stiffness: 80, damping: 18 })
  useEffect(() => { const len = 10 + (1 - el) * 26; sx.set(-Math.sin(az) * len); sy.set(Math.max(4, Math.cos(el) * 18)) }, [az, el])
  const blur = useTransform(sy, v => 4 + v * 0.4)
  const ts = useMotionTemplate`${sx}px ${sy}px ${blur}px rgba(0,0,0,.55), 0 0 60px ${color}33`
  return (
    <motion.h1 style={{ textShadow: ts }} className={`${DISP} mt-5 text-[clamp(46px,7vw,108px)] font-semibold leading-[0.9] tracking-[-0.055em]`}>
      <span className="block overflow-hidden pb-[0.05em]"><motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>Фотостудия</motion.span></span>
      <span className="block overflow-hidden pb-[0.05em]"><motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>с циклорамой</motion.span></span>
      <span className="block overflow-hidden pb-[0.05em]"><motion.span className="block" style={{ color }} initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}>у Молодёжной</motion.span></span>
    </motion.h1>
  )
}
function Hero() {
  const lite = useLite()
  const box = useRef(null)
  const inView = useInView(box, { margin: '100px' })
  const [ready, setReady] = useState(false)
  const [az, setAz] = useState(PRESETS[0][1])
  const [el, setEl] = useState(PRESETS[0][2])
  const [k, setK] = useState(2)
  const [preset, setPreset] = useState(0)
  useEffect(() => { const t = setTimeout(() => setReady(true), 150); return () => clearTimeout(t) }, [])
  const onDrag = (dx, dy) => { setPreset(-1); setAz(a => Math.max(-2.9, Math.min(2.9, a + dx))); setEl(e => Math.max(0.12, Math.min(1.25, e + dy))) }
  const color = KELV[k][1]
  return (
    <section id="top" className="relative px-4 pb-14 pt-8 md:px-8 md:pb-20 md:pt-12">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="min-w-0">
          <div className="flex flex-wrap gap-2">
            <a href="#contact" className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[14px] font-medium"><MapPin size={15} style={{ color: AMBER }} />{b.addr}, {b.floor}</a>
            <a href="#reviews" className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f1ea] px-3 py-1.5 text-[14px] font-bold text-[#0f0e10]"><Star size={14} fill="#e8a020" strokeWidth={0} />{b.rating} · {b.marks} оценки · {b.rev} отзывов</a>
          </div>
          <ShadowTitle az={az} el={el} color={color} />
          <p className="mt-6 max-w-[500px] text-[18px] leading-[1.55]" style={{ color: MUTE }}>Почасовая аренда залов: Cyclorama, Light, Simple, Welcome-зона и киновечер. Бесплатная парковка, аренда фотоаппарата. {b.metro}.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#book" className="inline-flex h-14 items-center gap-2 rounded-full bg-[#ffb547] px-7 text-[17px] font-bold text-[#0f0e10] shadow-[0_0_40px_-8px_rgba(255,181,71,.7)]">Забронировать зал <ArrowRight size={18} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-full border border-white/25 px-6 text-[17px] font-semibold hover:bg-white/10"><Phone size={18} />{b.phone}</a>
          </div>
          <p className={`${MONO} mt-4 text-[13px]`} style={{ color: MUTE }}>до 21:00 · бронь по телефону или в Instagram</p>
        </div>
        <div className="min-w-0 overflow-hidden rounded-[28px] border border-white/10 bg-[#18171a]">
          <div className={`${MONO} flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-[12px] uppercase tracking-[0.08em]`} style={{ color: MUTE }}>
            <span>Поставьте свет · зал Cyclorama</span><span style={{ color }}>{KELV[k][0]}</span>
          </div>
          <div ref={box} className="relative h-[320px] sm:h-[400px] lg:h-[440px]">
            {ready && !lite ? <Suspense fallback={<LiteStudio />}><div className="absolute inset-0"><StudioScene active={inView} az={az} el={el} color={color} onDrag={onDrag} /></div></Suspense> : <LiteStudio />}
            {!lite && <p className={`${MONO} pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1.5 text-[12px] text-white/85 backdrop-blur`}>Тяните по сцене — двигаете софтбокс</p>}
          </div>
          <div className="grid gap-3 border-t border-white/10 p-4">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Схема света">
              {PRESETS.map(([t, a, e], i) => <button key={t} type="button" aria-pressed={preset === i} onClick={() => { setPreset(i); setAz(a); setEl(e) }} className={`h-10 rounded-full px-3.5 text-[14px] font-semibold transition-colors ${preset === i ? 'bg-[#f4f1ea] text-[#0f0e10]' : 'bg-white/[.06] hover:bg-white/[.12]'}`}>{t}</button>)}
            </div>
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Цветовая температура">
              {KELV.map(([t, c, n], i) => <button key={t} type="button" aria-pressed={k === i} aria-label={`${t}, ${n}`} onClick={() => setK(i)} className={`${MONO} inline-flex h-10 items-center gap-2 rounded-full border px-3 text-[13px] transition-colors ${k === i ? 'border-[#f4f1ea]' : 'border-white/10 hover:border-white/30'}`}><span className="h-3.5 w-3.5 rounded-full" style={{ background: c }} />{t}</button>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- halls ---------------- */
function Halls() {
  return (
    <section id="halls" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className={`${DISP} text-[clamp(46px,7vw,110px)] font-semibold leading-[0.9] tracking-[-0.055em]`}>Залы</h2>
          <p className="max-w-[460px] text-[16px]" style={{ color: MUTE }}>Цены — с карточки студии на Яндекс Картах и её зеркала. Актуальный прайс подтвердит администратор при бронировании.</p>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {HALLS.map((h, i) => (
            <Reveal as="li" key={h.id} delay={i * 0.05} className={`group relative flex flex-col justify-between gap-8 overflow-hidden rounded-[26px] border border-white/10 p-6 md:p-7 ${i === 0 ? 'lg:row-span-2 bg-[#f4f1ea] text-[#0f0e10]' : 'bg-white/[.03]'}`}>
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" style={{ background: AMBER + '55' }} />
              <div>
                <p className={`${MONO} text-[12px] uppercase tracking-[0.1em] opacity-60`}>Зал {String(i + 1).padStart(2, '0')}</p>
                <h3 className={`${DISP} mt-3 font-semibold leading-[0.95] tracking-[-0.04em] ${i === 0 ? 'text-[clamp(44px,5vw,72px)]' : 'text-[34px]'}`}>{h.t}</h3>
                <p className="mt-3 text-[16px] leading-[1.5] opacity-70">{h.d}</p>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div><p className={`${DISP} text-[28px] font-semibold tracking-[-0.03em]`}>{h.p} BYN</p><p className={`${MONO} text-[12px] opacity-60`}>за {String(h.min).replace('.', ',')} ч · {h.src}</p></div>
                <a href="#book" onClick={() => pickHall(h.id)} className={`inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[15px] font-bold ${i === 0 ? 'bg-[#0f0e10] text-[#f4f1ea]' : 'bg-[#ffb547] text-[#0f0e10]'}`}>Записаться <ArrowRight size={16} /></a>
              </div>
            </Reveal>
          ))}
          <Reveal as="li" delay={0.3} className="flex flex-col justify-between gap-6 rounded-[26px] border border-dashed border-white/20 p-6 md:p-7">
            <div><Camera size={28} style={{ color: AMBER }} /><h3 className={`${DISP} mt-4 text-[28px] font-semibold tracking-[-0.03em]`}>Аренда фотоаппарата</h3><p className="mt-2 text-[16px] opacity-70">Можно взять камеру на месте — стоимость уточните при брони.</p></div>
            <a href="#book" onClick={() => pickHall('cam')} className="inline-flex h-11 w-fit items-center gap-1.5 rounded-full border border-white/25 px-5 text-[15px] font-bold hover:bg-white/10">Добавить к брони <ArrowRight size={16} /></a>
          </Reveal>
        </ul>
      </div>
    </section>
  )
}

/* ---------------- booking calculator (useful) ---------------- */
const pad = n => String(n).padStart(2, '0')
const hm = m => `${pad(Math.floor(m / 60) % 24)}:${pad(m % 60)}`
const START = Array.from({ length: 25 }, (_, i) => 9 * 60 + i * 30) // 9:00 .. 21:00
function Calc() {
  const [hall, setHall] = useState('cyc')
  const H = HALLS.find(h => h.id === hall)
  const [start, setStart] = useState(14 * 60)
  const [dur, setDur] = useState(H.min)
  useEffect(() => { setDur(d => Math.max(d, H.min)) }, [hall])
  const end = start + dur * 60
  const late = end > 21 * 60
  const blocks = dur / H.min
  const steps = [H.min, H.min + 0.5, H.min + 1, H.min + 1.5, H.min + 2.5].filter((v, i, a) => a.indexOf(v) === i)
  return (
    <section id="calc" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto max-w-[1320px] overflow-hidden rounded-[36px] bg-[#f4f1ea] p-6 text-[#0f0e10] md:p-12">
        <p className={`${MONO} text-[13px] uppercase tracking-[0.1em] text-[#b0701a]`}>Полезное</p>
        <h2 className={`${DISP} mt-3 max-w-[900px] text-[clamp(38px,5.4vw,80px)] font-semibold leading-[0.92] tracking-[-0.05em]`}>Рассчитайте бронь за 10 секунд</h2>
        <p className="mt-4 max-w-[620px] text-[17px] leading-[1.55] text-[#0f0e10]/70">Выберите зал, начало и длительность — увидите точный интервал и ориентир по цене. Совет: заложите 10–15 минут на переодевание и сборы — они входят во время брони.</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <fieldset><legend className="text-[15px] font-bold text-[#0f0e10]/60">Зал</legend>
              <div className="mt-2 flex flex-wrap gap-2">{HALLS.map(h => <button key={h.id} type="button" aria-pressed={hall === h.id} onClick={() => setHall(h.id)} className={`h-12 rounded-full border-2 px-4 text-[16px] font-bold transition-colors ${hall === h.id ? 'border-[#0f0e10] bg-[#0f0e10] text-white' : 'border-[#0f0e10]/15 hover:border-[#0f0e10]/40'}`}>{h.t}</button>)}</div>
            </fieldset>
            <label className="block"><span className="text-[15px] font-bold text-[#0f0e10]/60">Начало: <b className="text-[#0f0e10]">{hm(start)}</b></span>
              <input type="range" min={0} max={START.length - 1} value={START.indexOf(start)} onChange={e => setStart(START[+e.target.value])} className="mt-3 block w-full accent-[#0f0e10]" aria-valuetext={hm(start)} />
              <span className={`${MONO} mt-1 flex justify-between text-[12px] text-[#0f0e10]/45`}><span>09:00</span><span>15:00</span><span>21:00</span></span>
            </label>
            <fieldset><legend className="text-[15px] font-bold text-[#0f0e10]/60">Длительность (минимум {String(H.min).replace('.', ',')} ч)</legend>
              <div className="mt-2 flex flex-wrap gap-2">{steps.map(v => <button key={v} type="button" aria-pressed={dur === v} onClick={() => setDur(v)} className={`${MONO} h-12 rounded-full border-2 px-4 text-[15px] font-semibold transition-colors ${dur === v ? 'border-[#0f0e10] bg-[#0f0e10] text-white' : 'border-[#0f0e10]/15 hover:border-[#0f0e10]/40'}`}>{String(v).replace('.', ',')} ч</button>)}</div>
            </fieldset>
          </div>
          <div className="flex flex-col rounded-[28px] bg-[#0f0e10] p-6 text-[#f4f1ea] md:p-8">
            <p className={`${MONO} text-[12px] uppercase tracking-[0.1em]`} style={{ color: MUTE }}>{H.t}</p>
            <AnimatePresence mode="wait">
              <motion.p key={start + '-' + dur + hall} initial={{ opacity: 0, filter: 'blur(8px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
                className={`${DISP} mt-3 text-[clamp(44px,5vw,72px)] font-semibold leading-none tracking-[-0.05em]`} style={{ color: AMBER }}>{hm(start)}–{hm(end)}</motion.p>
            </AnimatePresence>
            {/* timeline */}
            <div className="relative mt-6 h-10 rounded-full bg-white/[.06]">
              <motion.div className="absolute inset-y-1 rounded-full" style={{ background: late ? '#e5533b' : AMBER }} animate={{ left: `${((start - 540) / 720) * 100}%`, width: `${Math.min(100 - ((start - 540) / 720) * 100, (dur * 60 / 720) * 100)}%` }} transition={SPR} />
              <span className={`${MONO} absolute -bottom-5 left-0 text-[11px]`} style={{ color: MUTE }}>9:00</span><span className={`${MONO} absolute -bottom-5 right-0 text-[11px]`} style={{ color: MUTE }}>21:00</span>
            </div>
            <p className="mt-9 text-[16px]">{Number.isInteger(blocks) ? <>Ориентир: <b className="text-[22px]">{H.p * blocks} BYN</b> <span style={{ color: MUTE }}>({H.p} BYN × {blocks})</span></> : <>Базовый тариф {H.p} BYN за {String(H.min).replace('.', ',')} ч — <span style={{ color: MUTE }}>стоимость доп. времени уточнит администратор.</span></>}</p>
            {late && <p className="mt-2 text-[15px] font-semibold text-[#ff8a75]">Студия работает до 21:00 — выберите время пораньше или уточните по телефону.</p>}
            <a href="#book" onClick={() => window.dispatchEvent(new CustomEvent('ls-pick', { detail: hall, slot: true }))} className="mt-8 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#ffb547] text-[16px] font-bold text-[#0f0e10] lg:mt-auto">Забронировать {hm(start)}–{hm(end)} <ArrowRight size={18} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const STEPS = [
  ['Бронь', 'Выберите зал и время — по телефону, в Instagram или через форму.', Clock],
  ['Подтверждение', 'Администратор подтвердит слот и расскажет, как зайти.', Check],
  ['Приезжаете', `${b.addr}, ${b.floor}. Парковка бесплатная.`, Car],
  ['Снимаете', 'Свет, фон, при необходимости — камера в аренду.', Sun],
]
function How() {
  return (
    <section id="how" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto max-w-[1320px]">
        <h2 className={`${DISP} text-[clamp(40px,6vw,92px)] font-semibold leading-[0.92] tracking-[-0.055em]`}>Как это работает</h2>
        <ol className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-4">
          {STEPS.map(([t, d, I], i) => (
            <Reveal as="li" key={t} delay={i * 0.08} className="relative overflow-hidden rounded-[24px] border border-white/10 bg-white/[.03] p-6">
              <div className="flex items-center justify-between"><span className={`${MONO} text-[13px]`} style={{ color: MUTE }}>0{i + 1}</span><I size={22} style={{ color: AMBER }} /></div>
              <h3 className={`${DISP} mt-10 text-[26px] font-semibold tracking-[-0.03em]`}>{t}</h3>
              <p className="mt-2 text-[16px] leading-[1.5]" style={{ color: MUTE }}>{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- reviews ---------------- */
function Reviews() {
  const facts = [
    ['«Чистейшая циклорама»', 'Отмечают чистый белый фон без следов.'],
    ['Бесплатная парковка', 'Удобно приехать с реквизитом.'],
    ['Внимательный персонал', 'Особенно хвалят администратора Машу.'],
    ['Просторный интерьер', 'Стильные и просторные залы.'],
  ]
  return (
    <section id="reviews" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-4 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="flex flex-col rounded-[30px] p-7 text-[#0f0e10] md:p-9" style={{ background: AMBER }}>
          <p className={`${MONO} text-[13px] uppercase tracking-[0.1em]`}>Яндекс Карты</p>
          <p className={`${DISP} mt-4 text-[clamp(110px,13vw,190px)] font-semibold leading-[0.8] tracking-[-0.07em]`}>{b.rating}</p>
          <div className="mt-5 flex gap-1">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={24} fill="#0f0e10" strokeWidth={0} />)}</div>
          <p className="mt-5 text-[19px] font-bold">{b.marks} оценки · {b.rev} отзывов</p>
          <a href={`https://yandex.by/maps/org/light_studio/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-8 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-[#0f0e10] px-5 text-[15px] font-bold text-[#f4f1ea] lg:mt-auto">Читать отзывы <ArrowUpRight size={16} /></a>
        </Reveal>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {facts.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.05} className="rounded-[24px] border border-white/10 bg-white/[.03] p-6">
              <h3 className={`${DISP} text-[24px] font-semibold tracking-[-0.03em]`}>{t}</h3>
              <p className="mt-2 text-[16px]" style={{ color: MUTE }}>{d}</p>
            </Reveal>
          ))}
          <p className={`${MONO} text-[12px] sm:col-span-2`} style={{ color: MUTE }}>Пересказ отзывов гостей на Яндекс Картах.</p>
        </div>
      </div>
    </section>
  )
}

/* ---------------- bot ---------------- */
const MSGS = [
  { me: false, t: 'Light Studio. Какой зал?', btn: ['Cyclorama', 'Light', 'Simple'] },
  { me: true, t: 'Cyclorama' },
  { me: false, t: 'Суббота, свободно:', btn: ['12:00–13:30', '16:00–17:30'] },
  { me: true, t: '16:00–17:30' },
  { me: false, t: 'Забронировано! За 2 часа пришлю напоминание и как зайти в студию.' },
]
function Bot() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  return (
    <section ref={ref} id="bot" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 rounded-[36px] border border-white/10 bg-white/[.03] p-6 md:grid-cols-[1.1fr_1fr] md:p-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#f4f1ea] px-3 py-1.5 text-[14px] font-bold text-[#0f0e10]"><TG width={16} height={16} />Telegram</span>
          <h2 className={`${DISP} mt-5 text-[clamp(34px,4.6vw,64px)] font-semibold leading-[0.95] tracking-[-0.05em]`}>Запись через Telegram-бот</h2>
          <p className="mt-4 max-w-[520px] text-[18px] leading-[1.5]" style={{ color: MUTE }}>Бронь в 3 касания: зал, день, время. Бот напомнит за 2 часа и пришлёт инструкцию, как зайти, а студия сразу получит бронь в Telegram.</p>
          <ul className="mt-6 grid gap-2 text-[16px] font-medium">
            {[[Check, 'Свободные слоты видно сразу'], [Bell, 'Напоминание за 2 часа'], [KeyRound, 'Инструкция по заходу в студию'], [Send, 'Бронь сразу у администратора']].map(([I, t]) => <li key={t} className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#ffb547] text-[#0f0e10]"><I size={16} /></span>{t}</li>)}
          </ul>
          <a href={BOT} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-[#f4f1ea] px-7 text-[17px] font-bold text-[#0f0e10] hover:bg-[#ffb547]">Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="mx-auto w-full max-w-[360px] rounded-[36px] border border-white/10 bg-black p-3">
          <div className="rounded-[28px] bg-[#1c1b1f] p-4">
            <div className="flex items-center gap-3 border-b border-white/10 pb-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#ffb547]"><Sun size={20} color="#0f0e10" /></span>
              <span><span className="block text-[15px] font-bold">Light Studio · бронь</span><span className="block text-[13px]" style={{ color: MUTE }}>бот</span></span>
            </div>
            <div className="mt-4 min-h-[290px] space-y-2.5">
              {MSGS.map((m, k) => (
                <motion.div key={k} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + k * 0.55, ...SPR }} className={m.me ? 'flex justify-end' : ''}>
                  <div className={`max-w-[85%] rounded-[18px] px-3.5 py-2 text-[15px] ${m.me ? 'rounded-br-[6px] bg-[#ffb547] text-[#0f0e10]' : 'rounded-bl-[6px] bg-[#2a292e]'}`}>{m.t}</div>
                  {m.btn && <div className="mt-1.5 flex flex-wrap gap-1.5">{m.btn.map(x => <span key={x} className="rounded-[10px] border border-white/10 bg-[#2a292e] px-3 py-1.5 text-[14px]">{x}</span>)}</div>}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
const FAQ = [
  ['Входит ли подготовка в время брони?', 'Обычно да — время брони считается с момента входа. Заложите 10–15 минут на переодевание и сборы. Детали уточните у администратора.'],
  ['Можно ли арендовать фотоаппарат?', 'Да, в студии есть аренда фотоаппарата. Стоимость и модель уточните при бронировании.'],
  ['Есть парковка?', 'Да, по отзывам гостей парковка бесплатная.'],
  ['Как попасть в студию?', `${b.addr}, ${b.floor}, от метро Молодёжная около 580 м. После брони администратор подскажет, как зайти.`],
  ['Можно прийти большой компанией?', 'Для встреч и праздников есть Welcome-зона и формат «Киновечер». Количество гостей уточните при брони.'],
  ['Как оплатить и нужна ли предоплата?', 'Условия оплаты и предоплаты уточните у администратора.'],
]
function FaqItem({ q, a, open, onClick, id }) {
  return (
    <div className={`rounded-[20px] border transition-colors ${open ? 'border-white/20 bg-white/[.05]' : 'border-white/10'}`}>
      <h3>
        <button type="button" onClick={onClick} aria-expanded={open} aria-controls={id} className="flex w-full items-center justify-between gap-4 p-5 text-left text-[18px] font-semibold md:px-6">
          {q}<motion.span animate={{ rotate: open ? 45 : 0 }} transition={SPR} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${open ? 'bg-[#ffb547] text-[#0f0e10]' : 'bg-white/[.06]'}`}><Plus size={18} /></motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden"><p className="px-5 pb-5 text-[16px] leading-[1.55] md:px-6" style={{ color: MUTE }}>{a}</p></motion.div>}
      </AnimatePresence>
    </div>
  )
}
function Faq() {
  const [o, setO] = useState(0)
  return (
    <section id="faq" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-8 lg:grid-cols-[400px_1fr]">
        <div>
          <h2 className={`${DISP} text-[clamp(44px,5.6vw,80px)] font-semibold leading-[0.92] tracking-[-0.055em]`}>Вопросы</h2>
          <p className="mt-4 text-[17px]" style={{ color: MUTE }}>Не нашли ответ? <a className="font-bold" style={{ color: AMBER }} href={'tel:' + tel(b.phone)}>{b.phone}</a></p>
        </div>
        <div className="space-y-2">{FAQ.map(([q, a], k) => <FaqItem key={q} id={'lfaq' + k} q={q} a={a} open={o === k} onClick={() => setO(o === k ? -1 : k)} />)}</div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const isoDay = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0)
  const [hall, setHall] = useState('')
  const [cam, setCam] = useState(false)
  const [date, setDate] = useState(() => isoDay(new Date(Date.now() + 864e5)))
  const [time, setTime] = useState('14:00')
  const [err, setErr] = useState('')
  const nameRef = useRef(null)
  useEffect(() => { if (step === 2) nameRef.current?.focus() }, [step])
  useEffect(() => {
    const h = e => { if (e.detail === 'cam') setCam(true); else setHall(e.detail); setStep(0); setErr('') }
    window.addEventListener('ls-pick', h); return () => window.removeEventListener('ls-pick', h)
  }, [])
  useEffect(() => { const H = HALLS.find(x => x.id === hall); bk.upd('svc', H ? H.t + (cam ? ' + фотоаппарат' : '') : '') }, [hall, cam])
  const next = e => {
    e.preventDefault()
    if (step === 0) { if (!hall) return setErr('Выберите зал'); setErr(''); return setStep(1) }
    if (step === 1) { if (!date) return setErr('Укажите дату'); setErr(''); return setStep(2) }
    bk.submit()
  }
  const times = START.filter(m => m <= 19.5 * 60).map(hm)
  return (
    <section id="book" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-5 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col rounded-[32px] border border-white/10 p-7 md:p-10" style={{ background: 'radial-gradient(90% 70% at 20% 0%, rgba(255,181,71,.25), transparent 70%)' }}>
          <h2 className={`${DISP} text-[clamp(44px,6vw,92px)] font-semibold leading-[0.9] tracking-[-0.055em]`}>Бронь зала</h2>
          <p className="mt-4 max-w-[420px] text-[17px] leading-[1.5]" style={{ color: MUTE }}>Три шага — администратор подтвердит слот и расскажет, как зайти. Или сразу:</p>
          <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto">
            {SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-[52px] w-[52px] place-items-center rounded-full border border-white/25 hover:bg-white/10"><s.Icon width={20} height={20} /></a>)}
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-[52px] items-center gap-2 rounded-full bg-[#ffb547] px-5 text-[16px] font-bold text-[#0f0e10]"><Phone size={17} />{b.phone}</a>
          </div>
        </div>
        <div className="rounded-[32px] bg-[#f4f1ea] p-6 text-[#0f0e10] md:p-9">
          {bk.s.sent ? (
            <div role="status" className="flex min-h-[360px] flex-col items-start justify-center">
              <CheckDraw className="text-[#b0701a]" />
              <h3 className={`${DISP} mt-5 text-[34px] font-semibold tracking-[-0.04em]`}>Заявка принята</h3>
              <p className="mt-3 max-w-[440px] text-[17px] text-[#0f0e10]/70">Администратор перезвонит и подтвердит бронь. В готовом сайте заявка сразу придёт в Telegram студии.</p>
              <button type="button" onClick={() => { bk.reset(); setStep(0); setHall(''); setCam(false) }} className="mt-6 text-[15px] font-bold text-[#b0701a] underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex items-center justify-between"><h3 className="text-[22px] font-bold">{['Какой зал?', 'Когда?', 'Куда перезвонить?'][step]}</h3><span className="text-[15px] text-[#0f0e10]/50">Шаг {step + 1} из 3</span></div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">{[0, 1, 2].map(k => <span key={k} className="h-1.5 overflow-hidden rounded-full bg-[#0f0e10]/10"><motion.span className="block h-full bg-[#0f0e10]" animate={{ width: step >= k ? '100%' : '0%' }} /></span>)}</div>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }} className="mt-6 min-h-[220px]">
                  {step === 0 && <fieldset><legend className="sr-only">Зал</legend>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">{HALLS.map(h => <button key={h.id} type="button" aria-pressed={hall === h.id} onClick={() => { setHall(h.id); setErr('') }} className={`flex min-h-[56px] items-center justify-between rounded-[16px] border-2 px-4 text-left text-[16px] font-bold ${hall === h.id ? 'border-[#0f0e10] bg-[#0f0e10] text-white' : 'border-[#0f0e10]/12 hover:border-[#0f0e10]/40'}`}><span>{h.t}<span className="block text-[13px] font-medium opacity-60">от {String(h.min).replace('.', ',')} ч</span></span>{hall === h.id && <Check size={18} />}</button>)}</div>
                    <label className="mt-4 flex min-h-[48px] cursor-pointer items-center gap-3 text-[16px] font-semibold"><input type="checkbox" checked={cam} onChange={e => setCam(e.target.checked)} className="h-5 w-5 accent-[#0f0e10]" />Нужна аренда фотоаппарата</label>
                  </fieldset>}
                  {step === 1 && <div className="space-y-5">
                    <label className="block"><span className="text-[15px] font-semibold text-[#0f0e10]/60">Дата</span>
                      <input type="date" value={date} min={isoDay(new Date())} onChange={e => setDate(e.target.value)} className="mt-1.5 h-14 w-full rounded-[16px] border-2 border-[#0f0e10]/15 bg-white px-4 text-[17px] outline-none focus:border-[#b0701a]" /></label>
                    <label className="block"><span className="text-[15px] font-semibold text-[#0f0e10]/60">Начало</span>
                      <select value={time} onChange={e => setTime(e.target.value)} className="mt-1.5 h-14 w-full rounded-[16px] border-2 border-[#0f0e10]/15 bg-white px-4 text-[17px] outline-none focus:border-[#b0701a]">{times.map(t => <option key={t}>{t}</option>)}</select></label>
                  </div>}
                  {step === 2 && <div className="space-y-4">
                    <label className="block"><span className="text-[15px] font-semibold">Имя</span>
                      <input ref={nameRef} value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className="mt-1.5 h-14 w-full rounded-[16px] border-2 border-[#0f0e10]/15 bg-white px-4 text-[17px] outline-none focus:border-[#b0701a]" /></label>
                    <label className="block"><span className="text-[15px] font-semibold">Телефон *</span>
                      <input value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby="l-perr"
                        className={`mt-1.5 h-14 w-full rounded-[16px] border-2 bg-white px-4 text-[17px] outline-none focus:border-[#b0701a] ${bk.s.err ? 'border-[#c0392b]' : 'border-[#0f0e10]/15'}`} /></label>
                    {bk.s.err && <p id="l-perr" className="text-[15px] font-semibold text-[#c0392b]">Проверьте номер: нужно 12 цифр с кодом +375.</p>}
                    <p className="text-[14px] text-[#0f0e10]/55">{bk.s.svc} · {date.split('-').reverse().join('.')} · с {time}</p>
                  </div>}
                </motion.div>
              </AnimatePresence>
              {err && <p role="alert" className="text-[15px] font-semibold text-[#c0392b]">{err}</p>}
              <div className="mt-6 flex items-center justify-between gap-3">
                {step ? <button type="button" onClick={() => setStep(step - 1)} className="h-12 px-2 text-[15px] font-bold">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-14 items-center gap-2 rounded-full bg-[#0f0e10] px-6 text-[17px] font-bold text-white disabled:opacity-60">{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Отправить'} <ArrowRight size={18} /></button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

/* ---------------- contacts ---------------- */
function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-5 lg:grid-cols-[420px_1fr]">
        <div className="rounded-[30px] border border-white/10 bg-white/[.03] p-7 md:p-9">
          <h2 className={`${DISP} text-[clamp(36px,3.8vw,56px)] font-semibold tracking-[-0.05em]`}>Контакты</h2>
          <dl className="mt-7 space-y-5 text-[17px]">
            <div><dt className={`${MONO} text-[12px] uppercase tracking-[0.08em]`} style={{ color: MUTE }}>Адрес</dt><dd className="mt-1 font-semibold">{b.city}, {b.addr}, {b.floor}</dd><dd className="text-[15px]" style={{ color: MUTE }}>{b.metro} · бесплатная парковка</dd></div>
            <div><dt className={`${MONO} text-[12px] uppercase tracking-[0.08em]`} style={{ color: MUTE }}>Телефон</dt><dd className="mt-1"><a href={'tel:' + tel(b.phone)} className="text-[24px] font-bold" style={{ color: AMBER }}>{b.phone}</a></dd></div>
            <div><dt className={`${MONO} text-[12px] uppercase tracking-[0.08em]`} style={{ color: MUTE }}>Часы</dt><dd className="mt-1">До 21:00 — точный график уточняйте по телефону</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">{SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-12 w-12 place-items-center rounded-full bg-[#f4f1ea] text-[#0f0e10] hover:bg-[#ffb547]"><s.Icon width={20} height={20} /></a>)}</div>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href="#book" className="inline-flex h-12 items-center gap-1.5 rounded-full bg-[#ffb547] px-5 text-[15px] font-bold text-[#0f0e10]">Забронировать <ArrowRight size={16} /></a>
            <a href={`https://yandex.by/maps/?rtext=~${encodeURIComponent('Минск, ' + b.addr)}`} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-full border border-white/25 px-5 text-[15px] font-bold">Маршрут <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[30px] md:h-auto md:min-h-[480px]"><MapFrame oid={b.oid} dark /></div>
      </div>
    </section>
  )
}

function App() {
  useSmooth()
  const active = useSpy(['halls', 'calc', 'how', 'reviews', 'bot', 'faq', 'book', 'contact'])
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-x-clip font-['Inter_Tight',sans-serif]" style={{ background: BG, color: FG }}>
        <Ribbon name={b.name} bg={AMBER} fg={BG} />
        <Header active={active} />
        <main>
          <Hero />
          <Halls />
          <Calc />
          <How />
          <Reviews />
          <Bot />
          <Faq />
          <Book />
          <Contact />
        </main>
        <footer className="px-4 pb-10 md:px-8">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-[15px]" style={{ color: MUTE }}>
            <span>© 2026 {b.name} · Концепт сайта — Артём</span>
            <span>{b.city}, {b.addr} · <a href={'tel:' + tel(b.phone)}>{b.phone}</a></span>
          </div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#0f0e10]/95 backdrop-blur border-t border-white/10" callCls="rounded-full border border-white/30 text-[16px] text-[#f4f1ea]" bookCls="rounded-full bg-[#ffb547] text-[#0f0e10] text-[16px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
