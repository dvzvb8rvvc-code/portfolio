import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useInView, AnimatePresence, MotionConfig } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, Check, Plus, Star, MapPin, Clock, Send, Bell, Scissors, Baby, Ticket } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, IG, TG, PORTFOLIO } from '../lib/kit'

const BustScene = lazy(() => import('./escobar3d'))

const b = {
  slug: 'escobar', name: 'PFM Escobar', addr: 'Нёманская ул., 20', entry: 'вход со двора', city: 'Минск', metro: 'м. Каменная Горка, ~870 м', phone: '+375 29 667-09-06',
  rating: '5,0', marks: 356, rev: 250, oid: '98993733688',
  dikidi: 'https://dikidi.net/1714023', ig: 'https://instagram.com/pfm_escobar', tg: 'https://t.me/dasylva_escobar',
}
const BONE = '#ece6dc', INK = '#151110', OX = '#7a1f2b'
const SANS = "font-['Archivo',sans-serif]"
const SERIF = "font-['Instrument_Serif',serif]"
const SPR = { type: 'spring', stiffness: 340, damping: 30 }
const BOT = PORTFOLIO + 'bot/?b=' + b.slug
const W = (w, g = 800) => ({ fontVariationSettings: `'wdth' ${w}, 'wght' ${g}` })
const SOC = [{ k: 'Telegram', href: b.tg, Icon: TG }, { k: 'Instagram', href: b.ig, Icon: IG }]

function useSpy(ids) {
  const [a, setA] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setA(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return a
}

/* kinetic title: letters "take the shape" from condensed to wide when in view */
function Shaped({ children, className = '', w = 112, g = 850, as = 'h2' }) {
  const ref = useRef(null)
  const on = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const C = motion[as]
  return (
    <div ref={ref}>
      <C className={className} initial={{ fontVariationSettings: `'wdth' 62, 'wght' 300`, opacity: 0.3 }} animate={on ? { fontVariationSettings: `'wdth' ${w}, 'wght' ${g}`, opacity: 1 } : undefined} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>{children}</C>
    </div>
  )
}

/* ---------------- header ---------------- */
const NAV = [['services', 'Услуги'], ['shape', 'Подбор стрижки'], ['how', 'Как записаться'], ['reviews', 'Отзывы'], ['contact', 'Контакты']]
function Logo() {
  return (
    <a href="#top" className="flex items-baseline gap-1.5" aria-label="PFM Escobar — наверх">
      <span className="rounded-[6px] bg-[#7a1f2b] px-1.5 py-0.5 text-[13px] text-[#ece6dc]" style={W(110, 800)}>PFM</span>
      <span className="text-[24px] uppercase leading-none tracking-[-0.02em]" style={W(125, 900)}>Escobar</span>
    </a>
  )
}
function Header({ active }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#151110]/10 bg-[#ece6dc]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([id, t]) => <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined} className={`rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors ${active === id ? 'bg-[#151110] text-[#ece6dc]' : 'hover:bg-[#151110]/5'}`}>{t}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={'tel:' + tel(b.phone)} className="hidden items-center gap-2 px-2 text-[15px] font-bold md:flex"><Phone size={16} />{b.phone}</a>
          <a href={b.dikidi} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#7a1f2b] px-4 text-[15px] font-bold text-white">Записаться<ArrowUpRight size={16} /></a>
        </div>
      </div>
    </header>
  )
}

/* ---------------- face shapes ---------------- */
const REC = [
  { t: 'Овал', word: 'ОВАЛ', fv: [100, 900], sy: 1.1, cuts: ['Текстурный кроп', 'Классика с пробором', 'Удлинённая мужская'], tip: 'Сбалансированные пропорции — подходит большинство форм. Выбирайте по типу волос и тому, сколько времени готовы тратить на укладку.', vol: 0.5, side: 1, beard: false },
  { t: 'Круг', word: 'КРУГ', fv: [125, 900], sy: 0.86, cuts: ['Андеркат с объёмом сверху', 'Квифф', 'Фейд + длина сверху'], tip: 'Объём сверху и короче по бокам визуально вытягивают лицо. Борода с чётким контуром добавит структуры.', vol: 1, side: 0.97, beard: true },
  { t: 'Квадрат', word: 'КВАДРАТ', fv: [118, 1000], sy: 1, cuts: ['Текстурный кроп', 'Классика с боковым пробором', 'Короткая с мягкой текстурой'], tip: 'Мягкая текстура смягчает выраженную линию челюсти, а коротко по бокам — подчёркивает её силу.', vol: 0.55, side: 0.98, beard: false },
  { t: 'Вытянутое', word: 'ДЛИННОЕ', fv: [62, 800], sy: 1.35, cuts: ['Кроп с чёлкой', 'Классическая короткая', 'Средняя длина с объёмом по бокам'], tip: 'Меньше высоты сверху и чуть больше объёма по бокам — лицо выглядит пропорциональнее.', vol: 0.05, side: 1.06, beard: false },
  { t: 'Сердце', word: 'СЕРДЦЕ', fv: [96, 850], sy: 1.05, cuts: ['Средняя длина с объёмом у висков', 'Классика с пробором', 'Стрижка + борода'], tip: 'Широкий лоб и узкий подбородок уравновешивают борода или щетина и умеренный объём у висков.', vol: 0.35, side: 1.03, beard: true },
]
function LiteBust({ shape }) {
  const rx = [62, 76, 70, 56, 72][shape], ry = [86, 76, 80, 100, 84][shape]
  return <svg viewBox="0 0 240 300" className="h-[78%]" aria-hidden="true"><ellipse cx="120" cy="120" rx={rx} ry={ry} fill="#e9e2d6" /><path d={`M${120 - rx} 110a${rx} ${ry * 0.9} 0 0 1 ${rx * 2} 0c-20-24-${rx * 2 - 40} -24-${rx * 2} 0Z`} fill="#1d1714" /><rect x="96" y={120 + ry - 10} width="48" height="50" fill="#e9e2d6" /><ellipse cx="120" cy="270" rx="110" ry="40" fill="#e9e2d6" /></svg>
}

/* ---------------- hero ---------------- */
function Hero({ shape, setShape, beard, setBeard }) {
  const lite = useLite()
  const box = useRef(null)
  const inView = useInView(box, { margin: '100px' })
  const [ready, setReady] = useState(false)
  useEffect(() => { const t = setTimeout(() => setReady(true), 200); return () => clearTimeout(t) }, [])
  const r = REC[shape]
  return (
    <section id="top" className="relative px-4 pb-14 pt-8 md:px-8 md:pb-20 md:pt-10">
      <div className="mx-auto grid max-w-[1320px] items-center gap-8 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <div className="flex flex-wrap gap-2">
            <a href="#contact" className="inline-flex items-center gap-1.5 rounded-full border border-[#151110]/15 bg-white/60 px-3 py-1.5 text-[14px] font-semibold"><MapPin size={15} className="text-[#7a1f2b]" />Каменная Горка · {b.addr}</a>
            <a href="#reviews" className="inline-flex items-center gap-1.5 rounded-full bg-[#151110] px-3 py-1.5 text-[14px] font-bold text-[#ece6dc]"><Star size={14} fill="#d9a441" strokeWidth={0} />{b.rating} · {b.marks} оценок</a>
          </div>
          <h1 className="mt-6 uppercase leading-[0.84] tracking-[-0.02em]">
            <motion.span className="block text-[clamp(56px,7.6vw,124px)]" initial={{ fontVariationSettings: "'wdth' 62, 'wght' 300", opacity: 0 }} animate={{ fontVariationSettings: "'wdth' 125, 'wght' 900", opacity: 1 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}>Барбершоп</motion.span>
            <span className={`${SERIF} mt-1 block text-[clamp(40px,5vw,80px)] normal-case italic tracking-normal text-[#7a1f2b]`}>на Каменной Горке</span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-5 max-w-[520px] text-[18px] leading-[1.5] text-[#151110]/75">
            Мужские, удлинённые и детские стрижки, борода. Подскажем форму под голову и тип волос. {b.addr}, {b.entry}.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...SPR }} className="mt-7 flex flex-wrap items-center gap-3">
            <a href={b.dikidi} target="_blank" rel="noopener" className="inline-flex h-14 items-center gap-2 rounded-full bg-[#7a1f2b] px-7 text-[17px] font-bold text-white transition-transform hover:-translate-y-0.5">Записаться онлайн <ArrowUpRight size={18} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-full border-2 border-[#151110] px-6 text-[17px] font-bold transition-colors hover:bg-[#151110] hover:text-[#ece6dc]"><Phone size={18} />{b.phone}</a>
          </motion.div>
          <p className="mt-3 text-[15px] text-[#151110]/60">DIKIDI или звонок · 10:00–22:00 · −10% по промокоду «Яндекс»</p>
        </div>

        <div className="relative overflow-hidden rounded-[36px] bg-[#e2d9cb] md:rounded-[44px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center overflow-hidden">
            <motion.span key={r.word} initial={{ opacity: 0, fontVariationSettings: "'wdth' 62, 'wght' 200", scaleY: 0.6 }} animate={{ opacity: 1, fontVariationSettings: `'wdth' ${r.fv[0]}, 'wght' ${r.fv[1]}`, scaleY: r.sy }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="whitespace-nowrap text-[clamp(84px,12vw,190px)] uppercase leading-none text-[#151110]/[.07]">{r.word}</motion.span>
          </div>
          <div className="absolute left-4 right-4 top-4 z-10 md:left-6 md:right-6 md:top-6">
            <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.14em] text-[#7a1f2b]">Форма лица</p>
            <div role="group" aria-label="Форма лица" className="flex gap-1 overflow-x-auto rounded-[22px] bg-white/75 p-1 backdrop-blur [scrollbar-width:none] sm:flex-wrap">
              {REC.map((x, i) => <button key={x.t} type="button" aria-pressed={shape === i} onClick={() => { setShape(i); setBeard(x.beard) }} className={`h-10 shrink-0 rounded-full px-3 text-[14px] font-bold transition-colors sm:px-3.5 sm:text-[15px] ${shape === i ? 'bg-[#151110] text-white' : 'hover:bg-[#151110]/5'}`}>{x.t}</button>)}
            </div>
          </div>
          <div ref={box} className="relative h-[520px] touch-pan-y sm:h-[500px] lg:h-[580px]">
            {ready && !lite && <Suspense fallback={null}><div className="absolute inset-0"><BustScene active={inView} shape={shape} vol={r.vol} side={r.side} beard={beard} /></div></Suspense>}
            {lite && <div className="grid h-full place-items-center"><LiteBust shape={shape} /></div>}
          </div>
          <div className="absolute bottom-4 left-4 right-4 z-10 rounded-[24px] bg-[#151110] p-4 text-[#ece6dc] md:bottom-6 md:left-6 md:right-6 md:p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#d9a441]">Подойдёт</p>
                <AnimatePresence mode="wait"><motion.p key={shape} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-1 text-[15px] font-bold leading-snug sm:text-[17px]">{r.cuts.join(' · ')}</motion.p></AnimatePresence>
              </div>
              <button type="button" aria-pressed={beard} onClick={() => setBeard(v => !v)} className={`h-10 shrink-0 rounded-full border px-3 text-[14px] font-bold ${beard ? 'border-[#d9a441] bg-[#d9a441] text-[#151110]' : 'border-white/25'}`}>Борода</button>
            </div>
            <a href="#shape" className="mt-2 inline-flex items-center gap-1 text-[14px] font-bold text-[#ece6dc]/70 underline underline-offset-4">Почему так <ArrowRight size={14} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
const SV = [
  { t: 'Стрижка', d: 'Мужская стрижка любой сложности — форму обсудите с мастером.', p: '50 BYN' },
  { t: 'Удлинённая мужская', d: 'Для тех, кто носит длину: форма, текстура, укладка.', p: '60 BYN' },
  { t: 'Стрижка + борода', d: 'Стрижка и оформление бороды за один визит.', p: '80 BYN' },
  { t: 'Оформление бороды', d: 'Форма, контур и советы по уходу.', p: '40 BYN' },
  { t: 'Детская стрижка', d: 'Принесите фото — мастер скажет, что подойдёт под волосы ребёнка.', p: '40 BYN' },
]
function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-[#151110] px-4 py-20 text-[#ece6dc] md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Shaped w={125} g={900} className="text-[clamp(56px,9vw,140px)] uppercase leading-[0.85]">Услуги</Shaped>
          <p className="max-w-[420px] text-[16px] text-[#ece6dc]/60">Цены — с карточки барбершопа на Яндекс Картах. Актуальный прайс — в DIKIDI или по телефону.</p>
        </div>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-[28px] bg-[#ece6dc]/15 md:grid-cols-2 lg:grid-cols-3">
          {SV.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.04} className="group flex min-h-[260px] flex-col justify-between gap-6 bg-[#151110] p-6 transition-colors hover:bg-[#1f1917] md:p-8">
              <div>
                <span className="text-[15px] font-bold text-[#d9a441]">0{i + 1}</span>
                <h3 className="mt-3 text-[30px] uppercase leading-[0.95] md:text-[36px]" style={W(112, 850)}>{s.t}</h3>
                <p className="mt-3 text-[16px] leading-[1.5] text-[#ece6dc]/60">{s.d}</p>
              </div>
              <div className="flex items-end justify-between gap-3">
                <span className={`${SERIF} text-[48px] leading-none`}>{s.p}</span>
                <a href="#book" data-svc={s.t} className="inline-flex h-12 items-center gap-1.5 rounded-full bg-[#ece6dc] px-5 text-[15px] font-bold text-[#151110] transition-colors group-hover:bg-[#7a1f2b] group-hover:text-white">Записаться <ArrowRight size={16} /></a>
              </div>
            </Reveal>
          ))}
          <li className="flex min-h-[260px] flex-col justify-between gap-6 bg-[#7a1f2b] p-6 md:p-8">
            <Ticket size={34} className="text-[#d9a441]" />
            <div>
              <p className="text-[30px] uppercase leading-[0.95]" style={W(112, 900)}>−10% по промокоду «Яндекс»</p>
              <p className="mt-3 text-[16px] text-white/75">Условия акции уточняйте при записи.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  )
}

/* ---------------- useful: shape explainer ---------------- */
function ShapeGuide({ shape, setShape, setBeard }) {
  const r = REC[shape]
  return (
    <section id="shape" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[15px] font-bold uppercase tracking-[0.14em] text-[#7a1f2b]">Полезное</p>
        <Shaped w={100} g={850} className="mt-3 max-w-[1000px] text-[clamp(44px,6.6vw,104px)] uppercase leading-[0.86]">Стрижка по форме головы</Shaped>
        <p className="mt-5 max-w-[640px] text-[17px] leading-[1.55] text-[#151110]/70">В отзывах пишут, что здесь объясняют, какая стрижка подходит под форму головы и тип волос, и дают советы по уходу без навязывания. Здесь — короткая шпаргалка, чтобы прийти с идеей.</p>
        <div className="mt-10 grid gap-4 lg:grid-cols-[320px_1fr]">
          <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
            {REC.map((x, i) => (
              <button key={x.t} type="button" aria-pressed={shape === i} onClick={() => { setShape(i); setBeard(x.beard) }} className={`flex h-16 shrink-0 items-center justify-between gap-4 rounded-[20px] border-2 px-5 text-left text-[18px] font-bold transition-colors lg:w-full ${shape === i ? 'border-[#151110] bg-[#151110] text-[#ece6dc]' : 'border-[#151110]/12 bg-white/50 hover:border-[#151110]/40'}`}>
                {x.t}<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true"><ellipse cx="20" cy="20" rx={[11, 15, 13, 9, 14][i]} ry={[16, 15, 15, 18, 16][i]} fill="none" stroke="currentColor" strokeWidth="2.5" /></svg>
              </button>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
            <AnimatePresence mode="wait">
              <motion.div key={shape} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }} className="rounded-[32px] bg-white p-7 md:p-9">
                <p className="text-[14px] font-bold uppercase tracking-[0.12em] text-[#151110]/50">Форма: {r.t.toLowerCase()}</p>
                <p className="mt-4 text-[20px] leading-[1.5]">{r.tip}</p>
                <ul className="mt-6 space-y-2">{r.cuts.map(c => <li key={c} className="flex items-center gap-3 text-[17px] font-semibold"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#7a1f2b] text-white"><Scissors size={15} /></span>{c}</li>)}</ul>
              </motion.div>
            </AnimatePresence>
            <div className="flex flex-col justify-between gap-6 rounded-[32px] bg-[#7a1f2b] p-7 text-white md:p-9">
              <div>
                <p className={`${SERIF} text-[40px] italic leading-[1]`}>Это ориентир, а не правило.</p>
                <p className="mt-4 text-[16px] leading-[1.55] text-white/80">Окончательно форму подберёт мастер — с учётом густоты, роста волос и того, как вы укладываетесь утром.</p>
              </div>
              <a href="#book" data-svc={`Стрижка · форма «${r.t}» · ${r.cuts[0]}`} className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#ece6dc] px-6 text-[16px] font-bold text-[#151110]">Записаться с этой идеей <ArrowRight size={18} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- master + kids note ---------------- */
function Master() {
  return (
    <section className="px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-4 md:grid-cols-2">
        <Reveal className="flex items-center gap-5 rounded-[32px] border-2 border-[#151110] p-6 md:p-8">
          <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-[#151110] text-[36px] text-[#ece6dc]" style={W(125, 900)}>П</span>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#151110]/50">Называют в отзывах</p>
            <p className="text-[32px] uppercase leading-none" style={W(115, 900)}>Павел</p>
            <p className="mt-2 text-[16px] text-[#151110]/65">Внимательно слушает и предлагает свои идеи — «лучше, чем ожидала» (08.2025).</p>
          </div>
          <a href="#book" data-svc="Стрижка · мастер Павел" aria-label="Записаться к мастеру Павлу" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#7a1f2b] text-white"><ArrowRight size={18} /></a>
        </Reveal>
        <Reveal delay={0.06} className="flex items-center gap-5 rounded-[32px] bg-white p-6 md:p-8">
          <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-[#d9a441]/30 text-[#7a1f2b]"><Baby size={34} /></span>
          <div>
            <p className="text-[24px] uppercase leading-none" style={W(110, 850)}>Детская по фото</p>
            <p className="mt-2 text-[16px] text-[#151110]/65">Принесите 2–3 фото и обсудите с мастером до стрижки: детские волосы часто ложатся иначе, чем на картинке.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- bot ---------------- */
const MSGS = [
  { me: false, t: 'Привет! Это Escobar. Что делаем?', btn: ['Стрижка', 'Стрижка + борода', 'Детская'] },
  { me: true, t: 'Стрижка + борода' },
  { me: false, t: 'К Павлу свободно завтра:', btn: ['13:00', '19:30'] },
  { me: true, t: '19:30' },
  { me: false, t: 'Записал! Напомню за 2 часа.' },
]
function Bot() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  return (
    <section ref={ref} id="bot" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 rounded-[40px] bg-[#151110] p-7 text-[#ece6dc] md:grid-cols-[1.1fr_1fr] md:p-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#ece6dc] px-3 py-1.5 text-[14px] font-bold text-[#151110]"><TG width={16} height={16} />Telegram</span>
          <h2 className="mt-5 text-[clamp(40px,5.2vw,80px)] uppercase leading-[0.88]" style={W(110, 900)}>Запись через Telegram-бот</h2>
          <p className="mt-4 max-w-[520px] text-[18px] leading-[1.5] text-[#ece6dc]/75">Запись в 3 касания: услуга, мастер, время. Бот напомнит за 2 часа, а владелец сразу получит запись в Telegram.</p>
          <ul className="mt-6 grid gap-2 text-[16px] font-medium">
            {[[Check, 'Без звонков и приложений'], [Bell, 'Напоминание за 2 часа'], [Send, 'Запись сразу у владельца в Telegram']].map(([I, t]) => <li key={t} className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#7a1f2b] text-white"><I size={16} /></span>{t}</li>)}
          </ul>
          <a href={BOT} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-[#ece6dc] px-7 text-[17px] font-bold text-[#151110] transition-colors hover:bg-[#d9a441]">Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="mx-auto w-full max-w-[360px] rounded-[36px] bg-[#2a2220] p-3">
          <div className="rounded-[28px] bg-[#ece6dc] p-4 text-[#151110]">
            <div className="flex items-center gap-3 border-b border-[#151110]/10 pb-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#7a1f2b] text-[13px] text-white" style={W(110, 900)}>PFM</span>
              <span><span className="block text-[15px] font-bold">Escobar · запись</span><span className="block text-[13px] text-[#151110]/50">бот</span></span>
            </div>
            <div className="mt-4 min-h-[290px] space-y-2.5">
              {MSGS.map((m, k) => (
                <motion.div key={k} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + k * 0.55, ...SPR }} className={m.me ? 'flex justify-end' : ''}>
                  <div className={`max-w-[85%] rounded-[18px] px-3.5 py-2 text-[15px] ${m.me ? 'rounded-br-[6px] bg-[#7a1f2b] text-white' : 'rounded-bl-[6px] bg-white shadow-sm'}`}>{m.t}</div>
                  {m.btn && <div className="mt-1.5 flex flex-wrap gap-1.5">{m.btn.map(x => <span key={x} className="rounded-[10px] border border-[#151110]/10 bg-white px-3 py-1.5 text-[14px] font-medium">{x}</span>)}</div>}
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
  ['Запись', 'DIKIDI, Telegram-бот, Telegram или звонок — выберите мастера и время.'],
  ['Дорога', `${b.addr}, ${b.entry}. ${b.metro}.`],
  ['Разговор', 'Обсудите форму: мастер подскажет, что подойдёт под голову и тип волос.'],
  ['Результат', 'Стрижка, укладка и советы по уходу — без навязывания.'],
]
function How() {
  return (
    <section id="how" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto max-w-[1320px]">
        <Shaped w={110} className="text-[clamp(44px,6vw,96px)] uppercase leading-[0.86]">Как записаться</Shaped>
        <ol className="mt-8 grid gap-3 md:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.07} className="relative rounded-[28px] bg-white/60 p-6">
              <span className={`${SERIF} text-[64px] italic leading-none text-[#7a1f2b]`}>{i + 1}</span>
              <h3 className="mt-3 text-[24px] uppercase" style={W(112, 850)}>{t}</h3>
              <p className="mt-2 text-[16px] leading-[1.5] text-[#151110]/65">{d}</p>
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
    <section id="reviews" className="scroll-mt-20 bg-[#7a1f2b] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-5 md:grid-cols-[1.1fr_1fr_1fr]">
        <Reveal className="rounded-[32px] bg-[#ece6dc] p-7 text-[#151110] md:row-span-2 md:p-9">
          <p className="text-[16px] font-bold text-[#151110]/60">Яндекс Карты</p>
          <p className="mt-3 text-[clamp(110px,14vw,200px)] leading-[0.8]" style={W(125, 900)}>{b.rating}</p>
          <div className="mt-4 flex gap-1">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={26} fill="#d9a441" strokeWidth={0} />)}</div>
          <p className="mt-6 text-[20px] font-bold">{b.marks} оценок · {b.rev} отзывов</p>
          <a href={`https://yandex.by/maps/org/pfm_eskobar/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-[#151110] px-5 text-[15px] font-bold text-[#ece6dc]">Читать отзывы <ArrowUpRight size={16} /></a>
        </Reveal>
        {[
          ['Слушает и предлагает', 'Мастер Павел внимательно слушает, предлагает свои идеи — результат «лучше, чем ожидала»'],
          ['Под форму головы', 'Объясняют, какая стрижка подойдёт под форму головы и тип волос'],
          ['Советы без навязывания', 'Рассказывают про уход, но ничего не продают насильно'],
          ['Есть детская стрижка', 'Совет из отзывов: обсудите фото с мастером до начала'],
        ].map(([t, d], k) => (
          <Reveal key={t} delay={k * 0.05} className="rounded-[32px] border border-white/20 p-6 md:p-7">
            <p className="text-[26px] uppercase leading-[0.95]" style={W(110, 850)}>{t}</p>
            <p className="mt-3 text-[16px] leading-[1.5] text-white/75">{d}</p>
          </Reveal>
        ))}
      </div>
      <p className="mx-auto mt-4 max-w-[1320px] text-[14px] text-white/55">Пересказ отзывов на Яндекс Картах.</p>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
const FAQ = [
  ['Как записаться к конкретному мастеру?', 'В DIKIDI выберите мастера и время сами. Или напишите в Telegram / позвоните — подберём окно.'],
  ['Как найти вход?', `${b.addr} — вход со двора. Если не нашли — позвоните, подскажем по телефону.`],
  ['Не знаю, какую стрижку хочу', 'Это нормально. Мастер посмотрит на форму головы и волосы и предложит варианты. Можно заранее заглянуть в шпаргалку «Стрижка по форме головы».'],
  ['Стрижёте детей?', 'Да, есть детская стрижка. Если есть пример — принесите фото и обсудите с мастером до начала.'],
  ['Как работает скидка по промокоду «Яндекс»?', 'На карточке барбершопа указана скидка 10% по промокоду «Яндекс». Назовите его при записи — условия уточнит мастер.'],
  ['Как оплатить?', 'Способы оплаты лучше уточнить при записи.'],
]
function FaqItem({ q, a, open, onClick, id }) {
  return (
    <div className={`rounded-[22px] transition-colors ${open ? 'bg-white' : 'bg-white/45'}`}>
      <h3>
        <button type="button" onClick={onClick} aria-expanded={open} aria-controls={id} className="flex w-full items-center justify-between gap-4 p-5 text-left text-[18px] font-bold md:px-6">
          {q}<motion.span animate={{ rotate: open ? 45 : 0 }} transition={SPR} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${open ? 'bg-[#7a1f2b] text-white' : 'bg-[#151110]/5'}`}><Plus size={18} /></motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden"><p className="px-5 pb-5 text-[16px] leading-[1.55] text-[#151110]/70 md:px-6">{a}</p></motion.div>}
      </AnimatePresence>
    </div>
  )
}
function Faq() {
  const [o, setO] = useState(0)
  return (
    <section id="faq" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-8 lg:grid-cols-[400px_1fr]">
        <div>
          <Shaped w={100} className="text-[clamp(52px,6vw,88px)] uppercase leading-[0.86]">Вопросы</Shaped>
          <p className="mt-4 text-[17px] text-[#151110]/70">Не нашли ответ? <a className="font-bold text-[#7a1f2b]" href={'tel:' + tel(b.phone)}>{b.phone}</a></p>
        </div>
        <div className="space-y-2">{FAQ.map(([q, a], k) => <FaqItem key={q} id={'efaq' + k} q={q} a={a} open={o === k} onClick={() => setO(o === k ? -1 : k)} />)}</div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const QUICK = ['Стрижка', 'Удлинённая мужская', 'Стрижка + борода', 'Оформление бороды', 'Детская стрижка']
const WHO = ['Любой свободный', 'Павел']
const DAYN = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
function days() { const out = [], d = new Date(); for (let i = 0; i < 7; i++) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i); out.push({ k: x.toDateString(), top: i === 0 ? 'Сегодня' : i === 1 ? 'Завтра' : DAYN[x.getDay()], num: x.getDate() + '.' + String(x.getMonth() + 1).padStart(2, '0') }) } return out }
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0)
  const [who, setWho] = useState(WHO[0])
  const [day, setDay] = useState('')
  const [err, setErr] = useState('')
  const nameRef = useRef(null)
  const D = useRef(days()).current
  useEffect(() => { if (step === 2) nameRef.current?.focus() }, [step])
  useEffect(() => { if (bk.s.svc.includes('Павел')) setWho('Павел'); if (bk.s.svc && !bk.s.sent) setStep(0) }, [bk.s.svc])
  const next = e => {
    e.preventDefault()
    if (step === 0) { if (!bk.s.svc) return setErr('Выберите услугу'); setErr(''); return setStep(1) }
    if (step === 1) { if (!day) return setErr('Выберите день'); setErr(''); return setStep(2) }
    bk.submit()
  }
  const chip = on => `min-h-[48px] rounded-full border-2 px-4 py-2 text-left text-[16px] font-bold transition-colors ${on ? 'border-[#151110] bg-[#151110] text-white' : 'border-[#151110]/15 bg-white hover:border-[#151110]/40'}`
  const dL = D.find(x => x.k === day)
  return (
    <section id="book" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col rounded-[36px] bg-[#151110] p-7 text-[#ece6dc] md:p-10">
          <Shaped w={125} g={900} className="text-[clamp(56px,7vw,110px)] uppercase leading-[0.85]">Запись</Shaped>
          <p className="mt-4 max-w-[420px] text-[17px] leading-[1.5] text-[#ece6dc]/80">Оставьте заявку — перезвоним и подтвердим время. Или выберите окно сами в DIKIDI.</p>
          <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto">
            <a href={b.dikidi} target="_blank" rel="noopener" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#7a1f2b] px-5 text-[16px] font-bold text-white">Записаться в DIKIDI <ArrowUpRight size={17} /></a>
            {SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-[52px] w-[52px] place-items-center rounded-full border-2 border-white/25 hover:bg-white/10"><s.Icon width={20} height={20} /></a>)}
          </div>
        </div>
        <div className="rounded-[36px] bg-white p-6 md:p-9">
          {bk.s.sent ? (
            <div role="status" className="flex min-h-[360px] flex-col items-start justify-center">
              <CheckDraw className="text-[#7a1f2b]" />
              <h3 className="mt-5 text-[38px] uppercase" style={W(115, 900)}>Заявка принята</h3>
              <p className="mt-3 max-w-[420px] text-[17px] text-[#151110]/70">Перезвоним и подтвердим время. В готовом сайте заявка сразу придёт в Telegram барбершопа.</p>
              <button type="button" onClick={() => { bk.reset(); setWho(WHO[0]); setDay(''); setStep(0) }} className="mt-6 text-[15px] font-bold text-[#7a1f2b] underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex items-center justify-between"><h3 className="text-[22px] font-bold">{['Что делаем?', 'К кому и когда?', 'Куда перезвонить?'][step]}</h3><span className="text-[15px] text-[#151110]/50">Шаг {step + 1} из 3</span></div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">{[0, 1, 2].map(k => <span key={k} className="h-1.5 overflow-hidden rounded-full bg-[#151110]/10"><motion.span className="block h-full bg-[#7a1f2b]" animate={{ width: step >= k ? '100%' : '0%' }} /></span>)}</div>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }} className="mt-6 min-h-[210px]">
                  {step === 0 && <fieldset><legend className="sr-only">Услуга</legend>
                    <div className="flex flex-wrap gap-2">{QUICK.map(q => <button key={q} type="button" aria-pressed={bk.s.svc === q} onClick={() => { bk.upd('svc', q); setErr('') }} className={chip(bk.s.svc === q)}>{q}</button>)}</div>
                    {bk.s.svc && !QUICK.includes(bk.s.svc) && <p className="mt-4 rounded-[14px] bg-[#ece6dc] p-3 text-[15px]"><b>Выбрано:</b> {bk.s.svc}</p>}
                  </fieldset>}
                  {step === 1 && <div className="space-y-5">
                    <fieldset><legend className="text-[15px] font-semibold text-[#151110]/60">Мастер</legend>
                      <div className="mt-2 flex flex-wrap gap-2">{WHO.map(w => <button key={w} type="button" aria-pressed={who === w} onClick={() => setWho(w)} className={chip(who === w)}>{w}</button>)}</div>
                    </fieldset>
                    <fieldset><legend className="text-[15px] font-semibold text-[#151110]/60">День</legend>
                      <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-7">{D.map(x => <button key={x.k} type="button" aria-pressed={day === x.k} onClick={() => { setDay(x.k); setErr('') }} className={`flex h-16 flex-col items-center justify-center rounded-[16px] border-2 text-[14px] font-bold ${day === x.k ? 'border-[#151110] bg-[#151110] text-white' : 'border-[#151110]/12'}`}><span>{x.top}</span><span className="text-[13px] opacity-60">{x.num}</span></button>)}</div>
                    </fieldset>
                  </div>}
                  {step === 2 && <div className="space-y-4">
                    <label className="block"><span className="text-[15px] font-semibold">Имя</span>
                      <input ref={nameRef} value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className="mt-1.5 h-14 w-full rounded-[16px] border-2 border-[#151110]/15 px-4 text-[17px] outline-none focus:border-[#7a1f2b]" /></label>
                    <label className="block"><span className="text-[15px] font-semibold">Телефон *</span>
                      <input value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby="e-perr"
                        className={`mt-1.5 h-14 w-full rounded-[16px] border-2 px-4 text-[17px] outline-none focus:border-[#7a1f2b] ${bk.s.err ? 'border-[#c0392b]' : 'border-[#151110]/15'}`} /></label>
                    {bk.s.err && <p id="e-perr" className="text-[15px] font-semibold text-[#c0392b]">Проверьте номер: нужно 12 цифр с кодом +375.</p>}
                    <p className="text-[14px] text-[#151110]/55">{bk.s.svc} · {who}{dL ? ` · ${dL.top} ${dL.num}` : ''}</p>
                  </div>}
                </motion.div>
              </AnimatePresence>
              {err && <p role="alert" className="text-[15px] font-semibold text-[#c0392b]">{err}</p>}
              <div className="mt-6 flex items-center justify-between gap-3">
                {step ? <button type="button" onClick={() => setStep(step - 1)} className="h-12 px-2 text-[15px] font-bold">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-14 items-center gap-2 rounded-full bg-[#151110] px-6 text-[17px] font-bold text-white disabled:opacity-60">{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Отправить'} <ArrowRight size={18} /></button>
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
      <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-[420px_1fr]">
        <div className="rounded-[32px] bg-white p-7 md:p-9">
          <h2 className="text-[clamp(40px,4.4vw,64px)] uppercase leading-[0.9]" style={W(115, 900)}>Контакты</h2>
          <dl className="mt-7 space-y-5 text-[17px]">
            <div><dt className="text-[14px] font-semibold text-[#151110]/55">Адрес</dt><dd className="mt-1 font-bold">{b.city}, {b.addr}</dd><dd className="text-[15px] text-[#151110]/60">Вход со двора · {b.metro}</dd></div>
            <div><dt className="text-[14px] font-semibold text-[#151110]/55">Телефон</dt><dd className="mt-1"><a href={'tel:' + tel(b.phone)} className="text-[24px] font-extrabold text-[#7a1f2b]">{b.phone}</a></dd></div>
            <div><dt className="flex items-center gap-1.5 text-[14px] font-semibold text-[#151110]/55"><Clock size={14} />Часы работы</dt><dd className="mt-1">10:00–22:00 по данным карточки — уточняйте</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">{SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-12 w-12 place-items-center rounded-full bg-[#151110] text-[#ece6dc] transition-colors hover:bg-[#7a1f2b]"><s.Icon width={20} height={20} /></a>)}</div>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href={b.dikidi} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-full bg-[#7a1f2b] px-5 text-[15px] font-bold text-white">Записаться <ArrowUpRight size={16} /></a>
            <a href={`https://yandex.by/maps/?rtext=~${encodeURIComponent('Минск, ' + b.addr)}`} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-full border-2 border-[#151110]/15 px-5 text-[15px] font-bold">Маршрут <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[32px] md:h-auto md:min-h-[480px]"><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

function App() {
  useSmooth()
  const [shape, setShape] = useState(0)
  const [beard, setBeard] = useState(false)
  const active = useSpy(['services', 'shape', 'bot', 'how', 'reviews', 'faq', 'book', 'contact'])
  return (
    <MotionConfig reducedMotion="user">
      <div className={`relative overflow-x-clip ${SANS}`} style={{ background: BONE, color: INK }}>
        <Ribbon name={b.name} bg={INK} fg={BONE} />
        <Header active={active} />
        <main>
          <Hero shape={shape} setShape={setShape} beard={beard} setBeard={setBeard} />
          <Services />
          <ShapeGuide shape={shape} setShape={setShape} setBeard={setBeard} />
          <Master />
          <Bot />
          <How />
          <Reviews />
          <Faq />
          <Book />
          <Contact />
        </main>
        <footer className="px-4 pb-10 md:px-8">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 border-t border-[#151110]/15 pt-6 text-[15px] text-[#151110]/65">
            <span>© 2026 Барбершоп «{b.name}» · Концепт сайта — Артём</span>
            <span>{b.city}, {b.addr} · <a href={'tel:' + tel(b.phone)}>{b.phone}</a></span>
          </div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#ece6dc]/95 backdrop-blur border-t border-[#151110]/10" callCls="rounded-full border-2 border-[#151110] text-[16px]" bookCls="rounded-full bg-[#7a1f2b] text-white text-[16px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
