import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence, MotionConfig } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, MapPin, Clock, Star, Plus, Minus, Scissors, Baby, Zap, Bell, CalendarPlus, Send, Check } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, LineReveal, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, useIsMobile, IG, TG } from '../lib/kit'

const TimeScene = lazy(() => import('./thetime3d'))

const b = {
  name: 'The Time', addr: 'просп. Независимости, 3/2', where: 'нижний уровень, справа от KFC', district: 'центр, пл. Независимости', city: 'Минск',
  phone: '+375 33 654-54-54', tg: 'https://t.me/+375336545454', viber: 'viber://chat?number=%2B375336545454', ig: 'https://instagram.com/barbershop_the_time',
  rating: '5,0', marks: 267, reviews: 96, oid: '32156364676', slug: 'thetime',
}
const BG = '#0e0d0b', PANEL = '#171513', LINE = 'rgba(239,231,216,.12)', CREAM = '#efe7d8', BRASS = '#c9a467', RED = '#d2453a'
const DISP = "font-['Big_Shoulders_Display',sans-serif]", BODY = "font-['Manrope',sans-serif]"
const go = id => { const el = document.querySelector(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { offset: -70 }) : el.scrollIntoView({ behavior: 'smooth' }) }
const pick = (svc, extra = {}) => { window.dispatchEvent(new CustomEvent('tt-pick', { detail: { svc, ...extra } })); go('#book') }
const pad = n => String(n).padStart(2, '0')

function minskNow() { const d = new Date(); return new Date(d.getTime() + d.getTimezoneOffset() * 60000 + 3 * 3600000) }
function useNow(ms = 1000) {
  const [n, set] = useState(minskNow)
  useEffect(() => { const id = setInterval(() => set(minskNow()), ms); return () => clearInterval(id) }, [ms])
  return n
}

/* flip digit for kinetic clock text */
function Digit({ v }) {
  return (
    <span className="relative inline-block w-[0.62em] overflow-hidden text-center align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={v} initial={{ y: '-100%' }} animate={{ y: '0%' }} exit={{ y: '100%' }} transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }} className="inline-block">{v}</motion.span>
      </AnimatePresence>
    </span>
  )
}
function LiveTime({ className = '' }) {
  const n = useNow()
  const s = pad(n.getHours()) + ':' + pad(n.getMinutes()) + ':' + pad(n.getSeconds())
  return <span className={'tabular-nums ' + className} aria-label={'Сейчас в Минске ' + s.slice(0, 5)}>{[...s].map((c, i) => c === ':' ? <span key={i} className="opacity-50">:</span> : <Digit key={i} v={c} />)}</span>
}

/* ---------------- hero (pinned clock) ---------------- */
const CH = [
  { k: 'Стрижка', t: 'Форму подберём вместе', d: 'Барбер посмотрит на тип волос и черты лица и предложит форму — без спешки.' },
  { k: 'Борода', t: 'Борода в одну линию со стрижкой', d: 'Стрижка и оформление бороды за один визит — чтобы всё смотрелось цельно.' },
  { k: 'Дети', t: 'С детьми — спокойно', d: 'В отзывах пишут, что с детьми комфортно. Детские стрижки — по записи или по звонку.' },
]
const R = [[0.3, 0.5], [0.55, 0.74], [0.79, 0.98]]
function Chapter({ p, i, c }) {
  const [a, z] = R[i]
  const o = useTransform(p, [a - 0.05, a, z - 0.02, z + 0.02], [0, 1, 1, 0])
  const y = useTransform(p, [a - 0.05, a, z - 0.02, z + 0.02], [30, 0, 0, -20])
  return (
    <motion.div style={{ opacity: o, y }} className="pointer-events-none absolute inset-0 flex flex-col justify-center">
      <p className="text-[14px] font-bold uppercase tracking-[.22em]" style={{ color: BRASS }}>0{i + 1} — {c.k}</p>
      <h2 className={`${DISP} mt-4 text-[clamp(44px,4.8vw,78px)] font-extrabold uppercase leading-[.9]`}>{c.t}</h2>
      <p className="mt-6 max-w-[440px] text-[19px] leading-relaxed text-[#efe7d8]/75">{c.d}</p>
    </motion.div>
  )
}
function HeroText() {
  return (
    <>
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] font-bold uppercase tracking-[.18em] text-[#efe7d8]/70">
        <span style={{ color: BRASS }}>Барбершоп</span><span aria-hidden="true">·</span><span>{b.addr}</span>
      </p>
      <h1 className={`${DISP} mt-5 text-[clamp(60px,7.6vw,124px)] font-black uppercase leading-[.84] tracking-[-0.01em]`}>
        <LineReveal delay={0.05}>Время</LineReveal>
        <LineReveal delay={0.14}><span style={{ color: BRASS }}>стричься</span></LineReveal>
      </h1>
      <p className="mt-6 max-w-[500px] text-[19px] leading-relaxed text-[#efe7d8]/80">Мужские и детские стрижки, борода. В центре Минска — нижний уровень у пл. Независимости, справа от KFC.</p>
      <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-6 inline-flex flex-wrap items-center gap-2 text-[17px] font-bold hover:underline">
        <span className="flex gap-0.5" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={17} fill={BRASS} stroke={BRASS} />)}</span>
        {b.rating} · {b.marks} оценок, {b.reviews} отзывов на Яндекс Картах
      </a>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href="#book" className="inline-flex h-16 items-center justify-center gap-2 rounded-full px-9 text-[19px] font-extrabold text-[#0e0d0b] hover:brightness-110" style={{ background: BRASS }}>Записаться <ArrowRight size={20} /></a>
        <a href={'tel:' + tel(b.phone)} className="inline-flex h-16 items-center justify-center gap-3 rounded-full border border-[#efe7d8]/25 px-8 text-[19px] font-bold hover:bg-[#efe7d8] hover:text-[#0e0d0b]"><Phone size={20} />{b.phone}</a>
      </div>
    </>
  )
}
function ClockLite() {
  const n = useNow()
  const m = n.getMinutes() + n.getSeconds() / 60, h = (n.getHours() % 12) + m / 60
  return (
    <svg viewBox="-110 -110 220 220" className="h-full w-full" aria-hidden="true">
      <circle r="100" fill="#1b1916" stroke={BRASS} strokeWidth="4" />
      {Array.from({ length: 60 }, (_, i) => <line key={i} x1="0" y1={i % 5 ? -88 : -80} x2="0" y2="-94" stroke={i % 5 ? '#8c867c' : BRASS} strokeWidth={i % 5 ? 1 : 3} transform={`rotate(${i * 6})`} />)}
      <path d="M-4 10 L4 10 L6 -44 Q2 -56 -3 -54 Z" fill={CREAM} transform={`rotate(${h * 30})`} />
      <path d="M-2.5 10 L2.5 10 L1 -80 Z" fill={BRASS} transform={`rotate(${m * 6})`} />
      <circle r="5" fill={BRASS} />
    </svg>
  )
}
function Hero({ lite }) {
  const ref = useRef(null)
  const mob = useIsMobile()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const sp = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.4 })
  const near = useInView(ref, { margin: '200px 0px' })
  const o = useTransform(sp, [0, 0.2], [1, 0]), y = useTransform(sp, [0, 0.2], [0, -40])
  const pe = useTransform(sp, v => (v < 0.15 ? 'auto' : 'none'))
  const clockX = useTransform(sp, [0, 0.25], ['0%', '-4%'])
  if (mob) return (
    <section ref={ref} id="top" className="relative overflow-hidden px-5 pb-12 pt-8">
      <HeroText />
      <div className="relative mx-auto mt-10 aspect-square w-full max-w-[360px]">
        {lite ? <ClockLite /> : near && <Suspense fallback={<ClockLite />}><TimeScene progress={sp} active={near} mob /></Suspense>}
      </div>
      <p className="mt-2 text-center text-[15px] font-semibold text-[#efe7d8]/60">Сейчас в Минске <LiveTime className={`${DISP} text-[22px] font-bold text-[#efe7d8]`} /></p>
    </section>
  )
  return (
    <section ref={ref} id="top" className="relative h-[260vh]">
      <div className="sticky top-[72px] h-[calc(100svh-72px)] overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(45% 60% at 72% 50%, #2a231a 0%, #0e0d0b 70%)' }} />
        <motion.div style={{ x: clockX }} className="absolute inset-y-0 right-[-2%] w-[54%]">
          {lite ? <div className="absolute inset-[12%]"><ClockLite /></div> : near && <Suspense fallback={null}><TimeScene progress={sp} active={near} /></Suspense>}
        </motion.div>
        <div className="relative mx-auto flex h-full max-w-[1320px] flex-col px-10">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 w-[min(560px,45%)]">
              <motion.div style={{ opacity: o, y, pointerEvents: pe }} className="flex h-full flex-col justify-center">
                <HeroText />
                <a href="#services" className="mt-6 w-fit text-[16px] font-semibold text-[#efe7d8]/65 underline decoration-[#c9a467] decoration-2 underline-offset-4 hover:text-[#efe7d8]">Пропустить → к услугам</a>
              </motion.div>
              {CH.map((c, i) => <Chapter key={c.k} p={sp} i={i} c={c} />)}
            </div>
          </div>
          <div className="flex items-end justify-between border-t py-5" style={{ borderColor: LINE }}>
            <p className="text-[15px] font-semibold text-[#efe7d8]/60">Сейчас в Минске <LiveTime className={`${DISP} ml-2 text-[26px] font-bold text-[#efe7d8]`} /></p>
            <p className="text-[15px] font-semibold text-[#efe7d8]/60">Работаем до 22:00 · листайте — стрелки бегут вперёд</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
const SVC = [
  { t: 'Мужская стрижка', d: 'Консультация по форме, стрижка, мытьё и укладка.', p: 'от 40 BYN', I: Scissors },
  { t: 'Стрижка + борода', d: 'Стрижка и оформление бороды за один визит.', p: 'от 60 BYN', I: Scissors },
  { t: 'Оформление бороды', d: 'Форма, контуры, длина — под вашу стрижку.', p: 'цена — уточняйте', I: Scissors },
  { t: 'Детская стрижка', d: 'Спокойно и без спешки — с детьми здесь комфортно.', p: 'цена — уточняйте', I: Baby },
  { t: 'Срочно, сегодня', d: 'Позвоните — подскажем ближайшее окно. Часто берут без долгого ожидания.', p: 'по звонку', I: Zap },
]
function Services() {
  return (
    <section id="services" className="px-5 py-24 md:px-10 md:py-32" style={{ background: BG }}>
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-[14px] font-bold uppercase tracking-[.22em]" style={{ color: BRASS }}>Услуги</p>
            <h2 className={`${DISP} mt-3 text-[clamp(48px,7vw,110px)] font-extrabold uppercase leading-[.88]`}>Что делаем</h2>
          </div>
          <p className="max-w-[420px] text-[17px] leading-relaxed text-[#efe7d8]/65">Цены — по прайсу на Яндекс Картах (давно не обновлялся), у топ-барбера чуть выше. Точную стоимость назовём при записи.</p>
        </div>
        <ul className="mt-14 border-t" style={{ borderColor: LINE }}>
          {SVC.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.04} className="group grid grid-cols-[40px_1fr] items-center gap-x-5 gap-y-3 border-b py-7 md:grid-cols-[60px_1.1fr_1fr_auto_auto] md:gap-x-8" style={{ borderColor: LINE }}>
              <span className={`${DISP} text-[26px] font-bold text-[#efe7d8]/35 transition-colors group-hover:text-[#c9a467]`}>{pad(i + 1)}</span>
              <h3 className={`${DISP} text-[clamp(30px,3.2vw,46px)] font-bold uppercase leading-none`}>{s.t}</h3>
              <p className="col-span-2 text-[17px] leading-relaxed text-[#efe7d8]/70 md:col-span-1">{s.d}</p>
              <p className="col-span-2 text-[17px] font-bold md:col-span-1 md:text-right" style={{ color: BRASS }}>{s.p}</p>
              <button type="button" onClick={() => pick(s.t)} className="col-span-2 inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#efe7d8]/25 px-6 text-[16px] font-bold transition-colors hover:border-[#c9a467] hover:bg-[#c9a467] hover:text-[#0e0d0b] md:col-span-1">Записаться <ArrowRight size={16} /></button>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- barbers + proof ---------------- */
function Proof() {
  return (
    <section id="reviews" className="px-5 py-24 md:px-10 md:py-32" style={{ background: CREAM, color: BG }}>
      <div className="mx-auto max-w-[1240px]">
        <p className="text-[14px] font-bold uppercase tracking-[.22em] text-[#8a6a35]">Отзывы</p>
        <h2 className={`${DISP} mt-3 max-w-[900px] text-[clamp(44px,6vw,96px)] font-extrabold uppercase leading-[.88]`}>Пять звёзд — по {b.marks} оценкам</h2>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          <Reveal className="flex flex-col justify-between rounded-[28px] p-8 md:row-span-2" style={{ background: BG, color: CREAM }}>
            <p className="text-[16px] font-semibold text-[#efe7d8]/60">Яндекс Карты</p>
            <div>
              <p className={`${DISP} text-[clamp(120px,14vw,200px)] font-black leading-[.8]`} style={{ color: BRASS }}>{b.rating}</p>
              <p className="mt-4 text-[19px]">{b.marks} оценок · {b.reviews} отзывов</p>
            </div>
            <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-8 inline-flex h-14 w-fit items-center gap-2 rounded-full border border-[#efe7d8]/30 px-6 text-[17px] font-bold hover:bg-[#efe7d8] hover:text-[#0e0d0b]">Читать отзывы <ArrowUpRight size={18} /></a>
          </Reveal>
          {[
            ['Евгений', 'Его чаще всего называют в отзывах: помогает подобрать форму стрижки и бороды.'],
            ['Георгий', 'Тоже упоминается по имени — за внимательный подход к форме.'],
          ].map(([n, d], i) => (
            <Reveal key={n} delay={0.05 + i * 0.05} className="rounded-[28px] border border-black/10 bg-white/60 p-8">
              <p className="text-[14px] font-bold uppercase tracking-[.2em] text-[#8a6a35]">Барбер из отзывов</p>
              <h3 className={`${DISP} mt-3 text-[54px] font-extrabold uppercase leading-none`}>{n}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-black/70">{d}</p>
              <button type="button" onClick={() => pick('Мужская стрижка', { master: n })} className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[#0e0d0b] px-6 text-[16px] font-bold text-[#efe7d8] hover:bg-[#2a231a]">Записаться к {n === 'Евгений' ? 'Евгению' : 'Георгию'} <ArrowRight size={16} /></button>
            </Reveal>
          ))}
          <Reveal delay={0.15} className="rounded-[28px] border border-black/10 bg-white/60 p-8 md:col-span-2">
            <p className="text-[14px] font-bold uppercase tracking-[.2em] text-[#8a6a35]">О чём пишут чаще всего</p>
            <ul className="mt-4 grid gap-3 text-[17px] leading-relaxed sm:grid-cols-3">
              {['Дружелюбная атмосфера — 100% положительных упоминаний', 'С детьми комфортно — приходят семьями', 'Срочно взяли без долгого ожидания'].map(t => <li key={t} className="flex gap-2"><Check size={20} className="mt-0.5 shrink-0 text-[#8a6a35]" />{t}</li>)}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- haircut timer (useful feature) ---------------- */
const STYLES = [
  { k: 'fade', t: 'Фейд / очень коротко', days: 14, d: 'Короткие виски отрастают быстрее всего — переход теряется за 2–3 недели.' },
  { k: 'short', t: 'Короткая классика', days: 21, d: 'Форма держится около 3–4 недель, потом поплывёт контур у ушей и шеи.' },
  { k: 'mid', t: 'Средняя длина', days: 35, d: 'Хватает на 4–6 недель — дальше волосы начинают терять форму.' },
  { k: 'beard', t: 'Борода', days: 10, d: 'Контуры бороды обычно освежают раз в 1–2 недели.' },
]
const fmt = d => d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })
const isoDay = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
function icsFor(date, title) {
  const s = date.getFullYear() + pad(date.getMonth() + 1) + pad(date.getDate())
  const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//thetime//ru', 'BEGIN:VEVENT', 'UID:' + Date.now() + '@thetime', 'DTSTART;VALUE=DATE:' + s, 'SUMMARY:' + title, 'DESCRIPTION:Записаться: ' + b.phone, 'LOCATION:' + b.city + ', ' + b.addr, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')
  return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(txt)
}
function Ring({ frac }) {
  const C = 2 * Math.PI * 88
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90" aria-hidden="true">
      <circle cx="100" cy="100" r="88" fill="none" stroke="rgba(239,231,216,.1)" strokeWidth="10" />
      <motion.circle cx="100" cy="100" r="88" fill="none" stroke={frac >= 1 ? RED : BRASS} strokeWidth="10" strokeLinecap="round" strokeDasharray={C} animate={{ strokeDashoffset: C * (1 - Math.min(1, frac)) }} transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }} />
    </svg>
  )
}
function Timer() {
  const today = minskNow(); today.setHours(0, 0, 0, 0)
  const def = new Date(today); def.setDate(def.getDate() - 12)
  const [st, setSt] = useState(STYLES[1]), [last, setLast] = useState(isoDay(def))
  const lastD = new Date(last + 'T00:00:00')
  const passed = Math.max(0, Math.round((today - lastD) / 864e5))
  const next = new Date(lastD); next.setDate(next.getDate() + st.days)
  const left = Math.round((next - today) / 864e5)
  return (
    <section id="timer" className="px-5 py-24 md:px-10 md:py-32" style={{ background: '#13110f' }}>
      <div className="mx-auto max-w-[1240px]">
        <p className="text-[14px] font-bold uppercase tracking-[.22em]" style={{ color: BRASS }}>Таймер стрижки</p>
        <div className="mt-3 grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <h2 className={`${DISP} text-[clamp(44px,6vw,96px)] font-extrabold uppercase leading-[.88]`}>Когда снова к барберу?</h2>
          <p className="text-[17px] leading-relaxed text-[#efe7d8]/65">Выберите стрижку и дату последнего визита — покажем, когда форма начнёт теряться, и поставим напоминание в календарь.</p>
        </div>
        <div className="mt-12 grid gap-6 rounded-[32px] border p-6 md:p-10 lg:grid-cols-[1fr_380px]" style={{ borderColor: LINE, background: PANEL }}>
          <div>
            <p className="text-[16px] font-bold">Ваша стрижка</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2" role="group" aria-label="Тип стрижки">
              {STYLES.map(s => (
                <button key={s.k} type="button" aria-pressed={st.k === s.k} onClick={() => setSt(s)} className={`min-h-[60px] rounded-2xl border px-5 py-3 text-left text-[17px] font-bold transition-colors ${st.k === s.k ? 'border-[#c9a467] bg-[#c9a467] text-[#0e0d0b]' : 'border-[#efe7d8]/15 hover:border-[#efe7d8]/50'}`}>{s.t}</button>
              ))}
            </div>
            <label htmlFor="tt-last" className="mt-7 block text-[16px] font-bold">Последний раз стриглись</label>
            <input id="tt-last" type="date" value={last} max={isoDay(today)} onChange={e => e.target.value && setLast(e.target.value)} className="mt-3 h-16 w-full rounded-2xl border border-[#efe7d8]/15 bg-transparent px-5 text-[18px] text-[#efe7d8] outline-none [color-scheme:dark] focus:border-[#c9a467] sm:w-[280px]" />
            <p className="mt-7 max-w-[520px] text-[17px] leading-relaxed text-[#efe7d8]/70">{st.d} Это общий ориентир — у всех волосы растут по-разному, барбер подскажет точнее.</p>
          </div>
          <div className="flex flex-col items-center rounded-[24px] p-6 text-center" style={{ background: BG }}>
            <div className="relative h-[200px] w-[200px]">
              <Ring frac={passed / st.days} />
              <div className="absolute inset-0 grid place-content-center">
                <p className={`${DISP} text-[64px] font-black leading-none`} style={{ color: left <= 0 ? RED : CREAM }}>{left <= 0 ? 'пора' : left}</p>
                <p className="mt-1 text-[15px] font-semibold text-[#efe7d8]/60">{left <= 0 ? 'форма уже уходит' : left === 1 ? 'день до стрижки' : left < 5 ? 'дня до стрижки' : 'дней до стрижки'}</p>
              </div>
            </div>
            <p className="mt-4 text-[17px]">Следующая стрижка: <b>{left <= 0 ? 'на этой неделе' : fmt(next)}</b></p>
            <button type="button" onClick={() => pick(st.k === 'beard' ? 'Оформление бороды' : 'Мужская стрижка', { day: left <= 1 ? 'Сегодня' : 'Другой день' })} className="mt-5 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full text-[17px] font-extrabold text-[#0e0d0b]" style={{ background: BRASS }}>Записаться <ArrowRight size={18} /></button>
            <a href={icsFor(left <= 0 ? today : next, 'Стрижка в The Time')} download="thetime-strizhka.ics" className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#efe7d8]/25 text-[16px] font-bold hover:bg-[#efe7d8] hover:text-[#0e0d0b]"><CalendarPlus size={18} />Напомнить в календаре</a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const HOW = [
  { t: 'Выбираете время', d: 'На сайте, в Telegram-боте или звонком. Можно к конкретному барберу.' },
  { t: 'Находите нас', d: 'Пл. Независимости, нижний уровень, справа от KFC.' },
  { t: 'Обсуждаете форму', d: 'Барбер предложит варианты стрижки и бороды под вас.' },
  { t: 'Уходите с формой', d: 'И советом, как укладывать дома и когда приходить снова.' },
]
function How() {
  return (
    <section id="how" className="px-5 py-24 md:px-10 md:py-32" style={{ background: BG }}>
      <div className="mx-auto max-w-[1240px]">
        <p className="text-[14px] font-bold uppercase tracking-[.22em]" style={{ color: BRASS }}>Как это работает</p>
        <h2 className={`${DISP} mt-3 text-[clamp(44px,6vw,96px)] font-extrabold uppercase leading-[.88]`}>Визит по часовой</h2>
        <ol className="mt-14 grid gap-4 md:grid-cols-4">
          {HOW.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.06} className="relative rounded-[28px] border p-7" style={{ borderColor: LINE, background: PANEL }}>
              <svg viewBox="-20 -20 40 40" className="h-12 w-12" aria-hidden="true"><circle r="18" fill="none" stroke={LINE} strokeWidth="2" /><path d={`M0 0 L0 -16`} stroke={BRASS} strokeWidth="3" strokeLinecap="round" transform={`rotate(${(i + 1) * 90})`} /><circle r="2.5" fill={BRASS} /></svg>
              <p className={`${DISP} mt-6 text-[18px] font-bold uppercase tracking-[.1em] text-[#efe7d8]/50`}>Шаг {i + 1}</p>
              <h3 className="mt-1 text-[22px] font-extrabold">{s.t}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-[#efe7d8]/70">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- telegram bot ---------------- */
function Bot() {
  return (
    <section id="bot" className="px-5 pb-24 md:px-10 md:pb-32" style={{ background: BG }}>
      <Reveal className="mx-auto grid max-w-[1240px] items-center gap-8 overflow-hidden rounded-[32px] p-8 md:grid-cols-[1.3fr_0.7fr] md:p-12" style={{ background: 'linear-gradient(120deg, #2a231a, #171513 60%)', border: `1px solid ${LINE}` }}>
        <div>
          <p className="flex items-center gap-2 text-[14px] font-bold uppercase tracking-[.22em]" style={{ color: BRASS }}><Send size={16} />Запись через Telegram-бот</p>
          <h2 className={`${DISP} mt-3 text-[clamp(40px,5vw,72px)] font-extrabold uppercase leading-[.9]`}>Три касания — и вы записаны</h2>
          <p className="mt-5 max-w-[560px] text-[18px] leading-relaxed text-[#efe7d8]/75">Услуга, барбер, время — в боте за три касания. За 2 часа до визита придёт напоминание, а барбершоп сразу получит запись в Telegram.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`/portfolio/bot/?b=${b.slug}`} className="inline-flex h-14 items-center gap-2 rounded-full px-7 text-[17px] font-extrabold text-[#0e0d0b]" style={{ background: BRASS }}><TG width="20" height="20" />Посмотреть бота</a>
          </div>
        </div>
        <ul className="space-y-3">
          {[['1', 'Выбрали услугу и барбера'], ['2', 'Нажали на свободное время'], ['3', 'Подтвердили — готово']].map(([n, t]) => (
            <li key={n} className="flex items-center gap-4 rounded-2xl bg-black/30 px-5 py-4 text-[17px] font-semibold"><span className={`${DISP} grid h-10 w-10 place-items-center rounded-full text-[20px] font-bold text-[#0e0d0b]`} style={{ background: BRASS }}>{n}</span>{t}</li>
          ))}
          <li className="flex items-center gap-4 rounded-2xl border border-[#c9a467]/40 px-5 py-4 text-[17px] font-semibold"><Bell size={22} style={{ color: BRASS }} />Напоминание за 2 часа</li>
        </ul>
      </Reveal>
    </section>
  )
}

/* ---------------- booking ---------------- */
const B_SVC = ['Мужская стрижка', 'Стрижка + борода', 'Оформление бороды', 'Детская стрижка']
const MASTERS = ['Любой свободный', 'Евгений', 'Георгий']
const DAYS = ['Сегодня', 'Завтра', 'Другой день']
const HOURS = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]
function Chip({ on, onClick, children, className = '' }) {
  return <button type="button" aria-pressed={!!on} onClick={onClick} className={`min-h-[56px] rounded-2xl border px-4 py-3 text-left text-[17px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a467] ${on ? 'border-[#c9a467] bg-[#c9a467] text-[#0e0d0b]' : 'border-[#efe7d8]/15 hover:border-[#efe7d8]/50'} ${className}`}>{children}</button>
}
function Dial({ hour, setHour }) {
  const ang = hour ? ((hour % 12) / 12) * 360 : 0
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[320px]">
      <svg viewBox="-110 -110 220 220" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle r="104" fill={BG} stroke={LINE} strokeWidth="2" />
        {Array.from({ length: 60 }, (_, i) => <line key={i} x1="0" y1={i % 5 ? -98 : -94} x2="0" y2="-102" stroke={i % 5 ? 'rgba(239,231,216,.2)' : BRASS} strokeWidth={i % 5 ? 1 : 2} transform={`rotate(${i * 6})`} />)}
        <motion.g animate={{ rotate: ang }} transition={{ type: 'spring', stiffness: 120, damping: 14 }}>
          {hour && <path d="M-4 8 L4 8 L1.5 -56 Q0 -62 -1.5 -56 Z" fill={BRASS} />}
        </motion.g>
        <circle r="6" fill={BRASS} />
      </svg>
      {HOURS.map(h => {
        const a = ((h % 12) / 12) * Math.PI * 2, r = 37
        return (
          <button key={h} type="button" aria-pressed={hour === h} aria-label={h + ':00'} onClick={() => setHour(h)}
            className={`${DISP} absolute grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[20px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c9a467] ${hour === h ? 'bg-[#c9a467] text-[#0e0d0b]' : 'hover:bg-[#efe7d8]/10'}`}
            style={{ left: `${50 + Math.sin(a) * r}%`, top: `${50 - Math.cos(a) * r}%` }}>{h}</button>
        )
      })}
    </div>
  )
}
const inputCls = 'mt-2 h-16 w-full rounded-2xl border bg-transparent px-5 text-[18px] text-[#efe7d8] outline-none placeholder:text-[#efe7d8]/35 focus:border-[#c9a467]'
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0), [master, setMaster] = useState(MASTERS[0]), [day, setDay] = useState(''), [hour, setHour] = useState(0), [err, setErr] = useState('')
  const head = useRef(null)
  useEffect(() => { if (step) head.current?.focus() }, [step])
  useEffect(() => {
    const h = e => { const d = e.detail; if (d.svc) bk.upd('svc', d.svc); if (d.master) setMaster(d.master); if (d.day) setDay(d.day); setStep(0); setErr('') }
    window.addEventListener('tt-pick', h); return () => window.removeEventListener('tt-pick', h)
  }, [])
  const next = e => {
    e.preventDefault()
    if (step === 0 && !bk.s.svc) return setErr('Выберите услугу')
    if (step === 1 && !day) return setErr('Выберите день')
    if (step === 1 && !hour) return setErr('Нажмите на удобный час на циферблате')
    setErr('')
    if (step < 2) setStep(step + 1); else bk.submit()
  }
  const titles = ['Услуга и барбер', 'День и время', 'Ваш телефон']
  return (
    <section id="book" className="px-5 py-24 md:px-10 md:py-32" style={{ background: '#13110f' }}>
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <p className="text-[14px] font-bold uppercase tracking-[.22em]" style={{ color: BRASS }}>Запись</p>
          <h2 className={`${DISP} mt-3 text-[clamp(44px,6vw,92px)] font-extrabold uppercase leading-[.88]`}>Поставьте стрелку на своё время</h2>
          <p className="mt-6 max-w-[420px] text-[18px] leading-relaxed text-[#efe7d8]/70">Три шага. Барбер подтвердит время сообщением или звонком. Срочно? Просто позвоните:</p>
          <a href={'tel:' + tel(b.phone)} className="mt-8 flex items-center gap-5 rounded-[24px] border p-6 transition-colors hover:border-[#c9a467]" style={{ borderColor: LINE, background: PANEL }}>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full text-[#0e0d0b]" style={{ background: BRASS }}><Phone size={24} /></span>
            <span><span className="block text-[15px] font-semibold text-[#efe7d8]/60">Позвонить в барбершоп</span><span className="block text-[24px] font-extrabold">{b.phone}</span></span>
          </a>
        </div>
        <div className="rounded-[32px] border p-6 md:p-10" style={{ borderColor: LINE, background: PANEL }}>
          {bk.s.sent ? (
            <div className="py-10 text-center" role="status">
              <CheckDraw className="mx-auto text-[#c9a467]" size={84} />
              <p className={`${DISP} mt-6 text-[44px] font-extrabold uppercase leading-none`}>Заявка принята</p>
              <p className="mx-auto mt-4 max-w-[440px] text-[18px] leading-relaxed text-[#efe7d8]/75">{bk.s.svc} · {day}, {hour}:00 · {master}. Барбер подтвердит время. В готовом сайте заявка сразу придёт вам в Telegram.</p>
              <button type="button" onClick={() => { bk.reset(); setStep(0); setDay(''); setHour(0); setMaster(MASTERS[0]) }} className="mt-8 h-12 text-[17px] font-bold underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex gap-2" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} className="h-1 flex-1 rounded-full" style={{ background: i <= step ? BRASS : 'rgba(239,231,216,.12)' }} />)}</div>
              <p className="mt-4 text-[15px] font-semibold text-[#efe7d8]/60">Шаг {step + 1} из 3</p>
              <h3 ref={head} tabIndex={-1} className={`${DISP} mb-6 mt-1 text-[34px] font-extrabold uppercase outline-none`}>{titles[step]}</h3>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.2 }}>
                  {step === 0 && (<>
                    <div className="grid gap-2 sm:grid-cols-2">{B_SVC.map(s => <Chip key={s} on={bk.s.svc === s} onClick={() => { bk.upd('svc', s); setErr('') }}>{s}</Chip>)}</div>
                    <p className="mt-6 text-[16px] font-bold">Барбер</p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">{MASTERS.map(m => <Chip key={m} on={master === m} onClick={() => setMaster(m)}>{m}</Chip>)}</div>
                  </>)}
                  {step === 1 && (<div className="grid items-center gap-6 md:grid-cols-[0.8fr_1.2fr]">
                    <div className="grid gap-2">{DAYS.map(d => <Chip key={d} on={day === d} onClick={() => { setDay(d); setErr('') }}>{d}</Chip>)}
                      <p className="mt-2 text-[15px] leading-relaxed text-[#efe7d8]/55">Работаем до 22:00. Если час занят — барбер предложит ближайший.</p></div>
                    <Dial hour={hour} setHour={h => { setHour(h); setErr('') }} />
                  </div>)}
                  {step === 2 && (<div className="space-y-5">
                    <div><label htmlFor="tt-name" className="text-[16px] font-bold">Имя</label>
                      <input id="tt-name" value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className={inputCls + ' border-[#efe7d8]/15'} /></div>
                    <div><label htmlFor="tt-phone" className="text-[16px] font-bold">Телефон</label>
                      <input id="tt-phone" value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby={bk.s.err ? 'tt-perr' : undefined} className={inputCls + (bk.s.err ? ' border-[#ff8a7a]' : ' border-[#efe7d8]/15')} /></div>
                    {bk.s.err && <p id="tt-perr" className="text-[16px] font-semibold text-[#ff8a7a]">Проверьте номер: 12 цифр, начиная с +375.</p>}
                    <p className="rounded-2xl bg-black/30 p-4 text-[16px] text-[#efe7d8]/85">{bk.s.svc} · {master} · {day}, {hour}:00</p>
                  </div>)}
                </motion.div>
              </AnimatePresence>
              {err && <p className="mt-4 text-[16px] font-semibold text-[#ff8a7a]" role="alert">{err}</p>}
              <div className="mt-8 flex items-center justify-between gap-4">
                {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="h-14 px-2 text-[17px] font-semibold text-[#efe7d8]/70 hover:text-[#efe7d8]">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-16 items-center gap-2 rounded-full px-9 text-[18px] font-extrabold text-[#0e0d0b] hover:brightness-110 disabled:opacity-60" style={{ background: BRASS }}>{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Записаться'} <ArrowRight size={19} /></button>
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
  ['Можно прийти без записи?', 'Иногда — да, часть клиентов приходит без записи. Но лучше позвонить заранее: так барбер точно будет свободен.'],
  ['Сколько длится стрижка?', 'Зависит от стрижки и длины волос. Точное время подскажет барбер при записи.'],
  ['Можно с ребёнком?', 'Да, детские стрижки делаем. В отзывах пишут, что с детьми здесь комфортно.'],
  ['Как вас найти?', 'Просп. Независимости, 3/2 — нижний уровень у площади Независимости, вход справа от KFC.'],
  ['Можно к конкретному барберу?', 'Да. Выберите барбера в форме записи или в Telegram-боте, либо скажите по телефону.'],
  ['Как оплатить?', 'Способы оплаты уточняйте по телефону или в сообщении.'],
]
function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="px-5 py-24 md:px-10 md:py-28" style={{ background: BG }}>
      <div className="mx-auto grid max-w-[1240px] gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-[14px] font-bold uppercase tracking-[.22em]" style={{ color: BRASS }}>Вопросы</p>
          <h2 className={`${DISP} mt-3 text-[clamp(44px,5vw,80px)] font-extrabold uppercase leading-[.88]`}>Частые вопросы</h2>
        </div>
        <div className="border-t" style={{ borderColor: LINE }}>
          {FAQ.map(([q, a], i) => (
            <div key={q} className="border-b" style={{ borderColor: LINE }}>
              <h3><button type="button" aria-expanded={open === i} aria-controls={'tf-' + i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-[72px] w-full items-center justify-between gap-4 py-4 text-left text-[19px] font-bold">
                {q}<span className="grid h-10 w-10 shrink-0 place-items-center rounded-full" style={{ background: open === i ? BRASS : 'rgba(239,231,216,.07)', color: open === i ? BG : CREAM }}>{open === i ? <Minus size={18} /> : <Plus size={18} />}</span>
              </button></h3>
              <AnimatePresence initial={false}>
                {open === i && <motion.div id={'tf-' + i} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><p className="pb-6 text-[17px] leading-relaxed text-[#efe7d8]/70">{a}</p></motion.div>}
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
    <section id="contact" className="px-5 py-24 md:px-10 md:py-28" style={{ background: '#13110f' }}>
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-[14px] font-bold uppercase tracking-[.22em]" style={{ color: BRASS }}>Контакты</p>
          <h2 className={`${DISP} mt-3 text-[clamp(44px,5vw,80px)] font-extrabold uppercase leading-[.88]`}>Под площадью Независимости</h2>
          <ul className="mt-8 space-y-5 text-[18px]">
            <li className="flex items-start gap-3"><MapPin className="mt-1 shrink-0" size={22} style={{ color: BRASS }} /><span>{b.addr}<br /><span className="text-[#efe7d8]/60">{b.where} · {b.city}</span></span></li>
            <li className="flex items-start gap-3"><Clock className="mt-1 shrink-0" size={22} style={{ color: BRASS }} />До 22:00 — точный график уточняйте по телефону</li>
            <li><a href={'tel:' + tel(b.phone)} className="flex items-center gap-3 text-[26px] font-extrabold"><Phone size={22} style={{ color: BRASS }} />{b.phone}</a></li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={b.tg} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 rounded-full border border-[#efe7d8]/25 px-5 text-[16px] font-bold hover:bg-[#efe7d8] hover:text-[#0e0d0b]"><TG />Telegram</a>
            <a href={b.viber} className="inline-flex h-12 items-center gap-2 rounded-full border border-[#efe7d8]/25 px-5 text-[16px] font-bold hover:bg-[#efe7d8] hover:text-[#0e0d0b]">Viber</a>
            <a href={b.ig} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 rounded-full border border-[#efe7d8]/25 px-5 text-[16px] font-bold hover:bg-[#efe7d8] hover:text-[#0e0d0b]"><IG />Instagram</a>
            <a href={`https://yandex.by/maps/org/${b.oid}/`} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 rounded-full px-5 text-[16px] font-extrabold text-[#0e0d0b]" style={{ background: BRASS }}>Маршрут <ArrowUpRight size={17} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[28px] border md:h-[480px]" style={{ borderColor: LINE }}><MapFrame oid={b.oid} dark /></div>
      </div>
    </section>
  )
}

/* ---------------- header ---------------- */
const NAV = [['#services', 'Услуги'], ['#reviews', 'Отзывы'], ['#timer', 'Таймер'], ['#how', 'Как это работает'], ['#contact', 'Контакты']]
function useActive() {
  const [a, setA] = useState('')
  useEffect(() => {
    const els = ['#services', '#reviews', '#timer', '#how', '#bot', '#book', '#faq', '#contact'].map(h => document.querySelector(h)).filter(Boolean)
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setA('#' + e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [])
  return a === '#bot' || a === '#book' ? '#how' : a === '#faq' ? '#contact' : a
}
function Header() {
  const active = useActive()
  return (
    <header className="sticky top-0 z-50 border-b bg-[#0e0d0b]/90 backdrop-blur" style={{ borderColor: LINE }}>
      <div className="mx-auto flex h-[64px] max-w-[1320px] items-center justify-between gap-4 px-4 md:h-[72px] md:px-10">
        <a href="#top" className="min-w-0 leading-none" aria-label="The Time — наверх">
          <span className={`${DISP} block text-[26px] font-black uppercase tracking-[.04em]`}>The <span style={{ color: BRASS }}>Time</span></span>
          <span className="mt-0.5 block truncate text-[12px] font-bold uppercase tracking-[.16em] text-[#efe7d8]/55">барбершоп · пл. Независимости</span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([h, t]) => <a key={h} href={h} aria-current={active === h ? 'true' : undefined} className={`relative rounded-full px-4 py-2 text-[16px] font-semibold transition-colors ${active === h ? 'text-[#0e0d0b]' : 'text-[#efe7d8]/70 hover:text-[#efe7d8]'}`}>{active === h && <motion.span layoutId="tt-nav" className="absolute inset-0 rounded-full" style={{ background: BRASS }} />}<span className="relative">{t}</span></a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <a href={'tel:' + tel(b.phone)} className="hidden text-[17px] font-bold xl:inline">{b.phone}</a>
          <a href={'tel:' + tel(b.phone)} className="grid h-11 w-11 place-items-center rounded-full border border-[#efe7d8]/20 sm:hidden" aria-label="Позвонить"><Phone size={18} /></a>
          <a href="#book" className="hidden h-11 items-center rounded-full px-6 text-[16px] font-extrabold text-[#0e0d0b] sm:inline-flex" style={{ background: BRASS }}>Записаться</a>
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
      <div className={`${BODY} text-[18px] text-[#efe7d8]`} style={{ background: BG, '--sel': BRASS, '--selc': BG }}>
        <Ribbon name={b.name} bg={BRASS} fg={BG} />
        <Header />
        <main>
          <Hero lite={lite} />
          <Services />
          <Proof />
          <Timer />
          <How />
          <Bot />
          <Book />
          <Faq />
          <Contact />
        </main>
        <footer className="border-t px-5 py-10 text-[16px] md:px-10" style={{ borderColor: LINE, color: 'rgba(239,231,216,.6)' }}>
          <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4"><span>© 2026 {b.name} · Концепт сайта — Артём</span><span>{b.city}, {b.addr}</span></div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#0e0d0b]/95 backdrop-blur border-t border-[#efe7d8]/10" callCls="rounded-full border border-[#efe7d8]/25 text-[#efe7d8] text-[18px]" bookCls="rounded-full bg-[#c9a467] text-[#0e0d0b] text-[18px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
