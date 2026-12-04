import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useScroll, useTransform, useSpring, useMotionValue, useInView, AnimatePresence, MotionConfig, animate } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, MapPin, Clock, Star, Plus, Minus, Disc3, Wrench, Paintbrush, Gauge, Warehouse, CircleDot, Scale, Activity, Check, FileText, ShieldCheck, Timer, Send, Bell, MessageCircle } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, LineReveal, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, useIsMobile } from '../lib/kit'

const RimScene = lazy(() => import('./stilavto3d'))

const b = {
  name: 'Стиль авто', slug: 'stilavto', addr: 'Слободская ул., 128', floor: 'этаж 1', district: 'Малиновка', city: 'Минск',
  phone: '+375 29 101-80-01', rating: '5,0', marks: 368, rev: 116, oid: '1397889684',
}
const BG = '#ecebe7', PANEL = '#f7f6f3', INK = '#121212', MUTED = 'rgba(18,18,18,.62)', LINE = 'rgba(18,18,18,.12)', ACC = '#8a5d24', ACC_L = '#c99a5b'
const DISP = "font-['Inter_Tight',sans-serif]", SERIF = "font-['Cormorant_Garamond',serif] italic font-semibold"
const go = id => { const el = document.querySelector(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { offset: -72 }) : el.scrollIntoView({ behavior: 'smooth' }) }
const pick = svc => { window.dispatchEvent(new CustomEvent('sa-pick', { detail: { svc } })); go('#book') }
const YREV = `https://yandex.by/maps/org/stil_avto/${b.oid}/reviews/`
const Eyebrow = ({ children }) => <p className="text-[14px] font-semibold uppercase tracking-[.2em]" style={{ color: ACC }}>{children}</p>
const H2 = ({ children, className = '' }) => <h2 className={`${DISP} text-[clamp(32px,4.6vw,68px)] font-bold leading-[1] tracking-[-0.035em] ${className}`}>{children}</h2>

/* ---------------- hero film ---------------- */
const R = [[0.08, 0.28], [0.32, 0.52], [0.56, 0.74], [0.78, 0.96]]
const CH = [
  { k: 'Осмотр', t: 'Сначала — честный осмотр', d: 'Бордюрные царапины, сколы, биение. Мастер покажет, что можно исправить, и прямо скажет о рисках.' },
  { k: 'Правка', t: 'Правка геометрии', d: 'Диск перестаёт бить в руль. Если правка рискованна для конкретного диска — предупредим до начала работ.' },
  { k: 'Покраска', t: 'Восстановление и покраска', d: 'Кромка, спицы, полностью — в исходный цвет или в новый. Оттенок обсудим заранее.' },
  { k: 'Шиномонтаж', t: 'Шина, балансировка — и в путь', d: 'Монтаж, балансировка, датчики давления. Можно оставить комплект на хранение.' },
]
function Chapter({ p, i, c }) {
  const [a, z] = R[i]
  const o = useTransform(p, [a - 0.04, a + 0.01, z - 0.01, z + 0.03], [0, 1, 1, 0])
  const y = useTransform(p, [a - 0.04, a + 0.01, z - 0.01, z + 0.03], [30, 0, 0, -20])
  const pe = useTransform(o, v => (v > 0.6 ? 'auto' : 'none'))
  return (
    <motion.div style={{ opacity: o, y, pointerEvents: pe }} className="absolute inset-0 flex flex-col justify-center">
      <p className="text-[14px] font-semibold uppercase tracking-[.2em]" style={{ color: ACC }}>{String(i + 1).padStart(2, '0')} — {c.k}</p>
      <h2 className={`${DISP} mt-5 text-[clamp(38px,4.4vw,68px)] font-bold leading-[1] tracking-[-0.035em]`}>{c.t}</h2>
      <p className="mt-6 max-w-[440px] text-[19px] leading-relaxed" style={{ color: MUTED }}>{c.d}</p>
      <a href="#book" className="mt-8 inline-flex h-14 w-fit items-center gap-2 rounded-full px-7 text-[17px] font-semibold text-white hover:opacity-90" style={{ background: INK }}>Записаться <ArrowRight size={18} /></a>
    </motion.div>
  )
}
function Ticks({ p, top }) {
  return (
    <div className="flex gap-6">
      {CH.map((c, i) => <Tick key={c.k} p={p} i={i} c={c} top={top} />)}
    </div>
  )
}
function Tick({ p, i, c, top }) {
  const [a, z] = R[i]
  const fill = useTransform(p, [a - 0.05, z], [0, 1])
  const jump = () => { const y = top() + ((a + z) / 2) * (window.innerHeight * 1.6); window.__lenis ? window.__lenis.scrollTo(y) : window.scrollTo({ top: y, behavior: 'smooth' }) }
  return (
    <button type="button" onClick={jump} className="min-w-0 flex-1 text-left">
      <span className="block h-[2px] w-full overflow-hidden" style={{ background: LINE }}><motion.span style={{ scaleX: fill, background: INK }} className="block h-full origin-left" /></span>
      <span className="mt-3 block truncate text-[15px] font-semibold" style={{ color: MUTED }}>{String(i + 1).padStart(2, '0')} {c.k}</span>
    </button>
  )
}
function LiteRim() {
  return (
    <svg viewBox="0 0 300 300" className="mx-auto h-full max-h-[460px] w-auto" aria-hidden="true">
      <defs><radialGradient id="sa-g" cx="40%" cy="35%"><stop offset="0" stopColor="#9a9da3" /><stop offset="1" stopColor="#3d3f44" /></radialGradient></defs>
      <circle cx="150" cy="150" r="140" fill="#1a1b1e" /><circle cx="150" cy="150" r="104" fill="url(#sa-g)" /><circle cx="150" cy="150" r="88" fill="#2b2c30" />
      {[0, 1, 2, 3, 4].map(i => <g key={i} transform={`rotate(${i * 72} 150 150)`}><path d="M144 120 L136 66 L146 64 L150 120Z M156 120 L164 66 L154 64 L150 120Z" fill="url(#sa-g)" /></g>)}
      <circle cx="150" cy="150" r="26" fill="url(#sa-g)" /><circle cx="150" cy="150" r="9" fill="#141416" />
    </svg>
  )
}
function Rating({ className = '' }) {
  return (
    <a href={YREV} target="_blank" rel="noopener" className={'inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[17px] font-semibold hover:underline ' + className}>
      <span className="flex gap-0.5" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={17} fill={ACC} stroke={ACC} />)}</span>
      {b.rating} · {b.marks} оценок · {b.rev} отзывов на Яндекс Картах
    </a>
  )
}
function Hero({ lite }) {
  const ref = useRef(null)
  const mob = useIsMobile()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const sp = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 })
  const auto = useMotionValue(0)
  useEffect(() => {
    if (!mob || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = animate(auto, [0.05, 0.2, 0.45, 0.62, 0.75, 0.92, 1, 0.05], { duration: 22, repeat: Infinity, ease: 'easeInOut' })
    return () => c.stop()
  }, [mob])
  const near = useInView(ref, { margin: '200px 0px' })
  const heroO = useTransform(sp, [0, 0.07], [1, 0])
  const heroY = useTransform(sp, [0, 0.07], [0, -30])
  const heroPE = useTransform(sp, v => (v < 0.05 ? 'auto' : 'none'))
  const top = () => (ref.current ? ref.current.getBoundingClientRect().top + window.scrollY : 0)
  const intro = (
    <>
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-semibold uppercase tracking-[.16em]" style={{ color: MUTED }}>
        <span style={{ color: ACC }}>Диски и шиномонтаж</span><span aria-hidden="true">·</span><span>{b.district}, {b.addr}</span>
      </p>
      <h1 className={`${DISP} mt-5 text-[clamp(44px,6.2vw,96px)] font-bold leading-[.95] tracking-[-0.045em]`}>
        <LineReveal delay={0.05}>Вернём дискам</LineReveal>
        <LineReveal delay={0.13}><span className={`${SERIF} text-[1.12em] tracking-[-0.01em]`} style={{ color: ACC }}>заводской</span> вид</LineReveal>
      </h1>
      <p className="mt-6 max-w-[500px] text-[19px] leading-relaxed" style={{ color: MUTED }}>Восстановление, покраска и правка дисков. Шиномонтаж, балансировка, хранение шин, датчики давления.</p>
      <Rating className="mt-6" />
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a href="#book" className="inline-flex h-16 items-center justify-center gap-2 rounded-full px-8 text-[19px] font-semibold text-white hover:opacity-90" style={{ background: INK }}>Записаться <ArrowRight size={20} /></a>
        <a href={'tel:' + tel(b.phone)} className="inline-flex h-16 items-center justify-center gap-3 rounded-full border px-7 text-[19px] font-semibold hover:bg-white" style={{ borderColor: 'rgba(18,18,18,.25)' }}><Phone size={20} />{b.phone}</a>
      </div>
    </>
  )
  if (mob) return (
    <section ref={ref} id="top" className="relative px-5 pb-12 pt-8">
      {intro}
      <div className="relative mt-8 h-[320px] overflow-hidden rounded-[28px]" style={{ background: 'radial-gradient(70% 70% at 50% 40%, #fbfaf8, #dedcd6)' }}>
        {lite ? <div className="h-full p-6"><LiteRim /></div> : near && <Suspense fallback={null}><RimScene progress={auto} active={near} /></Suspense>}
        <MobCap p={auto} />
      </div>
    </section>
  )
  return (
    <section ref={ref} id="top" className="relative h-[260vh]">
      <div className="sticky top-[72px] h-[calc(100svh-72px)] overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(45% 60% at 72% 48%, #fbfaf8 0%, #ecebe7 70%)' }} />
        <div className="absolute inset-0">{lite ? <div className="absolute inset-y-10 right-[6%] w-[44%]"><LiteRim /></div> : near && <Suspense fallback={null}><RimScene progress={sp} active={near} /></Suspense>}</div>
        <div className="relative mx-auto flex h-full max-w-[1320px] flex-col px-10 pb-8">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 w-[min(580px,48%)]">
              <motion.div style={{ opacity: heroO, y: heroY, pointerEvents: heroPE }} className="flex h-full flex-col justify-center">
                {intro}
                <a href="#damage" className="mt-6 w-fit text-[16px] font-semibold underline decoration-2 underline-offset-4" style={{ color: MUTED, textDecorationColor: ACC_L }}>Пропустить → отметить повреждение</a>
              </motion.div>
              {CH.map((c, i) => <Chapter key={c.k} p={sp} i={i} c={c} />)}
            </div>
          </div>
          <Ticks p={sp} top={top} />
        </div>
      </div>
    </section>
  )
}
function MobCap({ p }) {
  const [i, setI] = useState(0)
  useEffect(() => p.on('change', v => { const k = R.findIndex(([a, z]) => v >= a - 0.03 && v <= z + 0.03); if (k >= 0) setI(k) }), [p])
  return (
    <AnimatePresence mode="wait"><motion.p key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute inset-x-5 bottom-4 flex items-center gap-2 text-[15px] font-semibold">
      <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: ACC }} /><span className="truncate">{String(i + 1).padStart(2, '0')} · {CH[i].t}</span>
    </motion.p></AnimatePresence>
  )
}

/* ---------------- damage map (value feature) ---------------- */
const ZONES = {
  lip: { t: 'Кромка обода', w: 'Восстановление кромки', d: 'Царапины о бордюр, задиры по краю.' },
  spokes: { t: 'Спицы', w: 'Покраска дисков', d: 'Сколы, облезшая краска, коррозия.' },
  hub: { t: 'Центр диска', w: 'Покраска дисков', d: 'Потёртости у ступицы и колпачка.' },
}
const SYMS = [
  { k: 'beat', t: 'Бьёт в руль, вибрация', w: 'Правка дисков + балансировка' },
  { k: 'crack', t: 'Вижу трещину', w: 'Осмотр трещины — скажем честно, есть ли смысл' },
  { k: 'color', t: 'Хочу другой цвет', w: 'Покраска дисков' },
  { k: 'tpms', t: 'Горит датчик давления', w: 'Замена датчиков давления' },
]
const FINS = [['graphite', 'Графит', '#55585e'], ['silver', 'Серебро', '#cfd2d6'], ['gloss', 'Чёрный глянец', '#141416'], ['matte', 'Чёрный мат', '#2a2a2c'], ['bronze', 'Бронза', '#8f6b3e'], ['white', 'Белый', '#e9e7e2']]
const SIZES = ['R14', 'R15', 'R16', 'R17', 'R18', 'R19', 'R20+']
function Zone({ id, on, toggle, children }) {
  return (
    <g role="checkbox" aria-checked={on} aria-label={ZONES[id].t} tabIndex={0} onClick={() => toggle(id)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(id) } }}
      className="cursor-pointer outline-none [&:focus-visible]:opacity-80" style={{ transition: 'fill .25s' }} fill={on ? ACC_L : '#d9d7d1'} stroke={on ? ACC : '#9b978f'} strokeWidth="1.5">
      {children}
    </g>
  )
}
function RimMap({ zones, toggle }) {
  return (
    <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-[380px]">
      <circle cx="150" cy="150" r="146" fill="#1c1d20" />
      <Zone id="lip" on={zones.lip} toggle={toggle}><path fillRule="evenodd" d="M150 16a134 134 0 1 1 0 268a134 134 0 1 1 0-268Zm0 20a114 114 0 1 0 0 228a114 114 0 1 0 0-228Z" /></Zone>
      <circle cx="150" cy="150" r="113" fill="#2c2d31" />
      <Zone id="spokes" on={zones.spokes} toggle={toggle}>
        {[0, 1, 2, 3, 4].map(i => <path key={i} transform={`rotate(${i * 72} 150 150)`} d="M143 118 L132 40 L146 38 L150 118Z M157 118 L168 40 L154 38 L150 118Z" />)}
      </Zone>
      <Zone id="hub" on={zones.hub} toggle={toggle}><circle cx="150" cy="150" r="32" /></Zone>
      <circle cx="150" cy="150" r="10" fill="#141416" pointerEvents="none" />
    </svg>
  )
}
function Damage({ lite }) {
  const [zones, setZones] = useState({ lip: true, spokes: false, hub: false })
  const [syms, setSyms] = useState([])
  const [qty, setQty] = useState(4), [size, setSize] = useState('R17'), [fin, setFin] = useState('graphite')
  const ref = useRef(null), near = useInView(ref, { margin: '200px 0px' })
  const toggle = id => setZones(z => ({ ...z, [id]: !z[id] }))
  const works = [...new Set([...Object.keys(zones).filter(k => zones[k]).map(k => ZONES[k].w), ...SYMS.filter(s => syms.includes(s.k)).map(s => s.w)])]
  const painting = works.some(w => w.startsWith('Покраска'))
  const finName = FINS.find(f => f[0] === fin)[1]
  const summary = `${works.join(' + ') || 'Осмотр дисков'} · ${qty} ${qty === 1 ? 'диск' : 'диска'} ${size}${painting ? ' · цвет: ' + finName.toLowerCase() : ''}`
  return (
    <section id="damage" ref={ref} className="px-5 py-24 md:px-10 md:py-32" style={{ background: INK, color: '#f3f1ec' }}>
      <div className="mx-auto max-w-[1240px]">
        <p className="text-[14px] font-semibold uppercase tracking-[.2em]" style={{ color: ACC_L }}>Карта повреждений</p>
        <div className="mt-3 grid gap-6 md:grid-cols-[1.2fr_.8fr] md:items-end">
          <H2>Покажите, <span className={`${SERIF} tracking-normal`} style={{ color: ACC_L }}>где болит</span> у диска</H2>
          <p className="text-[18px] leading-relaxed text-white/65">Отметьте зоны и симптомы — соберём понятную заявку. Мастер увидит её до вашего приезда, а точную стоимость назовёт после осмотра.</p>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[28px] border border-white/10 bg-white/[.03] p-6 md:p-8">
            <p className="text-[16px] font-semibold text-white/70">1. Нажмите на зону диска</p>
            <div className="mt-4"><RimMap zones={zones} toggle={toggle} /></div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {Object.entries(ZONES).map(([k, z]) => (
                <button key={k} type="button" aria-pressed={zones[k]} onClick={() => toggle(k)} className={`min-h-[44px] rounded-full border px-4 text-[15px] font-semibold transition-colors ${zones[k] ? 'border-transparent text-[#121212]' : 'border-white/20 text-white/80 hover:border-white/50'}`} style={zones[k] ? { background: ACC_L } : undefined}>{z.t}</button>
              ))}
            </div>
            <p className="mt-6 text-[16px] font-semibold text-white/70">2. Что ещё замечаете</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {SYMS.map(s => { const on = syms.includes(s.k); return (
                <button key={s.k} type="button" aria-pressed={on} onClick={() => setSyms(v => on ? v.filter(x => x !== s.k) : [...v, s.k])} className={`flex min-h-[52px] items-center gap-3 rounded-2xl border px-4 text-left text-[16px] font-semibold transition-colors ${on ? 'border-[#c99a5b] bg-[#c99a5b]/15' : 'border-white/15 hover:border-white/40'}`}>
                  <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border ${on ? 'border-[#c99a5b] bg-[#c99a5b] text-[#121212]' : 'border-white/40'}`}>{on && <Check size={14} strokeWidth={3} />}</span>{s.t}
                </button>) })}
            </div>
          </div>
          <div className="flex flex-col rounded-[28px] border border-white/10 bg-white/[.03] p-6 md:p-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-[16px] font-semibold text-white/70">3. Сколько дисков</p>
                <div className="mt-3 grid grid-cols-4 gap-2">{[1, 2, 3, 4].map(n => <button key={n} type="button" aria-pressed={qty === n} onClick={() => setQty(n)} className={`h-12 rounded-xl border text-[17px] font-bold ${qty === n ? 'border-white bg-white text-[#121212]' : 'border-white/20 hover:border-white/50'}`}>{n}</button>)}</div>
              </div>
              <div>
                <label htmlFor="sa-size" className="text-[16px] font-semibold text-white/70">Радиус</label>
                <select id="sa-size" value={size} onChange={e => setSize(e.target.value)} className="mt-3 h-12 w-full rounded-xl border border-white/20 bg-[#1d1d20] px-4 text-[17px] font-semibold text-white outline-none focus:border-[#c99a5b]">{SIZES.map(s => <option key={s}>{s}</option>)}</select>
              </div>
            </div>
            <div className="relative mt-6 h-[230px] overflow-hidden rounded-2xl" style={{ background: 'radial-gradient(70% 80% at 50% 40%, #f4f2ee, #cfccc5)' }}>
              {lite ? <div className="h-full p-5"><LiteRim /></div> : near && <Suspense fallback={null}><RimScene progress={null} still finish={fin} active={near} /></Suspense>}
              {!painting && <p className="absolute inset-x-0 bottom-3 text-center text-[14px] font-semibold text-[#121212]/60">Цвет выбирается, если нужна покраска</p>}
            </div>
            <div className={`mt-4 transition-opacity ${painting ? '' : 'pointer-events-none opacity-40'}`} aria-disabled={!painting}>
              <p className="text-[16px] font-semibold text-white/70">4. Цвет после покраски <span className="font-normal text-white/45">— ориентир, оттенок подберём вживую</span></p>
              <div className="mt-3 flex flex-wrap gap-2">{FINS.map(([k, t, c]) => (
                <button key={k} type="button" aria-pressed={fin === k} onClick={() => setFin(k)} className={`flex h-11 items-center gap-2 rounded-full border pl-1.5 pr-4 text-[15px] font-semibold ${fin === k ? 'border-white' : 'border-white/15 hover:border-white/40'}`}>
                  <span className="h-8 w-8 rounded-full border border-white/20" style={{ background: c }} />{t}
                </button>))}</div>
            </div>
            <div className="mt-auto pt-6">
              <div className="rounded-2xl bg-white p-5 text-[#121212]">
                <p className="text-[14px] font-semibold uppercase tracking-[.16em]" style={{ color: ACC }}>Ваша заявка</p>
                <ul className="mt-2 space-y-1 text-[17px] font-semibold">{(works.length ? works : ['Осмотр дисков']).map(w => <li key={w} className="flex gap-2"><Check size={18} className="mt-1 shrink-0" style={{ color: ACC }} />{w}</li>)}</ul>
                <p className="mt-2 text-[15px]" style={{ color: MUTED }}>{qty} {qty === 1 ? 'диск' : 'диска'} {size}{painting ? ' · ' + finName.toLowerCase() : ''} · цена — после осмотра</p>
                <button type="button" onClick={() => pick(summary)} className="mt-4 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full text-[17px] font-semibold text-white" style={{ background: INK }}>Записаться с этой заявкой <ArrowRight size={18} /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
const SVC = [
  { t: 'Восстановление дисков', d: 'Убираем бордюрные царапины и задиры, выравниваем кромку.', I: Disc3, time: 'срок — после осмотра' },
  { t: 'Покраска дисков', d: 'В заводской или новый цвет. Оттенок согласуем заранее.', I: Paintbrush, time: 'срок — после осмотра' },
  { t: 'Правка дисков', d: 'Исправляем геометрию. О рисках для конкретного диска скажем честно.', I: Wrench, time: 'после диагностики' },
  { t: 'Шиномонтаж', d: 'Сезонная переобувка и монтаж шин на диски.', I: CircleDot, time: 'обычно до часа' },
  { t: 'Балансировка', d: 'Чтобы руль не дрожал на скорости.', I: Scale, time: 'вместе с монтажом' },
  { t: 'Ремонт проколов', d: 'Найдём место прокола и восстановим герметичность.', I: Activity, time: 'обычно быстро' },
  { t: 'Хранение шин', d: 'Оставьте сезонный комплект — заберёте к переобувке.', I: Warehouse, time: 'условия — по телефону' },
  { t: 'Датчики давления', d: 'Замена и настройка датчиков TPMS.', I: Gauge, time: 'уточним по модели' },
]
function Services() {
  return (
    <section id="services" className="px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Услуги</Eyebrow>
        <div className="mt-3 grid gap-6 md:grid-cols-[1.2fr_.8fr] md:items-end">
          <H2>Диски и шины<br /><span className={`${SERIF} tracking-normal`} style={{ color: ACC }}>в одном месте</span></H2>
          <p className="text-[18px] leading-relaxed" style={{ color: MUTED }}>Цены на карточке не опубликованы — стоимость назовём по телефону или после осмотра, до начала работ.</p>
        </div>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SVC.map((s, i) => (
            <Reveal key={s.t} delay={(i % 4) * 0.05} className="group flex flex-col rounded-[24px] border p-6 transition-shadow hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,.35)]" style={{ background: PANEL, borderColor: LINE }}>
              <span className="grid h-12 w-12 place-items-center rounded-full" style={{ background: i < 3 ? INK : '#e3e1dc', color: i < 3 ? '#f3f1ec' : INK }}><s.I size={22} /></span>
              <h3 className={`${DISP} mt-6 text-[22px] font-bold leading-tight tracking-[-0.02em]`}>{s.t}</h3>
              <p className="mt-2 flex-1 text-[16px] leading-relaxed" style={{ color: MUTED }}>{s.d}</p>
              <p className="mt-5 flex items-center gap-2 text-[15px]" style={{ color: MUTED }}><Clock size={16} />{s.time}</p>
              <button type="button" onClick={() => pick(s.t)} className="mt-5 inline-flex h-12 items-center justify-center gap-1.5 rounded-full border text-[16px] font-semibold transition-colors hover:bg-[#121212] hover:text-white" style={{ borderColor: 'rgba(18,18,18,.25)' }}>Записаться</button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const HOW = [
  { t: 'Заявка', d: 'Отметьте повреждения на карте или просто позвоните.' },
  { t: 'Осмотр', d: 'Мастер смотрит диск вживую и честно говорит, что реально исправить.' },
  { t: 'Согласование', d: 'Объём работ, срок и цена — до начала. Без сюрпризов.' },
  { t: 'Готово', d: 'Забираете колёса. Для авто на фирму оформим акт.' },
]
function How() {
  return (
    <section id="how" className="border-t px-5 py-24 md:px-10 md:py-32" style={{ borderColor: LINE }}>
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Как мы работаем</Eyebrow>
        <H2 className="mt-3 max-w-[820px]">Четыре шага. Цена — <span className={`${SERIF} tracking-normal`} style={{ color: ACC }}>до начала</span> работ</H2>
        <ol className="mt-14 grid gap-3 md:grid-cols-4">
          {HOW.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.07} className="relative overflow-hidden rounded-[24px] border p-7" style={{ borderColor: LINE, background: i === 3 ? INK : PANEL, color: i === 3 ? '#f3f1ec' : INK }}>
              <span className={`${DISP} block text-[64px] font-bold leading-none tracking-[-0.05em]`} style={{ color: i === 3 ? ACC_L : 'rgba(18,18,18,.14)' }}>{i + 1}</span>
              <h3 className={`${DISP} mt-6 text-[23px] font-bold tracking-[-0.02em]`}>{s.t}</h3>
              <p className="mt-2 text-[17px] leading-relaxed opacity-75">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- proof ---------------- */
function Proof() {
  return (
    <section id="reviews" className="px-5 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Отзывы и рейтинг</Eyebrow>
        <H2 className="mt-3">Что говорят клиенты</H2>
        <div className="mt-12 grid gap-3 md:grid-cols-6">
          <Reveal className="relative overflow-hidden rounded-[28px] p-8 text-[#f3f1ec] md:col-span-3 md:row-span-2 md:p-10" style={{ background: `radial-gradient(90% 80% at 100% 0%, rgba(201,154,91,.35), ${INK} 60%)` }}>
            <p className="text-[16px] font-semibold text-white/70">Яндекс Карты</p>
            <p className={`${DISP} mt-4 text-[clamp(110px,14vw,200px)] font-bold leading-[.85] tracking-[-0.06em]`}>{b.rating}</p>
            <div className="mt-5 flex gap-1.5" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={26} fill={ACC_L} stroke={ACC_L} />)}</div>
            <p className="mt-4 text-[20px]">{b.marks} оценок · {b.rev} отзывов</p>
            <a href={YREV} target="_blank" rel="noopener" className="mt-8 inline-flex h-14 items-center gap-2 rounded-full border border-white/30 px-6 text-[17px] font-semibold hover:bg-white hover:text-[#121212]">Читать отзывы <ArrowUpRight size={18} /></a>
          </Reveal>
          <Reveal delay={0.05} className="rounded-[28px] border p-7 md:col-span-3" style={{ borderColor: LINE, background: PANEL }}>
            <ShieldCheck size={28} style={{ color: ACC }} /><h3 className={`${DISP} mt-5 text-[24px] font-bold tracking-[-0.02em]`}>Честно объясняют риски</h3>
            <p className="mt-2 text-[17px] leading-relaxed" style={{ color: MUTED }}>В отзывах отмечают: перед правкой мастер прямо говорит, чем она может обернуться для конкретного диска.</p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[28px] border p-7 md:col-span-2" style={{ borderColor: LINE, background: PANEL }}>
            <Timer size={28} style={{ color: ACC }} /><h3 className={`${DISP} mt-5 text-[21px] font-bold tracking-[-0.02em]`}>Быстро и дружелюбно</h3>
            <p className="mt-2 text-[16px] leading-relaxed" style={{ color: MUTED }}>Ожидание клиенты оценивают положительно.</p>
          </Reveal>
          <Reveal delay={0.15} className="rounded-[28px] border p-7 md:col-span-1" style={{ borderColor: LINE, background: '#e3e1dc' }}>
            <FileText size={28} style={{ color: ACC }} /><h3 className={`${DISP} mt-5 text-[19px] font-bold leading-tight`}>Акт для авто на фирму</h3>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- telegram bot ---------------- */
function Bot() {
  const msgs = [['bot', 'Здравствуйте! Что нужно сделать?'], ['me', 'Покраска дисков'], ['bot', 'Завтра свободно 10:00, 14:30, 17:00'], ['me', '14:30'], ['bot', 'Готово. Напомню за 2 часа до визита.']]
  return (
    <section id="bot" className="px-5 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 overflow-hidden rounded-[32px] border p-7 md:grid-cols-[1.1fr_.9fr] md:p-14" style={{ borderColor: LINE, background: PANEL }}>
        <div>
          <Eyebrow>Запись через Telegram-бот</Eyebrow>
          <H2 className="mt-3 text-[clamp(30px,3.8vw,54px)]">Запись в три касания</H2>
          <p className="mt-5 max-w-[480px] text-[18px] leading-relaxed" style={{ color: MUTED }}>Услуга → день → время. Бот напомнит клиенту за 2 часа до визита, а владелец сразу получит запись в Telegram — без пропущенных звонков и переписок.</p>
          <ul className="mt-6 space-y-2 text-[17px]">
            <li className="flex items-center gap-3"><Send size={18} style={{ color: ACC }} />3 касания до записи</li>
            <li className="flex items-center gap-3"><Bell size={18} style={{ color: ACC }} />Напоминание за 2 часа</li>
            <li className="flex items-center gap-3"><MessageCircle size={18} style={{ color: ACC }} />Заявка сразу у владельца</li>
          </ul>
          <a href={`/portfolio/bot/?b=${b.slug}`} target="_blank" rel="noopener" className="mt-8 inline-flex h-14 items-center gap-2 rounded-full px-7 text-[17px] font-semibold text-white hover:opacity-90" style={{ background: '#229ED9' }}>Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="mx-auto w-full max-w-[340px] rounded-[36px] border-[10px] border-[#121212] bg-[#dfe7ee] p-4 shadow-[0_40px_80px_-40px_rgba(0,0,0,.5)]">
          <p className="mb-3 text-center text-[14px] font-semibold text-[#121212]/60">Стиль авто · бот записи</p>
          <div className="space-y-2">
            {msgs.map(([who, t], i) => (
              <Reveal key={i} delay={i * 0.12} className={`flex ${who === 'me' ? 'justify-end' : ''}`}>
                <span className={`max-w-[82%] rounded-2xl px-3.5 py-2 text-[15px] leading-snug ${who === 'me' ? 'bg-[#d7f5c3] text-[#121212]' : 'bg-white text-[#121212]'}`}>{t}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const DAYS = ['Сегодня', 'Завтра', 'На этой неделе']
const TIMES = [['Утро', 'до 12:00'], ['День', '12:00–17:00'], ['Вечер', 'после 17:00']]
function Chip({ on, onClick, children, className = '' }) {
  return (
    <button type="button" aria-pressed={!!on} onClick={onClick}
      className={`min-h-[56px] rounded-2xl border px-4 py-3 text-left text-[17px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212] ${on ? 'border-[#121212] bg-[#121212] text-white' : 'border-[#121212]/15 bg-white hover:border-[#121212]/50'} ${className}`}>{children}</button>
  )
}
const inputCls = 'mt-2 h-16 w-full rounded-2xl border bg-white px-5 text-[18px] outline-none placeholder:text-[#121212]/35 focus:border-[#121212]'
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0), [day, setDay] = useState(''), [time, setTime] = useState(''), [custom, setCustom] = useState(''), [err, setErr] = useState('')
  const head = useRef(null)
  useEffect(() => { if (step) head.current?.focus() }, [step])
  useEffect(() => {
    const h = e => { const s = e.detail.svc; if (!SVC.some(x => x.t === s)) setCustom(s); bk.upd('svc', s); setStep(0); setErr('') }
    window.addEventListener('sa-pick', h); return () => window.removeEventListener('sa-pick', h)
  }, [])
  const next = e => {
    e.preventDefault()
    if (step === 0 && !bk.s.svc) return setErr('Выберите услугу')
    if (step === 1 && (!day || !time)) return setErr('Выберите день и время')
    setErr('')
    if (step < 2) setStep(step + 1); else bk.submit()
  }
  const titles = ['Что сделать?', 'Когда удобно?', 'Куда перезвонить?']
  return (
    <section id="book" className="border-t px-5 py-24 md:px-10 md:py-32" style={{ borderColor: LINE, background: '#e4e2dd' }}>
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Eyebrow>Запись</Eyebrow>
          <H2 className="mt-3">Запишитесь — <span className={`${SERIF} tracking-normal`} style={{ color: ACC }}>без очереди</span></H2>
          <p className="mt-6 max-w-[420px] text-[18px] leading-relaxed" style={{ color: MUTED }}>Три шага — перезвоним и подтвердим время. Чаще всего людно около 18:00 — если можете, выбирайте утро или день.</p>
          <a href={'tel:' + tel(b.phone)} className="mt-8 flex items-center gap-5 rounded-[24px] border bg-white p-6 transition-shadow hover:shadow-lg" style={{ borderColor: LINE }}>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full text-white" style={{ background: INK }}><Phone size={24} /></span>
            <span><span className="block text-[15px] font-semibold" style={{ color: MUTED }}>Или позвоните</span><span className="block text-[24px] font-bold tracking-[-0.01em]">{b.phone}</span></span>
          </a>
        </div>
        <div className="rounded-[28px] border bg-[#f7f6f3] p-6 md:p-10" style={{ borderColor: LINE }}>
          {bk.s.sent ? (
            <div className="py-10 text-center" role="status">
              <CheckDraw className="mx-auto" size={84} />
              <p className={`${DISP} mt-6 text-[34px] font-bold tracking-[-0.03em]`}>Заявка принята</p>
              <p className="mx-auto mt-3 max-w-[440px] text-[18px] leading-relaxed" style={{ color: MUTED }}>Перезвоним и подтвердим время. В готовом сайте заявка сразу придёт вам в Telegram.</p>
              <button type="button" onClick={() => { bk.reset(); setStep(0); setDay(''); setTime(''); setCustom('') }} className="mt-8 h-12 text-[17px] font-semibold underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex gap-2" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} className="h-1 flex-1 rounded-full" style={{ background: i <= step ? INK : 'rgba(18,18,18,.12)' }} />)}</div>
              <p className="mt-4 text-[15px] font-semibold" style={{ color: MUTED }}>Шаг {step + 1} из 3</p>
              <h3 ref={head} tabIndex={-1} className={`${DISP} mb-6 mt-1 text-[28px] font-bold tracking-[-0.02em] outline-none`}>{titles[step]}</h3>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.2 }}>
                  {step === 0 && (<div className="grid gap-2 sm:grid-cols-2">
                    {custom && <Chip on={bk.s.svc === custom} onClick={() => bk.upd('svc', custom)} className="sm:col-span-2"><span className="block text-[14px] font-semibold opacity-70">С карты повреждений</span>{custom}</Chip>}
                    {SVC.map(s => <Chip key={s.t} on={bk.s.svc === s.t} onClick={() => { bk.upd('svc', s.t); setErr('') }}>{s.t}</Chip>)}
                  </div>)}
                  {step === 1 && (<>
                    <p className="text-[16px] font-bold">День</p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">{DAYS.map(d => <Chip key={d} on={day === d} onClick={() => { setDay(d); setErr('') }} className="text-center">{d}</Chip>)}</div>
                    <p className="mt-6 text-[16px] font-bold">Время</p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">{TIMES.map(([t, d]) => <Chip key={t} on={time === t} onClick={() => { setTime(t); setErr('') }}><span className="block">{t}</span><span className="block text-[15px] font-normal opacity-70">{d}{t === 'Вечер' ? ' · пик ~18:00' : ''}</span></Chip>)}</div>
                  </>)}
                  {step === 2 && (<div className="space-y-5">
                    <div><label htmlFor="sa-name" className="text-[16px] font-bold">Как к вам обращаться</label>
                      <input id="sa-name" value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className={inputCls + ' border-[#121212]/15'} /></div>
                    <div><label htmlFor="sa-phone" className="text-[16px] font-bold">Телефон</label>
                      <input id="sa-phone" value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby={bk.s.err ? 'sa-perr' : undefined}
                        className={inputCls + (bk.s.err ? ' border-[#c0392b]' : ' border-[#121212]/15')} /></div>
                    {bk.s.err && <p id="sa-perr" className="text-[16px] font-semibold text-[#b03a2e]">Проверьте номер: нужно 12 цифр, начиная с +375.</p>}
                    <p className="rounded-2xl bg-white p-4 text-[16px]">{bk.s.svc} · {day}, {time.toLowerCase()}</p>
                  </div>)}
                </motion.div>
              </AnimatePresence>
              {err && <p className="mt-4 text-[16px] font-semibold text-[#b03a2e]" role="alert">{err}</p>}
              <div className="mt-8 flex items-center justify-between gap-4">
                {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="h-14 px-2 text-[17px] font-semibold" style={{ color: MUTED }}>← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-16 items-center gap-2 rounded-full px-8 text-[18px] font-semibold text-white hover:opacity-90 disabled:opacity-60" style={{ background: INK }}>{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Записаться'} <ArrowRight size={19} /></button>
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
  ['Можно ли приехать без записи?', 'Да, можно. Но вечером, особенно около 18:00, бывает людно — с записью не придётся ждать.'],
  ['Сколько стоит восстановление диска?', 'Зависит от радиуса, характера повреждений и объёма работ. Точную цену мастер назовёт после осмотра — до начала работ.'],
  ['Любой ли диск можно выправить?', 'Не всегда. Если правка рискованна (например, есть трещина или сильная деформация), мастер скажет об этом честно до начала работ.'],
  ['Можно выбрать другой цвет?', 'Да, покраска возможна в заводской или новый цвет. Оттенок обсудим вживую — на экране цвета передаются неточно.'],
  ['Работаете с организациями?', 'Да, по отзывам клиентов, для автомобиля на фирму можно оформить акт выполненных работ. Детали уточните по телефону.'],
  ['Где оставить шины на хранение?', 'Хранение шин есть на месте. Условия и сроки уточняйте по телефону.'],
]
function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="px-5 py-24 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-10 md:grid-cols-[.8fr_1.2fr]">
        <div>
          <Eyebrow>Вопросы</Eyebrow>
          <H2 className="mt-3">Частые вопросы</H2>
          <p className="mt-5 text-[18px]" style={{ color: MUTED }}>Не нашли ответ? <a href={'tel:' + tel(b.phone)} className="font-bold text-[#121212] underline underline-offset-4">{b.phone}</a></p>
        </div>
        <div className="border-t" style={{ borderColor: LINE }}>
          {FAQ.map(([q, a], i) => (
            <div key={q} className="border-b" style={{ borderColor: LINE }}>
              <h3><button type="button" aria-expanded={open === i} aria-controls={'sf-' + i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-[72px] w-full items-center justify-between gap-4 py-4 text-left text-[19px] font-semibold">
                {q}<span className="grid h-10 w-10 shrink-0 place-items-center rounded-full" style={{ background: open === i ? INK : 'rgba(18,18,18,.07)', color: open === i ? '#fff' : INK }}>{open === i ? <Minus size={18} /> : <Plus size={18} />}</span>
              </button></h3>
              <AnimatePresence initial={false}>
                {open === i && <motion.div id={'sf-' + i} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><p className="pb-6 text-[17px] leading-relaxed" style={{ color: MUTED }}>{a}</p></motion.div>}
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
    <section id="contact" className="px-5 py-24 md:px-10 md:py-28" style={{ background: INK, color: '#f3f1ec' }}>
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="text-[14px] font-semibold uppercase tracking-[.2em]" style={{ color: ACC_L }}>Контакты</p>
          <H2 className="mt-3">Слободская, 128</H2>
          <ul className="mt-8 space-y-5 text-[18px]">
            <li className="flex items-start gap-3"><MapPin className="mt-1 shrink-0" size={22} style={{ color: ACC_L }} /><span>{b.addr}, {b.floor}<br /><span className="text-white/60">{b.district} / Петровщина, ост. «Слободской проезд»</span></span></li>
            <li className="flex items-start gap-3"><Clock className="mt-1 shrink-0" size={22} style={{ color: ACC_L }} /><span>Работаем до 21:00<br /><span className="text-white/60">полный график — уточняйте по телефону</span></span></li>
            <li><a href={'tel:' + tel(b.phone)} className="flex items-center gap-3 text-[26px] font-bold"><Phone size={22} style={{ color: ACC_L }} />{b.phone}</a></li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-full bg-white px-7 text-[17px] font-semibold text-[#121212]"><Phone size={19} />Позвонить</a>
            <a href={`https://yandex.by/maps/org/stil_avto/${b.oid}/`} target="_blank" rel="noopener" className="inline-flex h-14 items-center gap-2 rounded-full border border-white/30 px-6 text-[17px] font-semibold hover:bg-white hover:text-[#121212]">Маршрут <ArrowUpRight size={18} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[28px] md:h-[480px]"><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

/* ---------------- header ---------------- */
const NAV = [['#damage', 'Диски'], ['#services', 'Услуги'], ['#how', 'Как работаем'], ['#reviews', 'Отзывы'], ['#contact', 'Контакты']]
function useActive() {
  const [a, setA] = useState('')
  useEffect(() => {
    const els = ['#damage', '#services', '#how', '#reviews', '#bot', '#book', '#faq', '#contact'].map(h => document.querySelector(h)).filter(Boolean)
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setA('#' + e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  return { '#bot': '#reviews', '#book': '#reviews', '#faq': '#contact' }[a] || a
}
function Header() {
  const active = useActive()
  return (
    <header className="sticky top-0 z-50 border-b bg-[#ecebe7]/85 backdrop-blur-xl" style={{ borderColor: LINE }}>
      <div className="mx-auto flex h-[64px] max-w-[1320px] items-center justify-between gap-4 px-4 md:h-[72px] md:px-10">
        <a href="#top" className="flex min-w-0 items-center gap-3 leading-none" aria-label="Стиль авто — наверх">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full" style={{ background: INK }}><span className="h-5 w-5 rounded-full border-[3px]" style={{ borderColor: ACC_L }} /></span>
          <span className="min-w-0"><span className={`${DISP} block truncate text-[18px] font-bold tracking-[-0.03em]`}>Стиль авто</span><span className="mt-1 block truncate text-[13px] font-semibold" style={{ color: MUTED }}>диски и шины · Слободская, 128</span></span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([h, t]) => <a key={h} href={h} aria-current={active === h ? 'true' : undefined} className={`relative rounded-full px-4 py-2 text-[16px] font-semibold transition-colors ${active === h ? 'text-white' : 'text-[#121212]/65 hover:text-[#121212]'}`}>{active === h && <motion.span layoutId="sa-nav" className="absolute inset-0 rounded-full" style={{ background: INK }} />}<span className="relative">{t}</span></a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <a href={'tel:' + tel(b.phone)} className="hidden text-[17px] font-bold xl:inline">{b.phone}</a>
          <a href={'tel:' + tel(b.phone)} className="grid h-11 w-11 place-items-center rounded-full border sm:hidden" style={{ borderColor: 'rgba(18,18,18,.25)' }} aria-label="Позвонить"><Phone size={18} /></a>
          <a href="#book" className="hidden h-11 items-center rounded-full px-5 text-[16px] font-semibold text-white sm:inline-flex" style={{ background: INK }}>Записаться</a>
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
      <div className={`${DISP} text-[18px]`} style={{ background: BG, color: INK, '--sel': INK, '--selc': '#fff' }}>
        <Ribbon name={b.name} bg={INK} fg="#f3f1ec" />
        <Header />
        <main>
          <Hero lite={lite} />
          <Damage lite={lite} />
          <Services />
          <How />
          <Proof />
          <Bot />
          <Book />
          <Faq />
          <Contact />
        </main>
        <footer className="px-5 py-10 text-[16px] md:px-10" style={{ background: INK, color: 'rgba(243,241,236,.6)', borderTop: '1px solid rgba(255,255,255,.1)' }}>
          <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4"><span>© 2026 {b.name} · Концепт сайта — Артём</span><span>{b.addr}, {b.city}</span></div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#ecebe7]/95 backdrop-blur border-t border-black/10" callCls="rounded-full border border-black/25 text-[#121212] text-[18px]" bookCls="rounded-full bg-[#121212] text-white text-[18px]" />
        <div className="h-[76px] sm:hidden" style={{ background: INK }} />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
