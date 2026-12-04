import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useScroll, useMotionValueEvent, useInView, AnimatePresence, MotionConfig, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, Check, Plus, Star, MapPin, Clock, Send, Bell, RotateCcw, RotateCw, Play, Droplets, Truck, Wrench, CircleDot, ShoppingBag, Disc3 } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, TG, PORTFOLIO } from '../lib/kit'

const WheelScene = lazy(() => import('./shintyre3d'))

const b = {
  slug: 'shintyre', name: 'Шинтайер', addr: 'ул. Ольшевского, 20/4', city: 'Минск', near: 'ост. «Транспортный», Фрунзенский р-н', phone: '+375 29 344-54-45',
  rating: '4,8', marks: 453, rev: 196, oid: '1071696401',
  online: 'https://timefree.by/company/shinomontazh-olshevskogo-204', viber: 'viber://chat?number=%2B375293445445',
}
const NIGHT = '#0e1013', PANEL = '#171a1f', AMBER = '#ffb11b', TXT = '#f2efe8'
const F = "font-['Golos_Text',sans-serif]"
const D = "font-['Oswald',sans-serif] uppercase"
const SPR = { type: 'spring', stiffness: 360, damping: 28 }
const BOT = PORTFOLIO + 'bot/?b=' + b.slug
const VB = p => (<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...p}><path d="M12 2.2c-5 0-9 3.3-9 8.3 0 2.8 1.3 4.8 3.4 6.1V21l3.4-2.4c.7.1 1.4.2 2.2.2 5 0 9-3.3 9-8.3S17 2.2 12 2.2Zm4.6 11.9-.8.8c-.5.4-1.3.2-2.6-.5a12 12 0 0 1-4.9-5.1c-.3-.8-.3-1.4.1-1.8l.7-.7c.3-.3.8-.2 1 .1l1 1.5c.2.3.1.7-.1.9l-.4.4c.5 1.2 1.5 2.2 2.8 2.8l.4-.4c.3-.2.6-.3.9-.1l1.5 1c.4.3.5.8.4 1.1Z" /></svg>)

function useSpy(ids) {
  const [a, setA] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setA(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return a
}
function useMinskTime() {
  const fmt = () => { try { return new Intl.DateTimeFormat('ru-RU', { timeZone: 'Europe/Minsk', hour: '2-digit', minute: '2-digit' }).format(new Date()) } catch (e) { return '' } }
  const [t, setT] = useState(fmt)
  useEffect(() => { const id = setInterval(() => setT(fmt()), 15000); return () => clearInterval(id) }, [])
  return t
}

/* ---------------- header ---------------- */
const NAV = [['services', 'Услуги'], ['sos', 'Что с колесом?'], ['balance', 'Балансировка'], ['how', 'Как работаем'], ['reviews', 'Отзывы'], ['contact', 'Контакты']]
function Header({ active }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0e1013]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 md:px-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Шинтайер — наверх">
          <span className="relative grid h-9 w-9 place-items-center rounded-full border-[5px] border-[#f2efe8]"><span className="h-2 w-2 rounded-full bg-[#ffb11b]" /></span>
          <span className={`${D} text-[22px] font-semibold tracking-[0.02em]`}>Шинтайер</span>
          <span className="hidden rounded-[6px] bg-[#ffb11b] px-1.5 py-0.5 text-[12px] font-bold text-[#0e1013] sm:inline">24/7</span>
        </a>
        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Разделы">
          {NAV.map(([id, t]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined} className={`rounded-[10px] px-3 py-2 text-[15px] font-medium transition-colors ${active === id ? 'bg-white/10 text-[#ffb11b]' : 'text-white/75 hover:text-white'}`}>{t}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={'tel:' + tel(b.phone)} className="hidden h-10 items-center gap-2 rounded-[10px] px-3 text-[15px] font-semibold hover:bg-white/10 md:flex"><Phone size={16} />{b.phone}</a>
          <a href="#book" className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-[#ffb11b] px-4 text-[15px] font-bold text-[#0e1013]">Записаться</a>
        </div>
      </div>
    </header>
  )
}

/* ---------------- hero ---------------- */
function Hero() {
  const lite = useLite()
  const box = useRef(null)
  const inView = useInView(box, { margin: '100px' })
  const [ready, setReady] = useState(false)
  useEffect(() => { const t = setTimeout(() => setReady(true), 200); return () => clearTimeout(t) }, [])
  const now = useMinskTime()
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-14 pt-8 md:px-8 md:pb-20 md:pt-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 50% at 70% 40%, rgba(255,177,27,.16), transparent 70%)' }} />
      <div className="relative mx-auto grid max-w-[1320px] items-center gap-4 lg:grid-cols-[1.05fr_1fr]">
        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-[10px] border border-[#4ade80]/30 bg-[#4ade80]/10 px-3 py-1.5 text-[15px] font-semibold text-[#86efac]">
              <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ade80] opacity-60" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#4ade80]" /></span>
              {now ? `Сейчас ${now} — открыто` : 'Открыто круглосуточно'}
            </span>
            <a href="#reviews" className="inline-flex items-center gap-1.5 rounded-[10px] bg-white/10 px-3 py-1.5 text-[15px] font-semibold"><Star size={15} fill={AMBER} strokeWidth={0} />{b.rating} · {b.marks} оценок</a>
          </div>
          <h1 className={`${D} mt-6 text-[clamp(52px,8.4vw,128px)] font-bold leading-[0.88] tracking-[-0.01em]`}>
            <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="block">Шиномонтаж</motion.span>
            <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }} className="block text-[#ffb11b]">24/7</motion.span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-5 max-w-[540px] text-[18px] leading-[1.5] text-white/75">
            Шиномонтаж легковых и грузовых, ремонт проколов и порезов, правка дисков и мойка самообслуживания. <span className="text-white">Круглосуточно</span>, {b.addr}.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, ...SPR }} className="mt-7 flex flex-wrap items-center gap-3">
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-[14px] bg-[#ffb11b] px-6 text-[17px] font-bold text-[#0e1013] shadow-[0_0_40px_-8px_rgba(255,177,27,.7)] transition-transform hover:-translate-y-0.5"><Phone size={18} />{b.phone}</a>
            <a href={b.online} target="_blank" rel="noopener" className="inline-flex h-14 items-center gap-2 rounded-[14px] border-2 border-white/25 px-6 text-[17px] font-bold transition-colors hover:border-white">Записаться онлайн <ArrowUpRight size={18} /></a>
          </motion.div>
          <p className="mt-3 flex items-center gap-1.5 text-[15px] text-white/55"><MapPin size={15} />{b.addr} · {b.near}</p>
        </div>
        <div ref={box} className="relative -mx-4 h-[340px] sm:h-[420px] md:mx-0 lg:h-[580px]">
          {ready && !lite && <Suspense fallback={null}><div className="absolute inset-0"><WheelScene active={inView} /></div></Suspense>}
          {lite && <div className="absolute inset-0 grid place-items-center"><svg viewBox="0 0 200 200" className="h-64 w-64 animate-[spin_4s_linear_infinite]"><circle cx="100" cy="100" r="92" fill="#1c1d20" /><circle cx="100" cy="100" r="60" fill="#c9cdd2" /><circle cx="100" cy="100" r="14" fill="#2a2d33" /></svg></div>}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...SPR }} className="absolute bottom-4 left-4 rounded-[16px] border border-white/10 bg-[#171a1f]/90 px-4 py-3 backdrop-blur md:bottom-8 md:left-auto md:right-0">
            <div className="flex items-center gap-3">
              <span className={`${D} text-[44px] font-bold leading-none text-[#ffb11b]`}>{b.rating}</span>
              <span className="text-[14px] leading-tight text-white/70"><span className="block font-semibold text-white">{b.marks} оценок · {b.rev} отзывов</span>Яндекс Карты</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
const SV = [
  { I: Disc3, t: 'Шиномонтаж и переобувка', d: 'Сезонная смена колёс, снятие и установка, монтаж шин на диски.', svc: 'Шиномонтаж' },
  { I: CircleDot, t: 'Балансировка', d: 'Убираем биение на скорости. В отзывах отмечают точную балансировку.', svc: 'Балансировка' },
  { I: Wrench, t: 'Ремонт проколов и порезов', d: 'Поймали гвоздь или саморез — посмотрим, можно ли отремонтировать.', svc: 'Ремонт прокола' },
  { I: Disc3, t: 'Правка и аргон дисков', d: 'Выпрямим диск после ямы, трещины — аргонная сварка, если ремонт возможен.', svc: 'Правка дисков' },
  { I: Truck, t: 'Грузовой шиномонтаж', d: 'Для грузовых и коммерческих машин — уточните размер по телефону.', svc: 'Грузовой шиномонтаж' },
  { I: ShoppingBag, t: 'Продажа шин', d: 'Подберём шины под ваш размер — наличие уточняйте.', svc: 'Подбор шин' },
  { I: Droplets, t: 'Мойка самообслуживания 24/7', d: 'Помыть машину в любое время, без записи.', svc: 'Мойка самообслуживания' },
]
function Services() {
  return (
    <section id="services" className="scroll-mt-16 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className={`${D} text-[clamp(44px,6vw,88px)] font-bold leading-[0.9]`}>Что делаем</h2>
          <p className="max-w-[420px] text-[16px] text-white/60">Цены на карточке не указаны — стоимость назовёт мастер по телефону или на месте.</p>
        </div>
        <div className="mt-10 grid gap-px overflow-hidden rounded-[22px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {SV.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.04} className={`group flex flex-col bg-[#14171b] p-6 transition-colors hover:bg-[#1b1f25] ${i === 0 ? 'lg:col-span-2' : ''}`}>
              <s.I size={28} className="text-[#ffb11b]" strokeWidth={1.6} />
              <h3 className="mt-5 text-[21px] font-bold leading-[1.2]">{s.t}</h3>
              <p className="mt-2 flex-1 text-[16px] leading-[1.5] text-white/60">{s.d}</p>
              {s.svc === 'Мойка самообслуживания'
                ? <span className="mt-5 inline-flex h-11 w-fit items-center rounded-[10px] bg-white/5 px-4 text-[15px] font-semibold text-white/70">Без записи — приезжайте</span>
                : <a href="#book" data-svc={s.svc} className="mt-5 inline-flex h-11 w-fit items-center gap-1.5 rounded-[10px] border border-white/20 px-4 text-[15px] font-bold transition-colors group-hover:border-[#ffb11b] group-hover:bg-[#ffb11b] group-hover:text-[#0e1013]">Записаться <ArrowRight size={16} /></a>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- SOS helper (useful feature) ---------------- */
const SOS = [
  { k: 'nail', t: 'Гвоздь или прокол', svc: 'Ремонт прокола', drive: 'Если давление держится — аккуратно доезжайте. Если колесо спускает — лучше поставить запаску или докатку.', bring: 'Ключ-секретку от болтов, если стоят секретки.', note: 'Можно приехать в любое время суток — позвоните, что едете.' },
  { k: 'cut', t: 'Порез или грыжа на боковине', svc: 'Осмотр пореза / грыжи', drive: 'С грыжей и глубоким порезом ехать опасно — поставьте запаску.', bring: 'Секретку и, если есть, запасную шину того же размера.', note: 'Мастер посмотрит и скажет честно: ремонт или замена.' },
  { k: 'shake', t: 'Бьёт в руль на скорости', svc: 'Балансировка', drive: 'Ехать можно, но не затягивайте: вибрация изнашивает подвеску и шины.', bring: 'Ничего особенного — только машину.', note: 'Часто помогает балансировка; если диск погнут — понадобится правка.' },
  { k: 'rim', t: 'Погнул диск в яме', svc: 'Правка дисков', drive: 'Если колесо держит давление — доезжайте аккуратно. Если спускает — запаска.', bring: 'Секретку. Если колесо уже снято — привезите его.', note: 'Трещины на литье иногда можно заварить аргоном — скажут после осмотра.' },
  { k: 'season', t: 'Пора переобуться', svc: 'Сезонная переобувка', drive: 'Плановая работа — выберите удобное время.', bring: 'Второй комплект колёс и секретку.', note: 'Ночью и рано утром обычно спокойнее — без очередей.' },
  { k: 'truck', t: 'Грузовик или бус', svc: 'Грузовой шиномонтаж', drive: 'Позвоните заранее и назовите размер шин.', bring: 'Данные о размере колёс.', note: 'Грузовой шиномонтаж есть — время уточнят по телефону.' },
]
function SosHelper() {
  const [k, setK] = useState('nail')
  const s = SOS.find(x => x.k === k)
  return (
    <section id="sos" className="scroll-mt-16 border-y border-white/10 bg-[#121418] px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <p className={`${D} text-[15px] font-medium tracking-[0.18em] text-[#ffb11b]`}>Полезное · 30 секунд</p>
        <h2 className={`${D} mt-2 text-[clamp(40px,5.6vw,84px)] font-bold leading-[0.9]`}>Что случилось с колесом?</h2>
        <p className="mt-4 max-w-[600px] text-[17px] leading-[1.5] text-white/65">Выберите ситуацию — подскажем, можно ли ехать, что взять с собой и с какой услугой записаться.</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-[380px_1fr]">
          <div className="grid gap-2" role="radiogroup" aria-label="Ситуация">
            {SOS.map(x => (
              <button key={x.k} type="button" role="radio" aria-checked={k === x.k} onClick={() => setK(x.k)}
                className={`flex h-14 items-center justify-between rounded-[14px] border px-5 text-left text-[17px] font-semibold transition-colors ${k === x.k ? 'border-[#ffb11b] bg-[#ffb11b] text-[#0e1013]' : 'border-white/12 bg-white/[.03] hover:border-white/30'}`}>
                {x.t}{k === x.k && <ArrowRight size={18} />}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={k} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="rounded-[22px] border border-white/10 bg-[#171a1f] p-6 md:p-9">
              <p className="text-[15px] text-white/50">Ваша ситуация</p>
              <h3 className={`${D} mt-1 text-[clamp(32px,3.6vw,52px)] font-bold leading-[0.95]`}>{s.t}</h3>
              <dl className="mt-7 grid gap-5 md:grid-cols-3">
                <div className="rounded-[16px] bg-white/[.04] p-5"><dt className="text-[14px] font-semibold text-[#ffb11b]">Можно ли ехать</dt><dd className="mt-2 text-[16px] leading-[1.5]">{s.drive}</dd></div>
                <div className="rounded-[16px] bg-white/[.04] p-5"><dt className="text-[14px] font-semibold text-[#ffb11b]">Что взять</dt><dd className="mt-2 text-[16px] leading-[1.5]">{s.bring}</dd></div>
                <div className="rounded-[16px] bg-white/[.04] p-5"><dt className="text-[14px] font-semibold text-[#ffb11b]">Услуга</dt><dd className="mt-2 text-[16px] leading-[1.5]"><b>{s.svc}</b>. {s.note}</dd></div>
              </dl>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#book" data-svc={s.svc} className="inline-flex h-13 min-h-[52px] items-center gap-2 rounded-[14px] bg-[#ffb11b] px-6 text-[16px] font-bold text-[#0e1013]">Записаться: {s.svc.toLowerCase()} <ArrowRight size={17} /></a>
                <a href={'tel:' + tel(b.phone)} className="inline-flex min-h-[52px] items-center gap-2 rounded-[14px] border border-white/20 px-5 text-[16px] font-bold"><Phone size={17} />Позвонить сейчас</a>
              </div>
              <p className="mt-4 text-[14px] text-white/45">Общие советы. Точное решение мастер примет после осмотра колеса.</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ---------------- balancing machine game ---------------- */
const wrapD = a => ((a % 360) + 540) % 360 - 180
const round5 = g => Math.round(g / 5) * 5
const rnd = () => ({ a: Math.random() * 360, m: 25 + Math.round(Math.random() * 4) * 5 })
function residual(heavy, ws) {
  let x = heavy.m * Math.cos(heavy.a * Math.PI / 180), y = heavy.m * Math.sin(heavy.a * Math.PI / 180)
  ws.forEach(w => { x += w.m * Math.cos(w.a * Math.PI / 180); y += w.m * Math.sin(w.a * Math.PI / 180) })
  const m = Math.hypot(x, y)
  return { m, a: Math.atan2(y, x) * 180 / Math.PI }
}
const pt = (a, r) => [150 + r * Math.sin(a * Math.PI / 180), 150 - r * Math.cos(a * Math.PI / 180)]
function WheelSvg({ rot, ws, shake, onDown }) {
  const lugs = [0, 72, 144, 216, 288]
  return (
    <motion.svg viewBox="0 0 300 300" className="h-full w-full cursor-grab touch-none select-none active:cursor-grabbing" onPointerDown={onDown}
      animate={shake ? { x: [0, -shake, shake, -shake * 0.6, 0], y: [0, shake * 0.5, -shake * 0.5, 0] } : { x: 0, y: 0 }} transition={shake ? { duration: 0.12, repeat: Infinity } : { duration: 0.2 }}
      role="img" aria-label="Колесо на балансировочном станке">
      <defs>
        <radialGradient id="st-rim" cx="40%" cy="35%"><stop offset="0" stopColor="#f4f6f8" /><stop offset=".6" stopColor="#b8bec6" /><stop offset="1" stopColor="#7d848d" /></radialGradient>
      </defs>
      <g transform={`rotate(${rot} 150 150)`}>
        <circle cx="150" cy="150" r="140" fill="#2a2c31" stroke="#3a3d44" strokeWidth="2" />
        <circle cx="150" cy="150" r="112" fill="none" stroke="#1c1d21" strokeWidth="14" />
        {Array.from({ length: 48 }).map((_, i) => { const [x1, y1] = pt(i * 7.5, 128), [x2, y2] = pt(i * 7.5 + 3, 139); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#17181b" strokeWidth="5" strokeLinecap="round" /> })}
        <circle cx="150" cy="150" r="100" fill="url(#st-rim)" />
        <circle cx="150" cy="150" r="92" fill="#2a2d33" />
        {lugs.map(a => <path key={a} d={`M150 150 L${pt(a - 9, 90).join(' ')} L${pt(a + 9, 90).join(' ')} Z`} fill="url(#st-rim)" />)}
        <circle cx="150" cy="150" r="26" fill="url(#st-rim)" stroke="#6b7179" />
        <circle cx="150" cy="150" r="8" fill="#2a2d33" />
        <circle cx={pt(36, 84)[0]} cy={pt(36, 84)[1]} r="4" fill="#111" />
        {ws.map((w, i) => { const [x, y] = pt(w.a, 95); return <motion.rect key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} x={x - 9} y={y - 4} width="18" height="8" rx="2" fill="#e5e7eb" stroke="#0e1013" transform={`rotate(${w.a} ${x} ${y})`} /> })}
      </g>
      <path d="M150 2 l9 14 h-18 Z" fill="#ffb11b" />
      <line x1="150" y1="16" x2="150" y2="62" stroke="#ffb11b" strokeWidth="2" strokeDasharray="3 4" opacity=".8" />
    </motion.svg>
  )
}
function Balancer() {
  const [heavy, setHeavy] = useState(rnd)
  const [ws, setWs] = useState([])
  const [rot, setRot] = useState(0)
  const [phase, setPhase] = useState('idle') // idle | spin | measured
  const drag = useRef(null), svgBox = useRef(null)
  const res = residual(heavy, ws)
  const grams = round5(res.m) <= 0 || res.m < 5 ? 0 : round5(res.m)
  const target = res.a + 180
  // convert vector angle (math, ccw from +x) into wheel-local clockwise-from-top
  const targetLocal = 90 - target
  const err = wrapD(-rot - targetLocal)
  const aligned = Math.abs(err) < 7
  const measured = phase === 'measured'
  const done = measured && grams === 0
  const spin = () => {
    if (phase === 'spin') return
    setPhase('spin')
    const start = performance.now(), from = rot, add = 720 + Math.random() * 360
    const step = t => {
      const p = Math.min(1, (t - start) / 1800), e = 1 - Math.pow(1 - p, 3)
      setRot(from + add * e)
      if (p < 1) requestAnimationFrame(step); else setPhase('measured')
    }
    requestAnimationFrame(step)
  }
  const place = () => {
    if (!measured || grams === 0) return
    // weight goes to the 12 o'clock position, in local coords
    const local = -rot
    const math = 90 - local
    setWs(w => [...w, { a: math, m: grams, local }])
    setPhase('idle')
  }
  const reset = () => { setHeavy(rnd()); setWs([]); setPhase('idle') }
  const angleAt = e => { const r = svgBox.current.getBoundingClientRect(); return Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180 / Math.PI }
  const onDown = e => {
    if (phase === 'spin') return
    e.currentTarget.setPointerCapture?.(e.pointerId)
    drag.current = { a: angleAt(e), rot }
    const move = ev => { if (!drag.current) return; setRot(drag.current.rot + wrapD(angleAt(ev) - drag.current.a)) }
    const up = () => { drag.current = null; window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up) }
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up)
  }
  const nudge = d => phase !== 'spin' && setRot(r => r + d)
  const onKey = e => { if (e.key === 'ArrowLeft') { e.preventDefault(); nudge(-4) } if (e.key === 'ArrowRight') { e.preventDefault(); nudge(4) } }
  const shake = phase === 'spin' ? Math.min(7, res.m / 6) : 0
  const disp = phase === 'measured' ? String(grams).padStart(2, '0') : phase === 'spin' ? '··' : '--'
  // weights stored with math angle; draw in local
  const wsLocal = ws.map(w => ({ a: w.local, m: w.m }))
  let hint = 'Нажмите «Пуск» — станок раскрутит колесо и покажет дисбаланс.'
  if (phase === 'spin') hint = 'Крутим… чувствуете вибрацию?'
  if (measured && grams > 0) hint = aligned ? 'Точка на 12 часах — ставьте грузик.' : 'Поворачивайте колесо (пальцем или стрелками), пока индикатор не загорится зелёным.'
  if (done) hint = 'Ноль. Колесо сбалансировано — так это выглядит и на настоящем станке.'
  return (
    <section id="balance" className="scroll-mt-16 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div>
            <p className={`${D} text-[15px] font-medium tracking-[0.18em] text-[#ffb11b]`}>Попробуйте сами</p>
            <h2 className={`${D} mt-2 text-[clamp(40px,5.6vw,84px)] font-bold leading-[0.9]`}>Отбалансируйте колесо</h2>
            <p className="mt-4 max-w-[520px] text-[17px] leading-[1.5] text-white/65">Так работает балансировочный станок: раскручивает колесо, находит лёгкую сторону и показывает, сколько грамм и куда поставить. Попробуйте добиться нуля.</p>
            <ol className="mt-6 space-y-2 text-[16px] text-white/80">
              {['«Пуск» — станок покажет граммы', 'Поверните колесо до зелёного индикатора', '«Поставить грузик» и снова «Пуск»'].map((t, i) => <li key={t} className="flex items-center gap-3"><span className={`${D} grid h-8 w-8 place-items-center rounded-[8px] bg-white/10 text-[15px] font-bold`}>{i + 1}</span>{t}</li>)}
            </ol>
            <p className="mt-6 text-[15px] text-white/50">По отзывам, здесь точно балансируют и затягивают колёса динамометрическим ключом.</p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-[#171a1f] p-4 shadow-[0_40px_80px_-40px_rgba(0,0,0,.8)] md:p-6" onKeyDown={onKey}>
            <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-3">
              <div className="rounded-[14px] bg-[#0b0c0e] p-3 text-center">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/40">грамм</p>
                <p className={`${D} text-[52px] font-bold leading-none tabular-nums md:text-[64px] ${done ? 'text-[#4ade80]' : 'text-[#ffb11b]'}`} style={{ textShadow: '0 0 18px currentColor' }} aria-live="polite">{disp}</p>
              </div>
              <div className="flex flex-col items-center justify-center gap-1.5 px-1">
                {[0, 1, 2].map(i => <span key={i} className={`h-2.5 w-8 rounded-full transition-colors ${measured && grams > 0 ? (aligned ? 'bg-[#4ade80] shadow-[0_0_10px_#4ade80]' : (Math.abs(err) < 7 + (2 - i) * 25 ? 'bg-[#ffb11b]' : 'bg-white/10')) : done ? 'bg-[#4ade80]' : 'bg-white/10'}`} />)}
              </div>
              <div className="rounded-[14px] bg-[#0b0c0e] p-3 text-center">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/40">позиция</p>
                <p className={`${D} text-[40px] font-bold leading-[1.3] md:text-[48px] ${aligned && measured && grams > 0 ? 'text-[#4ade80]' : 'text-white/80'}`}>
                  {!measured || done ? (done ? 'OK' : '—') : aligned ? '12:00' : err > 0 ? '↻' : '↺'}
                </p>
              </div>
            </div>
            <div ref={svgBox} className="mx-auto my-5 aspect-square w-full max-w-[340px]"><WheelSvg rot={rot} ws={wsLocal} shake={shake} onDown={onDown} /></div>
            <p className="min-h-[48px] text-center text-[16px] text-white/75" role="status">{hint}</p>
            <div className="mt-4 grid grid-cols-[auto_1fr_auto] gap-2">
              <button type="button" aria-label="Повернуть против часовой" onClick={() => nudge(-6)} className="grid h-14 w-14 place-items-center rounded-[14px] bg-white/10 hover:bg-white/15"><RotateCcw size={20} /></button>
              {done
                ? <a href="#book" data-svc="Балансировка" className="flex h-14 items-center justify-center gap-2 rounded-[14px] bg-[#4ade80] text-[16px] font-bold text-[#0e1013]">Записаться на балансировку <ArrowRight size={17} /></a>
                : measured && grams > 0
                  ? <button type="button" onClick={place} disabled={!aligned} className="h-14 rounded-[14px] bg-[#ffb11b] text-[16px] font-bold text-[#0e1013] transition-opacity disabled:opacity-40">Поставить грузик {grams} г</button>
                  : <button type="button" onClick={spin} disabled={phase === 'spin'} className="flex h-14 items-center justify-center gap-2 rounded-[14px] bg-[#ffb11b] text-[16px] font-bold text-[#0e1013] disabled:opacity-50"><Play size={17} fill="currentColor" />Пуск</button>}
              <button type="button" aria-label="Повернуть по часовой" onClick={() => nudge(6)} className="grid h-14 w-14 place-items-center rounded-[14px] bg-white/10 hover:bg-white/15"><RotateCw size={20} /></button>
            </div>
            <button type="button" onClick={reset} className="mx-auto mt-3 block text-[14px] font-semibold text-white/50 underline underline-offset-4">Другое колесо</button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 24h band (kinetic) ---------------- */
const SKY = ['#0e1013', '#0e1013', '#1b1830', '#4a2f45', '#c86b3c', '#e9b46a', '#9cc3d9', '#7fb0cf', '#d9894a', '#3a2440', '#0e1013']
function Hours() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [h, setH] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', v => setH(Math.min(23, Math.floor(v * 24))))
  const bg = useTransform(scrollYProgress, SKY.map((_, i) => i / (SKY.length - 1)), SKY)
  const light = h >= 9 && h <= 16
  return (
    <motion.section ref={ref} aria-label="Работаем круглосуточно" className="relative h-[220vh]" style={{ background: bg }}>
      <div className={`sticky top-0 flex h-[100svh] flex-col items-center justify-center overflow-hidden px-4 text-center transition-colors duration-500 ${light ? 'text-[#0e1013]' : 'text-[#f2efe8]'}`}>
        <p className="text-[16px] font-semibold opacity-70">Сколько бы ни было на часах</p>
        <p className={`${D} mt-2 text-[clamp(120px,26vw,380px)] font-bold leading-[0.85] tabular-nums tracking-[-0.02em]`}>{String(h).padStart(2, '0')}:00</p>
        <p className={`${D} mt-4 text-[clamp(28px,4vw,56px)] font-bold`}>— <span className={light ? 'text-[#0e1013]' : 'text-[#ffb11b]'}>открыто</span></p>
        <div className="mt-8 flex h-2 w-full max-w-[640px] gap-[2px]">{Array.from({ length: 24 }).map((_, i) => <span key={i} className={`flex-1 rounded-full transition-colors ${i <= h ? (light ? 'bg-[#0e1013]' : 'bg-[#ffb11b]') : light ? 'bg-black/15' : 'bg-white/15'}`} />)}</div>
        <p className="mt-6 max-w-[460px] text-[16px] opacity-70">Шиномонтаж и мойка самообслуживания работают круглосуточно. Ночью перед выездом лучше позвонить.</p>
      </div>
    </motion.section>
  )
}

/* ---------------- telegram bot ---------------- */
const MSGS = [
  { me: false, t: 'Шинтайер 24/7. Что нужно?', btn: ['Переобувка', 'Прокол', 'Балансировка'] },
  { me: true, t: 'Переобувка' },
  { me: false, t: 'Когда удобно?', btn: ['Сегодня 22:00', 'Завтра 07:30'] },
  { me: true, t: 'Сегодня 22:00' },
  { me: false, t: 'Записал. Напомню за 2 часа.' },
]
function Bot() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  return (
    <section ref={ref} id="bot" className="scroll-mt-16 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 rounded-[28px] border border-white/10 bg-gradient-to-br from-[#1a1d23] to-[#121418] p-6 md:grid-cols-[1.1fr_1fr] md:p-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-[8px] bg-[#2aabee]/15 px-3 py-1.5 text-[14px] font-semibold text-[#7cc8f2]"><TG width={16} height={16} />Telegram</span>
          <h2 className={`${D} mt-5 text-[clamp(40px,5vw,76px)] font-bold leading-[0.92]`}>Запись через Telegram-бот</h2>
          <p className="mt-4 max-w-[520px] text-[18px] leading-[1.5] text-white/70">Запись в 3 касания — даже ночью, когда неудобно звонить. Бот напомнит за 2 часа, а мастер сразу получит заявку в Telegram.</p>
          <ul className="mt-6 grid gap-2 text-[16px]">
            {[[Check, 'Услуга → время → подтвердить'], [Bell, 'Напоминание за 2 часа'], [Send, 'Заявка сразу у мастера в Telegram']].map(([I, t]) => <li key={t} className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-[8px] bg-white/10 text-[#ffb11b]"><I size={16} /></span>{t}</li>)}
          </ul>
          <a href={BOT} className="mt-8 inline-flex h-14 items-center gap-2 rounded-[14px] bg-[#ffb11b] px-7 text-[17px] font-bold text-[#0e1013]">Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="mx-auto w-full max-w-[360px] rounded-[34px] border border-white/10 bg-black p-3">
          <div className="rounded-[26px] bg-[#17212b] p-4">
            <div className="flex items-center gap-3 border-b border-white/10 pb-3">
              <span className="grid h-10 w-10 place-items-center rounded-full border-[4px] border-white"><span className="h-2 w-2 rounded-full bg-[#ffb11b]" /></span>
              <span><span className="block text-[15px] font-semibold">Шинтайер · запись</span><span className="block text-[13px] text-white/50">бот</span></span>
            </div>
            <div className="mt-4 min-h-[290px] space-y-2.5">
              {MSGS.map((m, k) => (
                <motion.div key={k} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + k * 0.55, ...SPR }} className={m.me ? 'flex justify-end' : ''}>
                  <div className={`max-w-[85%] rounded-[16px] px-3.5 py-2 text-[15px] ${m.me ? 'rounded-br-[5px] bg-[#2b5278]' : 'rounded-bl-[5px] bg-[#182533]'}`}>{m.t}</div>
                  {m.btn && <div className="mt-1.5 flex flex-wrap gap-1.5">{m.btn.map(x => <span key={x} className="rounded-[8px] bg-white/10 px-3 py-1.5 text-[14px]">{x}</span>)}</div>}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const STEPS = [
  ['Позвоните или запишитесь', 'Онлайн на timefree, через бота, по телефону или в Viber. Срочно — просто звоните.'],
  ['Приезжайте', `${b.addr}, ${b.near}. Круглосуточно.`],
  ['Мастер смотрит', 'Скажет, что с колесом и сколько это будет стоить — до начала работ.'],
  ['Едете дальше', 'Балансировка, затяжка динамометрическим ключом — и в путь.'],
]
function How() {
  return (
    <section id="how" className="scroll-mt-16 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <h2 className={`${D} text-[clamp(44px,6vw,88px)] font-bold leading-[0.9]`}>Как работаем</h2>
        <ol className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-5">
          <span aria-hidden="true" className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-[#ffb11b] via-white/20 to-transparent md:block" />
          {STEPS.map(([t, d], k) => (
            <Reveal as="li" key={t} delay={k * 0.08} className="relative">
              <span className={`${D} relative grid h-11 w-11 place-items-center rounded-full bg-[#ffb11b] text-[20px] font-bold text-[#0e1013]`}>{k + 1}</span>
              <h3 className="mt-5 text-[21px] font-bold">{t}</h3>
              <p className="mt-2 text-[16px] leading-[1.5] text-white/60">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- reviews ---------------- */
const FACTS = [
  ['Балансировка', 'Хвалят точную балансировку и затяжку динамометрическим ключом.'],
  ['Советы', 'Подсказывают, какое колесо куда лучше поставить.'],
  ['Без очередей', 'Пишут, что очередей нет, а оплатить можно безналом.'],
  ['Мастер Артём', 'В отзывах по имени отмечают мастера Артёма.'],
]
function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-16 border-t border-white/10 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className={`${D} text-[clamp(44px,6vw,88px)] font-bold leading-[0.9]`}>Отзывы</h2>
            <p className={`${D} mt-8 text-[clamp(110px,14vw,190px)] font-bold leading-[0.8] text-[#ffb11b]`}>{b.rating}</p>
            <p className="mt-4 text-[18px] font-semibold">{b.marks} оценок · {b.rev} отзывов</p>
            <p className="text-[16px] text-white/55">Яндекс Карты</p>
            <a href={`https://yandex.by/maps/org/shintayyer/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-7 inline-flex h-12 items-center gap-2 rounded-[12px] border border-white/20 px-5 text-[15px] font-bold hover:border-white">Читать отзывы <ArrowUpRight size={16} /></a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {FACTS.map(([t, d], k) => (
              <Reveal key={t} delay={k * 0.06} className="rounded-[20px] border border-white/10 bg-[#171a1f] p-6">
                <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[#ffb11b]">{t}</p>
                <p className="mt-3 text-[19px] leading-[1.4]">{d}</p>
              </Reveal>
            ))}
            <p className="text-[14px] text-white/40 sm:col-span-2">Пересказ отзывов с Яндекс Карт.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
const FAQ = [
  ['Вы правда работаете ночью?', 'Да, шиномонтаж и мойка самообслуживания работают круглосуточно. Если едете ночью с конкретной задачей, лучше позвонить перед выездом.'],
  ['Нужна ли запись?', 'Можно приехать и так, но с записью надёжнее — особенно в сезон переобувки. Записаться можно онлайн, через бота или по телефону.'],
  ['Сколько стоит переобувка?', 'Цены на карточке не указаны. Стоимость зависит от размера колёс и типа дисков — мастер назовёт её до начала работ.'],
  ['Можно оплатить картой?', 'По отзывам клиентов, есть безналичная оплата. Уточните при звонке.'],
  ['Делаете грузовые машины?', 'Да, есть грузовой шиномонтаж. Позвоните и назовите размер шин — подскажут по времени.'],
  ['Что взять с собой?', 'Ключ-секретку, если на колёсах секретные болты, и второй комплект колёс для сезонной переобувки.'],
]
function FaqItem({ q, a, open, onClick, id }) {
  return (
    <div className={`rounded-[16px] border transition-colors ${open ? 'border-[#ffb11b]/60 bg-[#171a1f]' : 'border-white/10'}`}>
      <h3>
        <button type="button" onClick={onClick} aria-expanded={open} aria-controls={id} className="flex w-full items-center justify-between gap-4 p-5 text-left text-[18px] font-semibold">
          {q}<motion.span animate={{ rotate: open ? 45 : 0 }} transition={SPR} className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-white/10"><Plus size={18} /></motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden"><p className="px-5 pb-5 text-[16px] leading-[1.55] text-white/70">{a}</p></motion.div>}
      </AnimatePresence>
    </div>
  )
}
function Faq() {
  const [o, setO] = useState(0)
  return (
    <section id="faq" className="scroll-mt-16 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-8 lg:grid-cols-[380px_1fr]">
        <div>
          <h2 className={`${D} text-[clamp(44px,6vw,88px)] font-bold leading-[0.9]`}>Вопросы</h2>
          <p className="mt-4 text-[17px] text-white/65">Быстрее всего — позвонить: <a className="font-bold text-[#ffb11b]" href={'tel:' + tel(b.phone)}>{b.phone}</a></p>
        </div>
        <div className="space-y-2">{FAQ.map(([q, a], k) => <FaqItem key={q} id={'stfaq' + k} q={q} a={a} open={o === k} onClick={() => setO(o === k ? -1 : k)} />)}</div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const QUICK = ['Шиномонтаж', 'Балансировка', 'Ремонт прокола', 'Правка дисков', 'Грузовой шиномонтаж', 'Подбор шин']
const SLOTS = ['Как можно скорее', 'Сегодня вечером', 'Ночью', 'Завтра утром', 'Другое время']
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0)
  const [slot, setSlot] = useState('')
  const [err, setErr] = useState('')
  const nameRef = useRef(null)
  useEffect(() => { if (step === 2) nameRef.current?.focus() }, [step])
  const next = e => {
    e.preventDefault()
    if (step === 0) { if (!bk.s.svc) return setErr('Выберите услугу'); setErr(''); return setStep(1) }
    if (step === 1) { if (!slot) return setErr('Выберите, когда удобно'); setErr(''); return setStep(2) }
    bk.submit()
  }
  const chip = on => `h-12 rounded-[12px] border px-4 text-[16px] font-semibold transition-colors ${on ? 'border-[#ffb11b] bg-[#ffb11b] text-[#0e1013]' : 'border-white/15 hover:border-white/40'}`
  return (
    <section id="book" className="scroll-mt-16 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col rounded-[28px] bg-[#ffb11b] p-7 text-[#0e1013] md:p-10">
          <h2 className={`${D} text-[clamp(44px,6vw,88px)] font-bold leading-[0.9]`}>Запись</h2>
          <p className="mt-4 max-w-[420px] text-[17px] leading-[1.5]">Оставьте заявку — перезвоним и согласуем время. Или выберите окно сами на timefree.</p>
          <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto">
            <a href={b.online} target="_blank" rel="noopener" className="inline-flex h-13 min-h-[52px] items-center gap-2 rounded-[14px] bg-[#0e1013] px-5 text-[16px] font-bold text-white">Онлайн-запись <ArrowUpRight size={17} /></a>
            <a href={b.viber} className="inline-flex min-h-[52px] items-center gap-2 rounded-[14px] border-2 border-[#0e1013] px-5 text-[16px] font-bold"><VB />Viber</a>
          </div>
        </div>
        <div className="rounded-[28px] border border-white/10 bg-[#171a1f] p-6 md:p-9">
          {bk.s.sent ? (
            <div role="status" className="flex min-h-[340px] flex-col items-start justify-center">
              <CheckDraw className="text-[#ffb11b]" />
              <h3 className={`${D} mt-5 text-[40px] font-bold`}>Заявка принята</h3>
              <p className="mt-3 max-w-[420px] text-[17px] text-white/70">Перезвоним и согласуем время. В готовом сайте заявка сразу придёт мастеру в Telegram.</p>
              <button type="button" onClick={() => { bk.reset(); setSlot(''); setStep(0) }} className="mt-6 text-[15px] font-bold text-[#ffb11b] underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex items-center justify-between"><h3 className="text-[22px] font-bold">{['Что нужно?', 'Когда удобно?', 'Куда перезвонить?'][step]}</h3><span className="text-[15px] text-white/50">Шаг {step + 1} из 3</span></div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">{[0, 1, 2].map(k => <span key={k} className="h-1.5 overflow-hidden rounded-full bg-white/10"><motion.span className="block h-full bg-[#ffb11b]" animate={{ width: step >= k ? '100%' : '0%' }} /></span>)}</div>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }} className="mt-6 min-h-[180px]">
                  {step === 0 && <fieldset><legend className="sr-only">Услуга</legend>
                    <div className="flex flex-wrap gap-2">{QUICK.map(q => <button key={q} type="button" aria-pressed={bk.s.svc === q} onClick={() => { bk.upd('svc', q); setErr('') }} className={chip(bk.s.svc === q)}>{q}</button>)}</div>
                    {bk.s.svc && !QUICK.includes(bk.s.svc) && <p className="mt-4 rounded-[12px] bg-white/5 p-3 text-[15px]"><b>Выбрано:</b> {bk.s.svc}</p>}
                  </fieldset>}
                  {step === 1 && <fieldset><legend className="sr-only">Время</legend>
                    <div className="flex flex-wrap gap-2">{SLOTS.map(q => <button key={q} type="button" aria-pressed={slot === q} onClick={() => { setSlot(q); setErr('') }} className={chip(slot === q)}>{q}</button>)}</div>
                    <p className="mt-4 text-[14px] text-white/50">Работаем круглосуточно — точное время согласуем по телефону.</p>
                  </fieldset>}
                  {step === 2 && <div className="space-y-4">
                    <label className="block"><span className="text-[15px] font-semibold">Имя</span>
                      <input ref={nameRef} value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className="mt-1.5 h-14 w-full rounded-[12px] border border-white/15 bg-[#0e1013] px-4 text-[17px] outline-none focus:border-[#ffb11b]" /></label>
                    <label className="block"><span className="text-[15px] font-semibold">Телефон *</span>
                      <input value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby="st-perr"
                        className={`mt-1.5 h-14 w-full rounded-[12px] border bg-[#0e1013] px-4 text-[17px] outline-none focus:border-[#ffb11b] ${bk.s.err ? 'border-[#f87171]' : 'border-white/15'}`} /></label>
                    {bk.s.err && <p id="st-perr" className="text-[15px] font-semibold text-[#f87171]">Проверьте номер: нужно 12 цифр с кодом +375.</p>}
                    <p className="text-[14px] text-white/50">{bk.s.svc} · {slot}</p>
                  </div>}
                </motion.div>
              </AnimatePresence>
              {err && <p role="alert" className="text-[15px] font-semibold text-[#f87171]">{err}</p>}
              <div className="mt-6 flex items-center justify-between gap-3">
                {step ? <button type="button" onClick={() => setStep(step - 1)} className="h-12 px-2 text-[15px] font-semibold">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-14 items-center gap-2 rounded-[14px] bg-[#ffb11b] px-6 text-[17px] font-bold text-[#0e1013] disabled:opacity-60">{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Отправить'} <ArrowRight size={18} /></button>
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
    <section id="contact" className="scroll-mt-16 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-[420px_1fr]">
        <div className="rounded-[28px] border border-white/10 bg-[#171a1f] p-7 md:p-9">
          <h2 className={`${D} text-[clamp(40px,4vw,60px)] font-bold leading-[0.9]`}>Контакты</h2>
          <dl className="mt-7 space-y-5 text-[17px]">
            <div><dt className="text-[14px] font-semibold text-white/50">Адрес</dt><dd className="mt-1 font-semibold">{b.city}, {b.addr}</dd><dd className="text-[15px] text-white/55">{b.near}</dd></div>
            <div><dt className="text-[14px] font-semibold text-white/50">Телефон, Viber</dt><dd className="mt-1"><a href={'tel:' + tel(b.phone)} className="text-[24px] font-bold text-[#ffb11b]">{b.phone}</a></dd></div>
            <div><dt className="flex items-center gap-1.5 text-[14px] font-semibold text-white/50"><Clock size={14} />Часы работы</dt><dd className="mt-1 font-semibold">Круглосуточно</dd></div>
          </dl>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href={b.online} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-[12px] bg-[#ffb11b] px-5 text-[15px] font-bold text-[#0e1013]">Записаться <ArrowUpRight size={16} /></a>
            <a href={`https://yandex.by/maps/?rtext=~${encodeURIComponent('Минск, ' + b.addr)}`} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-[12px] border border-white/20 px-5 text-[15px] font-bold">Маршрут <ArrowUpRight size={16} /></a>
            <a href={b.viber} className="inline-flex h-12 items-center gap-1.5 rounded-[12px] border border-white/20 px-5 text-[15px] font-bold"><VB width={16} height={16} />Viber</a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[28px] md:h-auto md:min-h-[480px]"><MapFrame oid={b.oid} dark /></div>
      </div>
    </section>
  )
}

function App() {
  useSmooth()
  const active = useSpy(['services', 'sos', 'balance', 'bot', 'how', 'reviews', 'faq', 'book', 'contact'])
  return (
    <MotionConfig reducedMotion="user">
      <div className={`relative overflow-x-clip ${F}`} style={{ background: NIGHT, color: TXT }}>
        <Ribbon name={b.name} bg={AMBER} fg={NIGHT} />
        <Header active={active} />
        <main>
          <Hero />
          <Services />
          <SosHelper />
          <Balancer />
          <Hours />
          <Bot />
          <How />
          <Reviews />
          <Faq />
          <Book />
          <Contact />
        </main>
        <footer className="px-4 pb-10 md:px-8">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-[15px] text-white/55">
            <span>© 2026 {b.name} · Концепт сайта — Артём</span>
            <span>{b.city}, {b.addr} · <a href={'tel:' + tel(b.phone)}>{b.phone}</a></span>
          </div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#0e1013]/95 backdrop-blur border-t border-white/10" callCls="rounded-[12px] bg-[#ffb11b] text-[#0e1013] text-[16px]" bookCls="rounded-[12px] border border-white/25 text-white text-[16px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
