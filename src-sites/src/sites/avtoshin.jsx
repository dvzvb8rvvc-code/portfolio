import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useInView, AnimatePresence, MotionConfig } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, MapPin, Clock, Star, Plus, Minus, Play, RotateCcw, Send, Bell, Check, X } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, LineReveal, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, useIsMobile, TG } from '../lib/kit'

const Balancer = lazy(() => import('./avtoshin3d'))

const b = {
  name: 'АвтоШинМонтаж', addr: 'ул. Ротмистрова, 52', district: 'Шабаны', stop: 'ост. ДС Шабаны', city: 'Минск',
  phone: '+375 29 777-21-43', rating: '4,9', marks: 145, reviews: 45, oid: '1908124429', slug: 'avtoshin',
}
const BG = '#ecebe6', INK = '#161616', OR = '#ff5a1f', BLUE = '#2f5bff', CARD = '#f6f5f1', LINE = 'rgba(22,22,22,.14)'
const DISP = "font-['Space_Grotesk',sans-serif]", MONO = "font-['JetBrains_Mono',monospace]"
const go = id => { const el = document.querySelector(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { offset: -70 }) : el.scrollIntoView({ behavior: 'smooth' }) }
const pick = svc => { window.dispatchEvent(new CustomEvent('as-pick', { detail: { svc } })); go('#book') }
const Label = ({ n, children, className = '' }) => <p className={`${MONO} flex items-center gap-3 text-[13px] font-bold uppercase tracking-[.14em] ${className}`}><span className="grid h-7 min-w-7 place-items-center rounded-full px-2 text-[12px] text-white" style={{ background: INK }}>{n}</span>{children}</p>

/* ---------------- cycling word ---------------- */
const WORDS = ['переобувка', 'шиномонтаж', 'балансировка']
function Cycle() {
  const [i, setI] = useState(0)
  useEffect(() => { const id = setInterval(() => setI(v => (v + 1) % WORDS.length), 2200); return () => clearInterval(id) }, [])
  return (
    <span className="relative inline-flex h-[1.05em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={i} initial={{ y: '100%', rotateX: -70 }} animate={{ y: '0%', rotateX: 0 }} exit={{ y: '-100%', rotateX: 70 }} transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }} className="inline-block" style={{ color: OR }}>{WORDS[i]}</motion.span>
      </AnimatePresence>
    </span>
  )
}

/* ---------------- balancer toy ---------------- */
const residualOf = (h, w) => (w == null ? 30 : Math.round(60 * Math.abs(Math.cos((h - w) / 2))))
function LiteWheel({ heavyA, weightA, onPlace }) {
  const click = e => {
    const r = e.currentTarget.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = -(e.clientY - r.top - r.height / 2)
    onPlace(Math.atan2(y, x))
  }
  const P = (a, r) => [Math.cos(a) * r, -Math.sin(a) * r]
  return (
    <svg viewBox="-120 -120 240 240" className="h-full w-full cursor-pointer" onClick={click} role="img" aria-label="Колесо на балансировочном станке">
      <circle r="110" fill="#1c1c1c" /><circle r="72" fill="#d9d9d6" /><circle r="62" fill="#2a2a2a" />
      {[0, 1, 2, 3, 4].map(k => { const a = k / 5 * Math.PI * 2; const [x, y] = P(a, 60); return <line key={k} x1="0" y1="0" x2={x} y2={y} stroke="#e3e3e0" strokeWidth="12" strokeLinecap="round" /> })}
      <circle r="16" fill="#cfcfcc" />
      {(() => { const [x, y] = P(heavyA, 92); return <circle cx={x} cy={y} r="8" fill="#ff2b2b" /> })()}
      {weightA != null && (() => { const [x, y] = P(weightA, 70); return <rect x={x - 9} y={y - 5} width="18" height="10" rx="2" fill={OR} transform={`rotate(${-weightA * 180 / Math.PI + 90} ${x} ${y})`} /> })()}
    </svg>
  )
}
function Toy({ lite }) {
  const ref = useRef(null), near = useInView(ref, { margin: '200px 0px' })
  const mob = useIsMobile()
  const [heavyA, setH] = useState(-2.2), [weightA, setW] = useState(null), [spin, setSpin] = useState(0), [ran, setRan] = useState(false)
  const res = residualOf(heavyA, weightA)
  const place = a => { setW(a); setRan(false) }
  const run = () => { setSpin(s => s + 1); setRan(true) }
  const reset = () => { setH(Math.random() * Math.PI * 2 - Math.PI); setW(null); setRan(false); setSpin(0) }
  const ok = ran && res <= 6
  return (
    <div ref={ref} className="relative overflow-hidden rounded-[28px] border" style={{ borderColor: LINE, background: `radial-gradient(70% 60% at 50% 40%, #ffffff, ${CARD})` }}>
      <div className="absolute left-5 top-5 z-10 flex items-center gap-2">
        <span className={`${MONO} rounded-full border px-3 py-1 text-[12px] font-bold uppercase tracking-[.12em]`} style={{ borderColor: LINE }}>Станок · попробуйте сами</span>
      </div>
      <div className="relative h-[340px] md:h-[440px]">
        {lite ? <div className="absolute inset-[12%]"><LiteWheel heavyA={heavyA} weightA={weightA} onPlace={place} /></div>
          : near && <Suspense fallback={null}><Balancer heavyA={heavyA} weightA={weightA} onPlace={place} spinKey={spin} residual={ran ? res : 0} active={near} mob={mob} /></Suspense>}
      </div>
      <div className="grid gap-3 border-t p-5 md:grid-cols-[1fr_auto]" style={{ borderColor: LINE }}>
        <div className="flex items-center gap-4 rounded-2xl px-5 py-3" style={{ background: INK }} aria-live="polite">
          <span className={`${MONO} text-[13px] font-bold uppercase tracking-[.12em] text-white/50`}>Дисбаланс</span>
          <span className={`${MONO} text-[30px] font-bold tabular-nums whitespace-nowrap`} style={{ color: ok ? '#7dff9a' : OR }}>{ran ? (ok ? '0' : res) : weightA == null ? '30' : '--'} г</span>
          <span className="text-[15px] text-white/70">{ok ? 'Колесо крутится ровно' : ran ? 'Ещё бьёт — переставьте груз' : weightA == null ? 'Нажмите на диск напротив красной метки' : 'Груз стоит — запускайте'}</span>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={run} disabled={weightA == null} className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-2xl px-6 text-[17px] font-bold text-white disabled:opacity-40" style={{ background: OR }}><Play size={18} />Пуск</button>
          <button type="button" onClick={reset} aria-label="Новое колесо" className="grid h-14 w-14 place-items-center rounded-2xl border" style={{ borderColor: LINE }}><RotateCcw size={19} /></button>
        </div>
      </div>
    </div>
  )
}

/* ---------------- hero ---------------- */
function Hero({ lite }) {
  return (
    <section id="top" className="relative px-5 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: `linear-gradient(${LINE} 1px, transparent 1px), linear-gradient(90deg, ${LINE} 1px, transparent 1px)`, backgroundSize: '48px 48px', maskImage: 'linear-gradient(#000, transparent 85%)' }} />
      <div className="relative mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className={`${MONO} flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-bold uppercase tracking-[.14em]`}><span style={{ color: OR }}>● Шиномонтаж</span><span>{b.district}</span><span className="text-black/50">{b.addr}</span></p>
          <h1 className={`${DISP} mt-5 text-[clamp(44px,6vw,92px)] font-bold leading-[.95] tracking-[-0.04em]`}>
            <LineReveal delay={0.05}>Шиномонтаж</LineReveal>
            <LineReveal delay={0.12}>на Шабанах:</LineReveal>
            <span className="block"><Cycle /></span>
          </h1>
          <p className="mt-6 max-w-[520px] text-[19px] leading-relaxed text-black/70">Переобуем аккуратно — без царапин на литье. И честно скажем, если балансировка сейчас не нужна.</p>
          <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-6 inline-flex flex-wrap items-center gap-2 text-[17px] font-bold hover:underline">
            <span className="flex gap-0.5" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={17} fill={OR} stroke={OR} />)}</span>
            {b.rating} · {b.marks} оценок, {b.reviews} отзывов на Яндекс Картах
          </a>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#book" className="inline-flex h-16 items-center justify-center gap-2 rounded-2xl px-8 text-[19px] font-bold text-white hover:brightness-110" style={{ background: OR }}>Записаться <ArrowRight size={20} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-16 items-center justify-center gap-3 rounded-2xl px-7 text-[19px] font-bold text-white" style={{ background: INK }}><Phone size={20} />{b.phone}</a>
          </div>
          <p className={`${MONO} mt-5 text-[13px] font-bold uppercase tracking-[.12em] text-black/50`}>Работаем до 19:00 · {b.stop}</p>
        </div>
        <Toy lite={lite} />
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
const SVC = [
  { t: 'Переобувка', d: 'Сезонная смена колёс в сборе: снять, поставить, затянуть.', n: 'Можно со штамповки на литьё — аккуратно, без царапин.' },
  { t: 'Шиномонтаж', d: 'Перебортовка: снять старые шины с дисков и поставить новые.', n: 'Скажите размер при записи — подготовимся.' },
  { t: 'Балансировка', d: 'Проверка на станке и грузики, если колесо бьёт.', n: 'Если не нужна — так и скажем.' },
  { t: 'Другие работы', d: 'Прокол, вентиль, датчик давления и прочее.', n: 'Что сделаем — уточните по телефону.' },
]
function Services() {
  return (
    <section id="services" className="px-5 py-24 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <Label n="01">Услуги</Label>
        <div className="mt-4 grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <h2 className={`${DISP} text-[clamp(36px,5vw,72px)] font-bold leading-[.98] tracking-[-0.04em]`}>Что делаем</h2>
          <p className="text-[17px] leading-relaxed text-black/65">Цены на сайте не пишем, чтобы не обманывать: их назовут по телефону под ваш размер. Ориентир из отзыва клиента — 60 BYN за 4 колеса R17 с балансировкой.</p>
        </div>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SVC.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.05} className="group relative flex flex-col rounded-[24px] border p-6" style={{ borderColor: LINE, background: CARD }}>
              <div className="flex items-start justify-between">
                <span className={`${MONO} text-[13px] font-bold text-black/40`}>0{i + 1}</span>
                <svg viewBox="0 0 40 40" className="h-10 w-10 transition-transform duration-700 group-hover:rotate-180" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke={INK} strokeWidth="5" /><circle cx="20" cy="20" r="7" fill="none" stroke={i === 2 ? OR : INK} strokeWidth="3" />{[0, 1, 2, 3, 4].map(k => <line key={k} x1="20" y1="20" x2={20 + Math.cos(k * 1.2566) * 11} y2={20 + Math.sin(k * 1.2566) * 11} stroke={INK} strokeWidth="2" />)}</svg>
              </div>
              <h3 className={`${DISP} mt-8 text-[28px] font-bold tracking-[-0.02em]`}>{s.t}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-black/70">{s.d}</p>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed" style={{ color: BLUE }}>{s.n}</p>
              <p className={`${MONO} mt-5 text-[13px] font-bold uppercase tracking-[.1em] text-black/45`}>цена — по телефону</p>
              <button type="button" onClick={() => pick(s.t)} className="mt-4 inline-flex h-12 items-center justify-center gap-2 rounded-xl text-[16px] font-bold text-white transition-colors hover:brightness-110" style={{ background: INK }}>Записаться <ArrowRight size={16} /></button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- balancing quiz (useful feature) ---------------- */
const QS = [
  { q: 'Шины снимали с дисков или ставили новые?', yes: 2, no: 0 },
  { q: 'Руль или кресло вибрирует на скорости 80–120 км/ч?', yes: 2, no: 0 },
  { q: 'Был удар в яму или бордюр, правили диск?', yes: 2, no: 0 },
  { q: 'Колёса в сборе балансировали больше сезона назад?', yes: 1, no: 0 },
]
function Quiz() {
  const [a, setA] = useState({})
  const done = Object.keys(a).length === QS.length
  const score = QS.reduce((s, q, i) => s + (a[i] === true ? q.yes : 0), 0)
  const verdict = score >= 2 ? { t: 'Балансировка нужна', d: 'После перебортовки, ударов или при вибрации колесо почти наверняка надо проверить на станке.', c: OR, svc: 'Балансировка' }
    : score === 1 ? { t: 'Проверим на станке', d: 'Скорее всего, всё в порядке, но после сезона имеет смысл быстро проверить. Мастер скажет честно.', c: BLUE, svc: 'Переобувка' }
      : { t: 'Скорее всего, не нужна', d: 'Если колёса в сборе, ударов не было и ничего не бьёт — хватит переобувки. Так и в отзывах: лишнюю балансировку здесь отсоветовали.', c: '#1d9a4a', svc: 'Переобувка' }
  return (
    <section id="quiz" className="px-5 py-24 md:px-10 md:py-28" style={{ background: INK, color: '#fff' }}>
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className={`${MONO} text-[13px] font-bold uppercase tracking-[.14em]`} style={{ color: OR }}>02 · Честный помощник</p>
          <h2 className={`${DISP} mt-4 text-[clamp(36px,5vw,72px)] font-bold leading-[.98] tracking-[-0.04em]`}>Нужна ли вам балансировка?</h2>
          <p className="mt-6 max-w-[440px] text-[18px] leading-relaxed text-white/70">Четыре вопроса — и понятно, за что платить, а за что нет. Это ориентир; окончательно скажет мастер после проверки.</p>
        </div>
        <div>
          <ol className="space-y-3">
            {QS.map((q, i) => (
              <li key={q.q} className="grid gap-3 rounded-2xl border border-white/12 bg-white/[.04] p-5 sm:grid-cols-[1fr_auto] sm:items-center">
                <p className="text-[18px] font-semibold"><span className={`${MONO} mr-3 text-white/40`}>{i + 1}</span>{q.q}</p>
                <div className="flex gap-2" role="group" aria-label={q.q}>
                  {[[true, 'Да'], [false, 'Нет']].map(([v, t]) => (
                    <button key={t} type="button" aria-pressed={a[i] === v} onClick={() => setA(p => ({ ...p, [i]: v }))} className={`h-12 min-w-[84px] rounded-xl border px-4 text-[16px] font-bold transition-colors ${a[i] === v ? 'border-transparent text-white' : 'border-white/20 hover:border-white/60'}`} style={a[i] === v ? { background: v ? OR : BLUE } : undefined}>{t}</button>
                  ))}
                </div>
              </li>
            ))}
          </ol>
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key={verdict.t} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-5 rounded-2xl p-6" style={{ background: '#fff', color: INK }} role="status">
                <p className={`${MONO} text-[13px] font-bold uppercase tracking-[.14em]`} style={{ color: verdict.c }}>Результат</p>
                <p className={`${DISP} mt-2 text-[32px] font-bold tracking-[-0.02em]`}>{verdict.t}</p>
                <p className="mt-2 text-[17px] leading-relaxed text-black/70">{verdict.d}</p>
                <button type="button" onClick={() => pick(verdict.svc)} className="mt-5 inline-flex h-14 items-center gap-2 rounded-xl px-6 text-[17px] font-bold text-white" style={{ background: OR }}>Записаться: {verdict.svc.toLowerCase()} <ArrowRight size={18} /></button>
              </motion.div>
            ) : <motion.p key="wait" className={`${MONO} mt-5 text-[14px] font-bold uppercase tracking-[.12em] text-white/45`}>Ответьте на все вопросы · {Object.keys(a).length}/{QS.length}</motion.p>}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ---------------- proof ---------------- */
function Proof() {
  return (
    <section id="reviews" className="px-5 py-24 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <Label n="03">Отзывы</Label>
        <div className="mt-10 grid gap-3 md:grid-cols-4">
          <Reveal className="rounded-[24px] p-7 text-white md:col-span-2 md:row-span-2" style={{ background: OR }}>
            <p className={`${MONO} text-[13px] font-bold uppercase tracking-[.14em] text-white/80`}>Яндекс Карты</p>
            <p className={`${DISP} mt-6 text-[clamp(110px,14vw,200px)] font-bold leading-[.8] tracking-[-0.06em]`}>{b.rating}</p>
            <p className="mt-5 text-[20px] font-semibold">{b.marks} оценок · {b.reviews} отзывов</p>
            <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-8 inline-flex h-14 items-center gap-2 rounded-xl bg-white px-6 text-[17px] font-bold" style={{ color: INK }}>Читать отзывы <ArrowUpRight size={18} /></a>
          </Reveal>
          {[
            ['Без царапин', 'Переобули со штамповки на литьё аккуратно — ни одной царапины на дисках.'],
            ['Честно', 'Отсоветовали лишнюю балансировку, когда она была не нужна.'],
            ['Быстро', 'Пишут, что быстро и недорого. Отзывы свежие — декабрь 2025.'],
            ['Рядом', 'Шабаны, остановка «ДС Шабаны» — удобно заехать по пути.'],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={0.04 * i} className="rounded-[24px] border p-6" style={{ borderColor: LINE, background: CARD }}>
              <p className={`${MONO} text-[13px] font-bold text-black/40`}>/{String(i + 1).padStart(2, '0')}</p>
              <h3 className={`${DISP} mt-4 text-[26px] font-bold tracking-[-0.02em]`}>{t}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-black/70">{d}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-[15px] text-black/50">Пересказ отзывов с Яндекс Карт.</p>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const HOW = [
  ['Записались', 'На сайте, в Telegram-боте или по телефону — с размером колёс.'],
  ['Приехали', `${b.addr}, ${b.stop}. Колёса можно привезти в багажнике.`],
  ['Работа', 'Снимаем, ставим, проверяем. Лишнего не предлагаем.'],
  ['Готово', 'Затягиваем и подсказываем, когда стоит подтянуть болты.'],
]
function How() {
  return (
    <section id="how" className="px-5 pb-24 md:px-10 md:pb-28">
      <div className="mx-auto max-w-[1320px]">
        <Label n="04">Как это работает</Label>
        <h2 className={`${DISP} mt-4 text-[clamp(36px,5vw,72px)] font-bold leading-[.98] tracking-[-0.04em]`}>Четыре шага, как в инструкции</h2>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-[24px] border md:grid-cols-4" style={{ borderColor: LINE, background: LINE }}>
          {HOW.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.06} className="p-7" style={{ background: CARD }}>
              <span className={`${MONO} grid h-12 w-12 place-items-center rounded-full border-2 text-[18px] font-bold`} style={{ borderColor: i === 0 ? OR : INK, color: i === 0 ? OR : INK }}>{i + 1}</span>
              <h3 className={`${DISP} mt-6 text-[24px] font-bold`}>{t}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-black/70">{d}</p>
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
    <section id="bot" className="px-5 pb-24 md:px-10 md:pb-28">
      <Reveal className="mx-auto grid max-w-[1320px] items-center gap-8 rounded-[28px] p-8 text-white md:grid-cols-[1.3fr_0.7fr] md:p-12" style={{ background: BLUE }}>
        <div>
          <p className={`${MONO} flex items-center gap-2 text-[13px] font-bold uppercase tracking-[.14em] text-white/80`}><Send size={15} />Запись через Telegram-бот</p>
          <h2 className={`${DISP} mt-4 text-[clamp(32px,4.4vw,60px)] font-bold leading-[1] tracking-[-0.04em]`}>Без звонка в сезон очередей</h2>
          <p className="mt-5 max-w-[560px] text-[18px] leading-relaxed text-white/85">Запись в 3 касания: услуга, размер, время. За 2 часа до приезда бот напомнит, а мастер сразу получит запись в Telegram — не нужно отвлекаться на звонки с колесом в руках.</p>
          <a href={`/portfolio/bot/?b=${b.slug}`} className="mt-8 inline-flex h-14 items-center gap-2 rounded-xl bg-white px-7 text-[17px] font-bold" style={{ color: BLUE }}><TG width="20" height="20" />Посмотреть бота</a>
        </div>
        <div className={`${MONO} space-y-2 text-[15px] font-bold`}>
          {['[1] Переобувка', '[2] R16 · литьё', '[3] Завтра, 10:00'].map((t, i) => <p key={t} className="rounded-xl bg-white/12 px-5 py-4" style={{ marginLeft: i * 16 }}>{t}</p>)}
          <p className="flex items-center gap-2 rounded-xl bg-white px-5 py-4" style={{ color: BLUE, marginLeft: 48 }}><Bell size={17} />Напомню за 2 часа</p>
        </div>
      </Reveal>
    </section>
  )
}

/* ---------------- booking ---------------- */
const B_SVC = ['Переобувка', 'Шиномонтаж', 'Балансировка', 'Другие работы']
const SIZES = ['R13', 'R14', 'R15', 'R16', 'R17', 'R18', 'R19', 'R20+', 'Не знаю']
const DISKS = ['Штамповка', 'Литьё', 'Не знаю']
const DAYS = ['Сегодня', 'Завтра', 'На неделе']
const TIMES = ['Утро', 'День', 'Вечер, до 19:00']
function Chip({ on, onClick, children, className = '' }) {
  return <button type="button" aria-pressed={!!on} onClick={onClick} className={`min-h-[52px] rounded-xl border px-4 py-2 text-[16px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5a1f] ${on ? 'border-[#161616] bg-[#161616] text-white' : 'border-black/15 bg-white hover:border-black/50'} ${className}`}>{children}</button>
}
const inputCls = 'mt-2 h-16 w-full rounded-xl border bg-white px-5 text-[18px] outline-none focus:border-[#ff5a1f]'
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0), [size, setSize] = useState(''), [disk, setDisk] = useState(''), [day, setDay] = useState(''), [time, setTime] = useState(''), [err, setErr] = useState('')
  const head = useRef(null)
  useEffect(() => { if (step) head.current?.focus() }, [step])
  useEffect(() => { const h = e => { bk.upd('svc', e.detail.svc); setStep(0); setErr('') }; window.addEventListener('as-pick', h); return () => window.removeEventListener('as-pick', h) }, [])
  const next = e => {
    e.preventDefault()
    if (step === 0 && !bk.s.svc) return setErr('Выберите работу')
    if (step === 0 && !size) return setErr('Выберите размер — или «Не знаю»')
    if (step === 1 && (!day || !time)) return setErr('Выберите день и время')
    setErr('')
    if (step < 2) setStep(step + 1); else bk.submit()
  }
  const titles = ['Колёса и работа', 'Когда приедете', 'Куда перезвонить']
  return (
    <section id="book" className="px-5 py-24 md:px-10 md:py-28" style={{ background: '#e2e1db' }}>
      <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <Label n="05">Запись</Label>
          <h2 className={`${DISP} mt-4 text-[clamp(36px,5vw,72px)] font-bold leading-[.98] tracking-[-0.04em]`}>Запишитесь за минуту</h2>
          <p className="mt-6 max-w-[420px] text-[18px] leading-relaxed text-black/70">Три шага. Мастер перезвонит и подтвердит время. Или сразу позвоните:</p>
          <a href={'tel:' + tel(b.phone)} className="mt-8 flex items-center gap-5 rounded-[24px] p-6 text-white" style={{ background: INK }}>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full" style={{ background: OR }}><Phone size={24} /></span>
            <span><span className="block text-[15px] font-semibold text-white/60">Позвонить на шиномонтаж</span><span className="block text-[24px] font-bold">{b.phone}</span></span>
          </a>
        </div>
        <div className="rounded-[28px] border p-6 md:p-10" style={{ borderColor: LINE, background: CARD }}>
          {bk.s.sent ? (
            <div className="py-10 text-center" role="status">
              <CheckDraw className="mx-auto text-[#ff5a1f]" size={84} />
              <p className={`${DISP} mt-6 text-[36px] font-bold`}>Заявка принята</p>
              <p className="mx-auto mt-3 max-w-[440px] text-[18px] leading-relaxed text-black/70">{bk.s.svc} · {size}{disk ? ', ' + disk.toLowerCase() : ''} · {day}, {time.toLowerCase()}. Мастер перезвонит. В готовом сайте заявка сразу придёт вам в Telegram.</p>
              <button type="button" onClick={() => { bk.reset(); setStep(0); setSize(''); setDisk(''); setDay(''); setTime('') }} className="mt-8 h-12 text-[17px] font-bold underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex gap-2" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} className="h-1.5 flex-1 rounded-full" style={{ background: i <= step ? OR : 'rgba(22,22,22,.12)' }} />)}</div>
              <p className={`${MONO} mt-4 text-[13px] font-bold uppercase tracking-[.12em] text-black/50`}>Шаг {step + 1} / 3</p>
              <h3 ref={head} tabIndex={-1} className={`${DISP} mb-6 mt-1 text-[30px] font-bold outline-none`}>{titles[step]}</h3>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.2 }}>
                  {step === 0 && (<>
                    <div className="grid grid-cols-2 gap-2">{B_SVC.map(s => <Chip key={s} on={bk.s.svc === s} onClick={() => { bk.upd('svc', s); setErr('') }}>{s}</Chip>)}</div>
                    <p className="mt-6 text-[16px] font-bold">Размер (написан на шине, например 205/55 R16)</p>
                    <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-5">{SIZES.map(s => <Chip key={s} on={size === s} onClick={() => { setSize(s); setErr('') }} className={MONO}>{s}</Chip>)}</div>
                    <p className="mt-6 text-[16px] font-bold">Диски <span className="font-normal text-black/50">(необязательно)</span></p>
                    <div className="mt-2 grid grid-cols-3 gap-2">{DISKS.map(s => <Chip key={s} on={disk === s} onClick={() => setDisk(s)}>{s}</Chip>)}</div>
                  </>)}
                  {step === 1 && (<>
                    <p className="text-[16px] font-bold">День</p>
                    <div className="mt-2 grid grid-cols-3 gap-2">{DAYS.map(s => <Chip key={s} on={day === s} onClick={() => { setDay(s); setErr('') }}>{s}</Chip>)}</div>
                    <p className="mt-6 text-[16px] font-bold">Время</p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">{TIMES.map(s => <Chip key={s} on={time === s} onClick={() => { setTime(s); setErr('') }}>{s}</Chip>)}</div>
                    <p className="mt-5 text-[15px] text-black/55">Точное время мастер подтвердит по телефону.</p>
                  </>)}
                  {step === 2 && (<div className="space-y-5">
                    <div><label htmlFor="as-name" className="text-[16px] font-bold">Имя</label>
                      <input id="as-name" value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className={inputCls + ' border-black/15'} /></div>
                    <div><label htmlFor="as-phone" className="text-[16px] font-bold">Телефон</label>
                      <input id="as-phone" value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby={bk.s.err ? 'as-perr' : undefined} className={inputCls + (bk.s.err ? ' border-[#e0352b]' : ' border-black/15')} /></div>
                    {bk.s.err && <p id="as-perr" className="text-[16px] font-semibold text-[#c22a20]">Проверьте номер: 12 цифр, начиная с +375.</p>}
                    <p className={`${MONO} rounded-xl bg-black/[.05] p-4 text-[14px] font-bold`}>{bk.s.svc} · {size}{disk ? ' · ' + disk : ''} · {day}, {time}</p>
                  </div>)}
                </motion.div>
              </AnimatePresence>
              {err && <p className="mt-4 text-[16px] font-semibold text-[#c22a20]" role="alert">{err}</p>}
              <div className="mt-8 flex items-center justify-between gap-4">
                {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="h-14 px-2 text-[17px] font-semibold text-black/60 hover:text-black">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-16 items-center gap-2 rounded-xl px-8 text-[18px] font-bold text-white hover:brightness-110 disabled:opacity-60" style={{ background: OR }}>{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Записаться'} <ArrowRight size={19} /></button>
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
  ['Сколько займёт переобувка?', 'Зависит от размера колёс и работ. Точное время подскажет мастер при записи.'],
  ['Не поцарапаете литые диски?', 'В отзывах отмечают, что переобули со штамповки на литьё аккуратно, без царапин. Если на дисках есть сколы — покажите мастеру до начала работы.'],
  ['Балансировка нужна всегда?', 'Нет. Если колёса в сборе, ударов не было и ничего не вибрирует, часто хватает переобувки. Пройдите помощник выше — или спросите мастера.'],
  ['Сколько стоит?', 'Цену назовут по телефону под ваш размер и работы. Для ориентира: в одном из отзывов — 60 BYN за 4 колеса R17 с балансировкой.'],
  ['Можно без записи?', 'Можно позвонить и спросить ближайшее окно. В сезон лучше записаться заранее.'],
  ['Как оплатить?', 'Способы оплаты уточняйте по телефону.'],
]
function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="px-5 py-24 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div><Label n="06">Вопросы</Label><h2 className={`${DISP} mt-4 text-[clamp(36px,4.4vw,64px)] font-bold leading-[.98] tracking-[-0.04em]`}>Частые вопросы</h2></div>
        <div className="border-t" style={{ borderColor: LINE }}>
          {FAQ.map(([q, a], i) => (
            <div key={q} className="border-b" style={{ borderColor: LINE }}>
              <h3><button type="button" aria-expanded={open === i} aria-controls={'af-' + i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-[72px] w-full items-center justify-between gap-4 py-4 text-left text-[19px] font-bold">
                {q}<span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-white" style={{ background: open === i ? OR : INK }}>{open === i ? <Minus size={18} /> : <Plus size={18} />}</span>
              </button></h3>
              <AnimatePresence initial={false}>
                {open === i && <motion.div id={'af-' + i} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><p className="pb-6 text-[17px] leading-relaxed text-black/70">{a}</p></motion.div>}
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
    <section id="contact" className="px-5 py-24 md:px-10 md:py-28" style={{ background: INK, color: '#fff' }}>
      <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className={`${MONO} text-[13px] font-bold uppercase tracking-[.14em]`} style={{ color: OR }}>07 · Контакты</p>
          <h2 className={`${DISP} mt-4 text-[clamp(36px,4.4vw,64px)] font-bold leading-[.98] tracking-[-0.04em]`}>Шабаны, Ротмистрова, 52</h2>
          <ul className="mt-8 space-y-5 text-[18px]">
            <li className="flex items-start gap-3"><MapPin className="mt-1 shrink-0" size={22} style={{ color: OR }} /><span>{b.addr}<br /><span className="text-white/60">{b.district}, {b.stop} · {b.city}</span></span></li>
            <li className="flex items-start gap-3"><Clock className="mt-1 shrink-0" size={22} style={{ color: OR }} />До 19:00 — точный график уточняйте по телефону</li>
            <li><a href={'tel:' + tel(b.phone)} className="flex items-center gap-3 text-[26px] font-bold"><Phone size={22} style={{ color: OR }} />{b.phone}</a></li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-xl px-7 text-[17px] font-bold" style={{ background: OR }}><Phone size={19} />Позвонить</a>
            <a href={`https://yandex.by/maps/org/${b.oid}/`} target="_blank" rel="noopener" className="inline-flex h-14 items-center gap-2 rounded-xl border border-white/25 px-6 text-[17px] font-bold hover:bg-white hover:text-black">Маршрут <ArrowUpRight size={18} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[24px] md:h-[480px]"><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

/* ---------------- header ---------------- */
const NAV = [['#services', 'Услуги'], ['#quiz', 'Балансировка?'], ['#reviews', 'Отзывы'], ['#how', 'Как это работает'], ['#contact', 'Контакты']]
function useActive() {
  const [a, setA] = useState('')
  useEffect(() => {
    const els = ['#services', '#quiz', '#reviews', '#how', '#bot', '#book', '#faq', '#contact'].map(h => document.querySelector(h)).filter(Boolean)
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setA('#' + e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [])
  return a === '#bot' || a === '#book' ? '#how' : a === '#faq' ? '#contact' : a
}
function Header() {
  const active = useActive()
  return (
    <header className="sticky top-0 z-50 border-b bg-[#ecebe6]/90 backdrop-blur" style={{ borderColor: LINE }}>
      <div className="mx-auto flex h-[64px] max-w-[1320px] items-center justify-between gap-4 px-4 md:h-[72px] md:px-10">
        <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="АвтоШинМонтаж — наверх">
          <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="none" stroke={INK} strokeWidth="6" /><circle cx="20" cy="20" r="5" fill={OR} /></svg>
          <span className="min-w-0 leading-none"><span className={`${DISP} block truncate text-[19px] font-bold tracking-[-0.02em]`}>АвтоШинМонтаж</span><span className={`${MONO} mt-1 block text-[11px] font-bold uppercase tracking-[.12em] text-black/50`}>шиномонтаж · Шабаны</span></span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([h, t]) => <a key={h} href={h} aria-current={active === h ? 'true' : undefined} className={`rounded-xl px-3.5 py-2 text-[16px] font-semibold transition-colors ${active === h ? 'bg-[#161616] text-white' : 'text-black/65 hover:text-black'}`}>{t}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <a href={'tel:' + tel(b.phone)} className="hidden text-[17px] font-bold xl:inline">{b.phone}</a>
          <a href={'tel:' + tel(b.phone)} className="grid h-11 w-11 place-items-center rounded-xl text-white sm:hidden" style={{ background: INK }} aria-label="Позвонить"><Phone size={18} /></a>
          <a href="#book" className="hidden h-11 items-center rounded-xl px-5 text-[16px] font-bold text-white sm:inline-flex" style={{ background: OR }}>Записаться</a>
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
      <div className={`${DISP} text-[18px]`} style={{ background: BG, color: INK, '--sel': OR, '--selc': '#fff' }}>
        <Ribbon name={b.name} bg={INK} fg="#fff" />
        <Header />
        <main>
          <Hero lite={lite} />
          <Services />
          <Quiz />
          <Proof />
          <How />
          <Bot />
          <Book />
          <Faq />
          <Contact />
        </main>
        <footer className="px-5 py-10 text-[16px] md:px-10" style={{ background: INK, color: 'rgba(255,255,255,.6)', borderTop: '1px solid rgba(255,255,255,.1)' }}>
          <div className="mx-auto flex max-w-[1320px] flex-wrap justify-between gap-4"><span>© 2026 {b.name} · Концепт сайта — Артём</span><span>{b.city}, {b.addr}</span></div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#ecebe6]/95 backdrop-blur border-t border-black/10" callCls="rounded-xl bg-[#161616] text-white text-[18px]" bookCls="rounded-xl bg-[#ff5a1f] text-white text-[18px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
