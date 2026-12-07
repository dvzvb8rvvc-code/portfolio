import React, { useRef, useState, useEffect, useId, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useInView, AnimatePresence, MotionConfig, animate, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, Check, Plus, Star, MapPin, Clock, Send, Bell, RotateCcw, CalendarPlus } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, IG, TG, PORTFOLIO } from '../lib/kit'

const PasteScene = lazy(() => import('./gladko3d'))

const b = {
  slug: 'gladko', name: 'Gladko', addr: 'Ложинская ул., 5', floor: '1 этаж', city: 'Минск', metro: 'м. Уручье, ~250 м', phone: '+375 44 570-35-00',
  rating: '5,0', marks: 97, rev: 57, oid: '114052633586',
  ig: 'https://instagram.com/gladko_by', tg: 'https://t.me/gladkoby', viber: 'viber://chat?number=%2B375445703500', wa: 'https://wa.me/375445703500', taplink: 'https://gladkoby.taplink.ws',
}
const MILK = '#f7f0e6', INK = '#2b1a10', HONEY = '#d98a1f', BLUSH = '#f1d3c2', DEEP = '#8a4b12'
const DISP = "font-['Unbounded',sans-serif]"
const BODY = "font-['Manrope',sans-serif]"
const SPR = { type: 'spring', stiffness: 360, damping: 28 }
const BOT = PORTFOLIO + 'bot/?b=' + b.slug
const VB = p => (<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...p}><path d="M12 2.2c-5 0-9 3.3-9 8.3 0 2.8 1.3 4.8 3.4 6.1V21l3.4-2.4c.7.1 1.4.2 2.2.2 5 0 9-3.3 9-8.3S17 2.2 12 2.2Zm4.6 11.9-.8.8c-.5.4-1.3.2-2.6-.5a12 12 0 0 1-4.9-5.1c-.3-.8-.3-1.4.1-1.8l.7-.7c.3-.3.8-.2 1 .1l1 1.5c.2.3.1.7-.1.9l-.4.4c.5 1.2 1.5 2.2 2.8 2.8l.4-.4c.3-.2.6-.3.9-.1l1.5 1c.4.3.5.8.4 1.1Z" /></svg>)
const WA = p => (<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...p}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z" /></svg>)
const SOC = [{ k: 'Telegram', href: b.tg, Icon: TG }, { k: 'Instagram', href: b.ig, Icon: IG }, { k: 'Viber', href: b.viber, Icon: VB }, { k: 'WhatsApp', href: b.wa, Icon: WA }]

function useSpy(ids) {
  const [a, setA] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setA(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return a
}

/* ---------- kinetic type: rough letters that become smooth ---------- */
function Smooth({ children, className = '', delay = 0, from = 34, as = 'span' }) {
  const id = useId().replace(/:/g, '')
  const ref = useRef(null)
  const disp = useRef(null), turb = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const reduce = useReducedMotion()
  const [done, setDone] = useState(false)
  useEffect(() => {
    if (!inView) return
    if (reduce) { setDone(true); return }
    const c = animate(from, 0, {
      duration: 1.6, delay, ease: [0.22, 1, 0.36, 1],
      onUpdate: v => { disp.current?.setAttribute('scale', v.toFixed(2)); turb.current?.setAttribute('baseFrequency', (0.02 + v * 0.0012).toFixed(4)) },
      onComplete: () => setDone(true),
    })
    return () => c.stop()
  }, [inView])
  const Tag = as
  return (
    <>
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <filter id={id} x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="3" />
          <feDisplacementMap ref={disp} in="SourceGraphic" scale={from} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <Tag ref={ref} className={className} style={{ filter: done ? 'none' : `url(#${id})`, opacity: inView || done ? 1 : 0, transition: 'opacity .4s' }}>{children}</Tag>
    </>
  )
}

/* ---------------- header ---------------- */
const NAV = [['services', 'Услуги'], ['prep', 'Подготовка'], ['how', 'Как проходит'], ['reviews', 'Отзывы'], ['contact', 'Контакты']]
function Logo() {
  return <span className={`${DISP} text-[22px] font-medium lowercase tracking-[-0.03em]`}>gladko<span style={{ color: HONEY }}>.</span></span>
}
function Header({ active }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#2b1a10]/10 bg-[#f7f0e6]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-4 md:px-8">
        <a href="#top" aria-label="Gladko — наверх"><Logo /></a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([id, t]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined} className={`rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors ${active === id ? 'bg-[#2b1a10] text-[#f7f0e6]' : 'hover:bg-[#2b1a10]/5'}`}>{t}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={'tel:' + tel(b.phone)} className="hidden items-center gap-2 px-2 text-[15px] font-bold md:flex"><Phone size={16} />{b.phone}</a>
          <a href="#book" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#2b1a10] px-4 text-[15px] font-bold text-[#f7f0e6] transition-colors hover:bg-[#8a4b12]">Записаться</a>
        </div>
      </div>
    </header>
  )
}

/* ---------------- hero ---------------- */
function LitePaste() {
  return <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(circle at 35% 30%, #fff3d6 0 6%, #e9a443 22%, #b8650f 62%, #7a3f08 100%)', boxShadow: '0 40px 80px -30px rgba(107,58,16,.6)' }} />
}
function Hero() {
  const lite = useLite()
  const box = useRef(null)
  const inView = useInView(box, { margin: '100px' })
  const [ready, setReady] = useState(false)
  const [pc, setPc] = useState(0)
  const [rs, setRs] = useState(0)
  useEffect(() => { const t = setTimeout(() => setReady(true), 150); return () => clearTimeout(t) }, [])
  const msg = pc >= 100 ? 'Готово: паста светлая и пластичная — так мастер готовит её перед процедурой.' : pc > 0 ? 'Тяните ещё — паста светлеет, когда её разминают.' : 'Схватите пасту и потяните — она тянется, как настоящая.'
  return (
    <section id="top" className="relative px-4 pb-14 pt-8 md:px-8 md:pb-20 md:pt-12">
      <div className="mx-auto grid max-w-[1280px] items-center gap-8 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <div className="flex flex-wrap gap-2">
            <a href="#contact" className="inline-flex items-center gap-1.5 rounded-full border border-[#2b1a10]/15 bg-white/60 px-3 py-1.5 text-[14px] font-semibold"><MapPin size={15} style={{ color: HONEY }} />Уручье · {b.addr}</a>
            <a href="#reviews" className="inline-flex items-center gap-1.5 rounded-full bg-[#2b1a10] px-3 py-1.5 text-[14px] font-bold text-[#f7f0e6]"><Star size={14} fill="#f2b33d" strokeWidth={0} />{b.rating} · {b.marks} оценок · {b.rev} отзывов</a>
          </div>
          <h1 className="mt-6 sm:mt-7">
            <span className="block text-[14px] font-bold uppercase tracking-[0.14em] sm:text-[17px] sm:tracking-[0.16em]" style={{ color: DEEP }}>Шугаринг · воск · LPG · эндосфера</span>
            <Smooth as="span" from={46} className={`${DISP} mt-3 block text-[clamp(64px,10.5vw,156px)] font-medium lowercase leading-[0.88] tracking-[-0.055em]`}>гладко</Smooth>
            <span className={`${DISP} mt-2 block text-[clamp(22px,2.6vw,36px)] font-light leading-[1.15] tracking-[-0.02em]`}>студия депиляции и&nbsp;тела на&nbsp;Уручье</span>
          </h1>
          <p className="mt-5 hidden max-w-[520px] text-[18px] leading-[1.55] text-[#2b1a10]/75 sm:block">Шугаринг и восковая депиляция, LPG, вакуумный массаж и эндосфера, брови и ресницы. {b.addr}, {b.floor} — {b.metro}.</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#book" className="inline-flex h-14 items-center gap-2 rounded-full bg-[#d98a1f] px-7 text-[17px] font-bold text-[#2b1a10] shadow-[0_14px_30px_-12px_rgba(217,138,31,.8)] transition-transform hover:-translate-y-0.5">Записаться <ArrowRight size={18} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-full border-2 border-[#2b1a10] px-6 text-[17px] font-bold transition-colors hover:bg-[#2b1a10] hover:text-[#f7f0e6]"><Phone size={18} />{b.phone}</a>
          </div>
          <p className="mt-3 text-[15px] text-[#2b1a10]/60">Работаем до 20:00 · запись по телефону, в Telegram, Viber и WhatsApp</p>
        </div>
        <div className="relative overflow-hidden rounded-[40px]" style={{ background: `radial-gradient(120% 90% at 50% 20%, #fff8ee 0%, ${BLUSH} 70%, #e9bfa6 100%)` }}>
          <div className="absolute left-4 right-4 top-4 z-10 flex items-start justify-between gap-2 md:left-6 md:right-6 md:top-6">
            <div className="rounded-[18px] bg-white/75 px-3.5 py-2 backdrop-blur">
              <p className="text-[13px] font-semibold text-[#2b1a10]/60">Паста размята</p>
              <p className={`${DISP} text-[30px] font-medium leading-none tabular-nums`}>{pc}%</p>
            </div>
            <span className="rounded-full bg-[#2b1a10] px-3 py-1.5 text-[13px] font-bold uppercase tracking-[0.12em] text-[#f7f0e6]">Сахарная паста</span>
          </div>
          <div ref={box} className="relative h-[380px] sm:h-[440px] lg:h-[540px]">
            {ready && !lite ? <Suspense fallback={<LitePaste />}><div className="absolute inset-0"><PasteScene active={inView} onKnead={setPc} reset={rs} /></div></Suspense> : <LitePaste />}
          </div>
          <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between gap-3 md:bottom-6 md:left-6 md:right-6">
            <p className="max-w-[340px] rounded-[16px] bg-white/75 px-3.5 py-2 text-[15px] font-semibold leading-snug backdrop-blur" aria-live="polite">{lite ? 'Тёплая сахарная паста — основа шугаринга' : msg}</p>
            {!lite && pc > 0 && <button type="button" onClick={() => { setRs(r => r + 1); setPc(0) }} className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-white/80 px-3 text-[14px] font-bold backdrop-blur"><RotateCcw size={14} />Заново</button>}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
const CATS = [
  { k: 'Депиляция', items: [
    ['Шугаринг', 'Сахарная паста, любые зоны: ноги, руки, подмышки, бикини, лицо.', 'от 15 мин'],
    ['Восковая депиляция', 'Тёплый воск — быстро для больших зон. Мастер старается сделать максимально мягко.', 'от 15 мин'],
  ] },
  { k: 'Тело', items: [
    ['LPG-массаж', 'Аппаратный роликовый массаж для коррекции фигуры. Обычно — курсом.', 'около 40 мин'],
    ['Эндосфера', '«Сфера» — компрессионная микровибрация. Перед сеансом мастер подробно расспросит о целях.', 'около 45 мин'],
    ['Вакуумный массаж', 'Работа с отёчностью и тонусом кожи.', 'уточняйте'],
    ['Коррекция фигуры', 'Подберём сочетание процедур под вашу задачу на консультации.', 'консультация'],
  ] },
  { k: 'Лицо и брови', items: [
    ['Окрашивание бровей', 'Форма и цвет под ваш тип лица.', 'около 30 мин'],
    ['Окрашивание ресниц', 'Выразительный взгляд без туши.', 'около 20 мин'],
    ['Перманент губ', 'Мягкий контур и оттенок. Консультация перед процедурой.', 'уточняйте'],
  ] },
]
function Services() {
  const [c, setC] = useState(0)
  return (
    <section id="services" className="scroll-mt-20 bg-[#2b1a10] px-4 py-20 text-[#f7f0e6] md:px-8 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2><Smooth className={`${DISP} block text-[clamp(44px,7vw,104px)] font-medium lowercase leading-[0.9] tracking-[-0.05em]`}>услуги</Smooth></h2>
          <div className="flex flex-wrap gap-1.5 rounded-full bg-white/[.06] p-1.5" role="tablist" aria-label="Категории">
            {CATS.map((x, i) => <button key={x.k} role="tab" aria-selected={c === i} type="button" onClick={() => setC(i)} className={`h-11 rounded-full px-4 text-[15px] font-bold transition-colors ${c === i ? 'bg-[#d98a1f] text-[#2b1a10]' : 'text-[#f7f0e6]/75 hover:text-[#f7f0e6]'}`}>{x.k}</button>)}
          </div>
        </div>
        <p className="mt-4 max-w-[560px] text-[16px] text-[#f7f0e6]/60">Цены на карточке студии не опубликованы — стоимость назовёт администратор при записи, она зависит от зоны и процедуры.</p>
        <AnimatePresence mode="wait">
          <motion.ul key={c} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="mt-10 grid gap-3 md:grid-cols-2">
            {CATS[c].items.map(([t, d, dur]) => (
              <li key={t} className="group flex flex-col justify-between gap-6 rounded-[28px] border border-[#f7f0e6]/12 p-6 transition-colors hover:bg-[#f7f0e6] hover:text-[#2b1a10] md:p-7">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className={`${DISP} text-[24px] font-medium leading-[1.1] tracking-[-0.03em] md:text-[28px]`}>{t}</h3>
                    <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-[#f7f0e6]/10 px-2.5 py-1 text-[13px] font-semibold group-hover:bg-[#2b1a10]/8"><Clock size={13} />{dur}</span>
                  </div>
                  <p className="mt-2 text-[16px] leading-[1.5] opacity-70">{d}</p>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[14px] opacity-55">цена — уточнит администратор</span>
                  <a href="#book" data-svc={t} className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[#d98a1f] px-5 text-[15px] font-bold text-[#2b1a10]">Записаться <ArrowRight size={16} /></a>
                </div>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  )
}

/* ---------------- prep planner (useful feature) ---------------- */
const pad = n => String(n).padStart(2, '0')
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x }
const human = d => d.toLocaleDateString('ru-RU', { weekday: 'short', day: 'numeric', month: 'long' })
const PREP = {
  'Шугаринг': [[-21, 'Перестаньте брить зону', 'Волоску нужно отрасти примерно до 3–5 мм — так паста захватит его целиком.'], [-2, 'Мягкий скраб', 'Отшелушит кожу — волоски выйдут легче.'], [0, 'День визита', 'Без кремов и масел на зоне. Удобная одежда из хлопка.'], [1, 'Первые сутки', 'Без сауны, бассейна, загара и тесной синтетики.'], [3, 'Уход дальше', 'Скраб 2–3 раза в неделю и увлажнение — против вросших волос.']],
  'Воск': [[-21, 'Перестаньте брить зону', 'Для воска волоску тоже нужна длина — ориентир около 4–5 мм.'], [-2, 'Мягкий скраб', 'Подготовит кожу, процедура пройдёт комфортнее.'], [0, 'День визита', 'Чистая кожа без кремов. Расскажите мастеру о чувствительности.'], [1, 'Первые сутки', 'Без горячей ванны, сауны и солнца.'], [3, 'Уход дальше', 'Регулярный скраб и увлажнение.']],
  'LPG / эндосфера': [[-1, 'Накануне', 'Пейте воду — так процедура и лимфодренаж работают лучше.'], [0, 'День визита', 'Для LPG нужен специальный костюм — уточните при записи. Лучше без плотного обеда за час.'], [0, 'Перед сеансом', 'Мастер расспросит о самочувствии и целях — расскажите о противопоказаниях.'], [1, 'После', 'Больше воды и движения. Эффект копится курсом — следующий визит согласуйте сразу.']],
}
function makeIcs(date, kind) {
  const ymd = iso(date).replace(/-/g, '')
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//gladko-demo//RU', 'BEGIN:VEVENT', `UID:${ymd}-gladko@demo`, `DTSTAMP:${ymd}T090000`, `DTSTART;VALUE=DATE:${ymd}`, `SUMMARY:Gladko: ${kind} — визит`, `DESCRIPTION:Запись: ${b.phone}`, `LOCATION:Минск\\, ${b.addr}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')
  const url = URL.createObjectURL(new Blob([body], { type: 'text/calendar;charset=utf-8' }))
  const a = document.createElement('a'); a.href = url; a.download = 'gladko-vizit.ics'; document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
function Prep() {
  const [kind, setKind] = useState('Шугаринг')
  const [date, setDate] = useState(() => iso(addD(new Date(), 21)))
  const visit = new Date(date + 'T00:00:00')
  const today = new Date(); today.setHours(0, 0, 0, 0)
  return (
    <section id="prep" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <p className="text-[15px] font-bold uppercase tracking-[0.16em]" style={{ color: DEEP }}>Полезное</p>
        <h2 className="mt-3 max-w-[900px]"><Smooth className={`${DISP} block text-[clamp(36px,5.4vw,80px)] font-medium leading-[0.95] tracking-[-0.045em]`}>План подготовки к визиту</Smooth></h2>
        <p className="mt-4 max-w-[620px] text-[17px] leading-[1.55] text-[#2b1a10]/70">Выберите процедуру и дату — составим памятку по дням: когда перестать брить, когда скраб и что нельзя после. Общие рекомендации — мастер уточнит под вашу кожу.</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-[380px_1fr]">
          <div className="h-fit space-y-6 rounded-[30px] bg-white p-6 md:p-7">
            <fieldset><legend className="text-[15px] font-bold text-[#2b1a10]/60">Процедура</legend>
              <div className="mt-3 flex flex-wrap gap-2">{Object.keys(PREP).map(k => <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={`h-12 rounded-full border-2 px-4 text-[16px] font-bold transition-colors ${kind === k ? 'border-[#2b1a10] bg-[#2b1a10] text-white' : 'border-[#2b1a10]/15 hover:border-[#2b1a10]/40'}`}>{k}</button>)}</div>
            </fieldset>
            <label className="block"><span className="text-[15px] font-bold text-[#2b1a10]/60">Дата визита</span>
              <input type="date" value={date} min={iso(today)} onChange={e => e.target.value && setDate(e.target.value)} className="mt-2 block h-14 w-full rounded-[16px] border-2 border-[#2b1a10]/15 bg-[#f7f0e6] px-4 text-[17px] font-semibold outline-none focus:border-[#d98a1f]" />
            </label>
            <div className="grid gap-2">
              <a href="#book" data-svc={kind} className="flex h-14 items-center justify-center gap-2 rounded-full bg-[#d98a1f] text-[16px] font-bold text-[#2b1a10]">Записаться на эту дату <ArrowRight size={18} /></a>
              <button type="button" onClick={() => makeIcs(visit, kind)} className="flex h-12 items-center justify-center gap-2 rounded-full border-2 border-[#2b1a10]/15 text-[15px] font-bold"><CalendarPlus size={17} />Добавить в календарь</button>
            </div>
          </div>
          <ol className="relative space-y-3 before:absolute before:bottom-6 before:left-[27px] before:top-6 before:w-[2px] before:bg-[#2b1a10]/12">
            <AnimatePresence mode="popLayout">
              {PREP[kind].map(([off, t, d], i) => {
                const day = addD(visit, off), past = day < today
                return (
                  <motion.li key={kind + i} layout initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.06, ...SPR }}
                    className={`relative flex gap-4 rounded-[24px] p-4 md:p-5 ${off === 0 ? 'bg-[#2b1a10] text-[#f7f0e6]' : 'bg-white/70'}`}>
                    <span className={`relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full text-[14px] font-extrabold ${off === 0 ? 'bg-[#d98a1f] text-[#2b1a10]' : 'bg-[#f1d3c2]'}`}>{off === 0 ? 'Д' : (off > 0 ? '+' : '−') + Math.abs(off)}</span>
                    <div className="min-w-0">
                      <p className={`text-[14px] font-semibold ${off === 0 ? 'text-[#f7f0e6]/60' : 'text-[#2b1a10]/55'}`}>{human(day)}{past ? ' · уже прошло — ничего страшного' : ''}</p>
                      <p className="mt-0.5 text-[19px] font-extrabold">{t}</p>
                      <p className={`mt-1 text-[16px] leading-[1.5] ${off === 0 ? 'text-[#f7f0e6]/75' : 'text-[#2b1a10]/70'}`}>{d}</p>
                    </div>
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const STEPS = [
  ['Запись', 'Звонок, Telegram, Viber, WhatsApp или форма на сайте — подберём удобное время.'],
  ['Короткий опрос', 'Мастер расспросит о коже, самочувствии и целях — до начала процедуры.'],
  ['Процедура', 'Аккуратно и в спокойном темпе. Если чувствительно — скажите, мастер подстроится.'],
  ['Рекомендации', 'Подскажем уход после и когда приходить в следующий раз.'],
]
function How() {
  return (
    <section id="how" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto max-w-[1280px] rounded-[40px] p-6 md:p-12" style={{ background: BLUSH }}>
        <h2><Smooth className={`${DISP} block text-[clamp(36px,5.4vw,80px)] font-medium leading-[0.95] tracking-[-0.045em]`}>Как проходит визит</Smooth></h2>
        <ol className="mt-10 grid gap-3 md:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.08} className="rounded-[26px] bg-[#f7f0e6] p-6">
              <span className={`${DISP} text-[44px] font-light leading-none`} style={{ color: HONEY }}>{i + 1}</span>
              <h3 className="mt-6 text-[21px] font-extrabold">{t}</h3>
              <p className="mt-2 text-[16px] leading-[1.5] text-[#2b1a10]/70">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- reviews ---------------- */
const QUOTES = [
  ['Маргарита', 'Процедура «сфера»: подробный опрос перед сеансом и качественный массаж.'],
  ['Катерина', 'Бикини и голени воском — мастер старалась максимально снизить боль.'],
  ['Массажисты', 'Профессионалы, дружелюбная атмосфера — пишут гости в декабре 2025.'],
]
function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1280px] gap-4 md:grid-cols-[1fr_1.4fr]">
        <Reveal className="flex flex-col rounded-[36px] bg-[#2b1a10] p-7 text-[#f7f0e6] md:p-9">
          <p className="text-[16px] font-bold text-[#f7f0e6]/60">Яндекс Карты</p>
          <p className={`${DISP} mt-4 text-[clamp(96px,12vw,170px)] font-medium leading-[0.8] tracking-[-0.06em]`} style={{ color: HONEY }}>{b.rating}</p>
          <div className="mt-5 flex gap-1">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={24} fill="#f2b33d" strokeWidth={0} />)}</div>
          <p className="mt-5 text-[19px] font-bold">{b.marks} оценок · {b.rev} отзывов</p>
          <a href={`https://yandex.by/maps/org/gladko/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-8 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-[#f7f0e6] px-5 text-[15px] font-bold text-[#2b1a10] md:mt-auto">Читать отзывы <ArrowUpRight size={16} /></a>
        </Reveal>
        <div className="grid gap-4">
          {QUOTES.map(([n, q], i) => (
            <Reveal key={n} delay={i * 0.06} className="flex gap-5 rounded-[30px] bg-white p-6 md:p-7">
              <span className={`${DISP} grid h-14 w-14 shrink-0 place-items-center rounded-full text-[22px] font-medium`} style={{ background: BLUSH }}>{n[0]}</span>
              <div>
                <p className="text-[18px] font-extrabold">{n}</p>
                <p className="mt-1 text-[17px] leading-[1.5] text-[#2b1a10]/75">{q}</p>
              </div>
            </Reveal>
          ))}
          <p className="text-[14px] text-[#2b1a10]/50">Пересказ отзывов с Яндекс Карт.</p>
        </div>
      </div>
    </section>
  )
}

/* ---------------- bot ---------------- */
const MSGS = [
  { me: false, t: 'Привет! Это Gladko. Что записываем?', btn: ['Шугаринг', 'Воск', 'LPG'] },
  { me: true, t: 'Шугаринг' },
  { me: false, t: 'Свободно в четверг:', btn: ['12:00', '17:30'] },
  { me: true, t: '17:30' },
  { me: false, t: 'Готово! Напомню за 2 часа и пришлю памятку по подготовке.' },
]
function Bot() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  return (
    <section ref={ref} id="bot" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 rounded-[40px] bg-white p-6 md:grid-cols-[1.1fr_1fr] md:p-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#2b1a10] px-3 py-1.5 text-[14px] font-bold text-[#f7f0e6]"><TG width={16} height={16} />Telegram</span>
          <h2 className={`${DISP} mt-5 text-[clamp(32px,4.4vw,60px)] font-medium leading-[1] tracking-[-0.04em]`}>Запись через Telegram-бот</h2>
          <p className="mt-4 max-w-[520px] text-[18px] leading-[1.5] text-[#2b1a10]/75">Запись в 3 касания: процедура, день, время. Бот напомнит за 2 часа, а студия сразу получит запись в Telegram.</p>
          <ul className="mt-6 grid gap-2 text-[16px] font-medium">
            {[[Check, 'Без звонков в рабочее время'], [Bell, 'Напоминание за 2 часа'], [Send, 'Запись сразу у администратора']].map(([I, t]) => <li key={t} className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#d98a1f] text-[#2b1a10]"><I size={16} /></span>{t}</li>)}
          </ul>
          <a href={BOT} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-[#2b1a10] px-7 text-[17px] font-bold text-[#f7f0e6] transition-colors hover:bg-[#8a4b12]">Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="mx-auto w-full max-w-[360px] rounded-[36px] bg-[#2b1a10] p-3">
          <div className="rounded-[28px] bg-[#f7f0e6] p-4">
            <div className="flex items-center gap-3 border-b border-[#2b1a10]/10 pb-3">
              <span className={`${DISP} grid h-10 w-10 place-items-center rounded-full bg-[#d98a1f] text-[16px] font-medium`}>g</span>
              <span><span className="block text-[15px] font-bold">Gladko · запись</span><span className="block text-[13px] text-[#2b1a10]/50">бот</span></span>
            </div>
            <div className="mt-4 min-h-[290px] space-y-2.5">
              {MSGS.map((m, k) => (
                <motion.div key={k} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + k * 0.55, ...SPR }} className={m.me ? 'flex justify-end' : ''}>
                  <div className={`max-w-[85%] rounded-[18px] px-3.5 py-2 text-[15px] ${m.me ? 'rounded-br-[6px] bg-[#2b1a10] text-[#f7f0e6]' : 'rounded-bl-[6px] bg-white shadow-sm'}`}>{m.t}</div>
                  {m.btn && <div className="mt-1.5 flex flex-wrap gap-1.5">{m.btn.map(x => <span key={x} className="rounded-[10px] border border-[#2b1a10]/10 bg-white px-3 py-1.5 text-[14px] font-medium">{x}</span>)}</div>}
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
  ['Шугаринг или воск — что выбрать?', 'Оба метода удаляют волос с корнем. Шугаринг часто выбирают для чувствительной кожи, воск — для больших зон. Мастер посоветует на месте.'],
  ['Какая длина волос нужна?', 'Обычно 3–5 мм — это примерно 2–3 недели без бритья. Если короче, паста или воск могут захватить не всё.'],
  ['Это больно?', 'Ощущения индивидуальны. В отзывах отмечают, что мастера стараются максимально снизить боль. Скажите о чувствительности — подстроятся.'],
  ['Сколько процедур LPG или эндосферы нужно?', 'Аппаратные процедуры обычно проходят курсом. Количество сеансов мастер подскажет после первой консультации.'],
  ['Сколько стоит?', 'Цены на карточке студии не опубликованы. Стоимость назовёт администратор при записи — она зависит от зоны и процедуры.'],
  ['Как добраться?', `${b.addr}, ${b.floor}. От метро Уручье около 250 метров.`],
]
function FaqItem({ q, a, open, onClick, id }) {
  return (
    <div className={`rounded-[22px] transition-colors ${open ? 'bg-white' : 'bg-white/50'}`}>
      <h3>
        <button type="button" onClick={onClick} aria-expanded={open} aria-controls={id} className="flex w-full items-center justify-between gap-4 p-5 text-left text-[18px] font-bold md:px-6">
          {q}<motion.span animate={{ rotate: open ? 45 : 0 }} transition={SPR} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${open ? 'bg-[#d98a1f]' : 'bg-[#2b1a10]/5'}`}><Plus size={18} /></motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden"><p className="px-5 pb-5 text-[16px] leading-[1.55] text-[#2b1a10]/70 md:px-6">{a}</p></motion.div>}
      </AnimatePresence>
    </div>
  )
}
function Faq() {
  const [o, setO] = useState(0)
  return (
    <section id="faq" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1280px] gap-8 lg:grid-cols-[400px_1fr]">
        <div>
          <h2><Smooth className={`${DISP} block text-[clamp(40px,5vw,72px)] font-medium lowercase leading-[0.95] tracking-[-0.045em]`}>вопросы</Smooth></h2>
          <p className="mt-4 text-[17px] text-[#2b1a10]/70">Не нашли ответ? <a className="font-bold" style={{ color: DEEP }} href={'tel:' + tel(b.phone)}>{b.phone}</a></p>
        </div>
        <div className="space-y-2">{FAQ.map(([q, a], k) => <FaqItem key={q} id={'gfaq' + k} q={q} a={a} open={o === k} onClick={() => setO(o === k ? -1 : k)} />)}</div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const QUICK = ['Шугаринг', 'Восковая депиляция', 'LPG-массаж', 'Эндосфера', 'Вакуумный массаж', 'Коррекция фигуры', 'Окрашивание бровей', 'Окрашивание ресниц', 'Перманент губ']
const WHEN = ['Ближайшее свободное', 'Будни днём', 'Будни вечером', 'Выходные']
const WHO = ['Любой мастер', 'Маргарита', 'Катерина']
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0)
  const [when, setWhen] = useState(WHEN[0])
  const [who, setWho] = useState(WHO[0])
  const [err, setErr] = useState('')
  const nameRef = useRef(null)
  useEffect(() => { if (step === 2) nameRef.current?.focus() }, [step])
  const next = e => {
    e.preventDefault()
    if (step === 0) { if (!bk.s.svc) return setErr('Выберите процедуру'); setErr(''); return setStep(1) }
    if (step === 1) return setStep(2)
    bk.submit()
  }
  const chip = on => `min-h-[48px] rounded-full border-2 px-4 text-[16px] font-bold transition-colors ${on ? 'border-[#2b1a10] bg-[#2b1a10] text-white' : 'border-[#2b1a10]/15 bg-white hover:border-[#2b1a10]/40'}`
  return (
    <section id="book" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1280px] gap-5 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col rounded-[36px] p-7 md:p-10" style={{ background: HONEY }}>
          <h2><Smooth className={`${DISP} block text-[clamp(44px,6vw,92px)] font-medium lowercase leading-[0.9] tracking-[-0.05em]`}>запись</Smooth></h2>
          <p className="mt-4 max-w-[420px] text-[17px] leading-[1.5]">Три коротких шага — администратор перезвонит и подтвердит время. Или напишите напрямую:</p>
          <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto">
            {SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-[52px] w-[52px] place-items-center rounded-full bg-[#2b1a10] text-[#f7f0e6] hover:bg-[#8a4b12]"><s.Icon width={20} height={20} /></a>)}
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-[52px] items-center gap-2 rounded-full border-2 border-[#2b1a10] px-5 text-[16px] font-bold"><Phone size={17} />{b.phone}</a>
          </div>
        </div>
        <div className="rounded-[36px] bg-white p-6 md:p-9">
          {bk.s.sent ? (
            <div role="status" className="flex min-h-[360px] flex-col items-start justify-center">
              <CheckDraw className="text-[#d98a1f]" />
              <h3 className={`${DISP} mt-5 text-[34px] font-medium tracking-[-0.04em]`}>Заявка принята</h3>
              <p className="mt-3 max-w-[440px] text-[17px] text-[#2b1a10]/70">Администратор перезвонит и подтвердит время. В готовом сайте заявка сразу придёт в Telegram студии.</p>
              <button type="button" onClick={() => { bk.reset(); setStep(0); setWho(WHO[0]); setWhen(WHEN[0]) }} className="mt-6 text-[15px] font-bold underline underline-offset-4" style={{ color: DEEP }}>Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex items-center justify-between"><h3 className="text-[22px] font-extrabold">{['Какая процедура?', 'Когда удобно?', 'Куда перезвонить?'][step]}</h3><span className="text-[15px] text-[#2b1a10]/50">Шаг {step + 1} из 3</span></div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">{[0, 1, 2].map(k => <span key={k} className="h-1.5 overflow-hidden rounded-full bg-[#2b1a10]/10"><motion.span className="block h-full bg-[#d98a1f]" animate={{ width: step >= k ? '100%' : '0%' }} /></span>)}</div>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }} className="mt-6 min-h-[210px]">
                  {step === 0 && <fieldset><legend className="sr-only">Процедура</legend>
                    <div className="flex flex-wrap gap-2">{QUICK.map(q => <button key={q} type="button" aria-pressed={bk.s.svc === q} onClick={() => { bk.upd('svc', q); setErr('') }} className={chip(bk.s.svc === q)}>{q}</button>)}</div>
                  </fieldset>}
                  {step === 1 && <div className="space-y-5">
                    <fieldset><legend className="text-[15px] font-semibold text-[#2b1a10]/60">Время</legend>
                      <div className="mt-2 flex flex-wrap gap-2">{WHEN.map(q => <button key={q} type="button" aria-pressed={when === q} onClick={() => setWhen(q)} className={chip(when === q)}>{q}</button>)}</div></fieldset>
                    <fieldset><legend className="text-[15px] font-semibold text-[#2b1a10]/60">Мастер</legend>
                      <div className="mt-2 flex flex-wrap gap-2">{WHO.map(q => <button key={q} type="button" aria-pressed={who === q} onClick={() => setWho(q)} className={chip(who === q)}>{q}</button>)}</div></fieldset>
                  </div>}
                  {step === 2 && <div className="space-y-4">
                    <label className="block"><span className="text-[15px] font-semibold">Имя</span>
                      <input ref={nameRef} value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className="mt-1.5 h-14 w-full rounded-[16px] border-2 border-[#2b1a10]/15 px-4 text-[17px] outline-none focus:border-[#d98a1f]" /></label>
                    <label className="block"><span className="text-[15px] font-semibold">Телефон *</span>
                      <input value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby="g-perr"
                        className={`mt-1.5 h-14 w-full rounded-[16px] border-2 px-4 text-[17px] outline-none focus:border-[#d98a1f] ${bk.s.err ? 'border-[#c0392b]' : 'border-[#2b1a10]/15'}`} /></label>
                    {bk.s.err && <p id="g-perr" className="text-[15px] font-semibold text-[#c0392b]">Проверьте номер: нужно 12 цифр с кодом +375.</p>}
                    <p className="text-[14px] text-[#2b1a10]/55">{bk.s.svc} · {when} · {who}</p>
                  </div>}
                </motion.div>
              </AnimatePresence>
              {err && <p role="alert" className="text-[15px] font-semibold text-[#c0392b]">{err}</p>}
              <div className="mt-6 flex items-center justify-between gap-3">
                {step ? <button type="button" onClick={() => setStep(step - 1)} className="h-12 px-2 text-[15px] font-bold">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-14 items-center gap-2 rounded-full bg-[#2b1a10] px-6 text-[17px] font-bold text-white disabled:opacity-60">{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Отправить'} <ArrowRight size={18} /></button>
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
      <div className="mx-auto grid max-w-[1280px] gap-5 lg:grid-cols-[420px_1fr]">
        <div className="rounded-[32px] bg-white p-7 md:p-9">
          <h2 className={`${DISP} text-[clamp(34px,3.6vw,52px)] font-medium tracking-[-0.045em]`}>Контакты</h2>
          <dl className="mt-7 space-y-5 text-[17px]">
            <div><dt className="text-[14px] font-semibold text-[#2b1a10]/55">Адрес</dt><dd className="mt-1 font-bold">{b.city}, {b.addr}, {b.floor}</dd><dd className="text-[15px] text-[#2b1a10]/60">{b.metro}</dd></div>
            <div><dt className="text-[14px] font-semibold text-[#2b1a10]/55">Телефон</dt><dd className="mt-1"><a href={'tel:' + tel(b.phone)} className="text-[24px] font-extrabold" style={{ color: DEEP }}>{b.phone}</a></dd></div>
            <div><dt className="flex items-center gap-1.5 text-[14px] font-semibold text-[#2b1a10]/55"><Clock size={14} />Часы работы</dt><dd className="mt-1">До 20:00 — точный график уточняйте по телефону</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">{SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-12 w-12 place-items-center rounded-full bg-[#2b1a10] text-[#f7f0e6] transition-colors hover:bg-[#8a4b12]"><s.Icon width={20} height={20} /></a>)}</div>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href="#book" className="inline-flex h-12 items-center gap-1.5 rounded-full bg-[#d98a1f] px-5 text-[15px] font-bold">Записаться <ArrowRight size={16} /></a>
            <a href={`https://yandex.by/maps/?rtext=~${encodeURIComponent('Минск, ' + b.addr)}`} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-full border-2 border-[#2b1a10]/15 px-5 text-[15px] font-bold">Маршрут <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[32px] md:h-auto md:min-h-[480px]"><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

function App() {
  useSmooth()
  const active = useSpy(['services', 'prep', 'how', 'reviews', 'bot', 'faq', 'book', 'contact'])
  return (
    <MotionConfig reducedMotion="user">
      <div className={`relative overflow-x-clip ${BODY}`} style={{ background: MILK, color: INK }}>
        <Ribbon name={b.name} bg={INK} fg={MILK} />
        <Header active={active} />
        <main>
          <Hero />
          <Services />
          <Prep />
          <How />
          <Reviews />
          <Bot />
          <Faq />
          <Book />
          <Contact />
        </main>
        <footer className="px-4 pb-10 md:px-8">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 border-t border-[#2b1a10]/15 pt-6 text-[15px] text-[#2b1a10]/65">
            <span>© 2026 Студия «{b.name}» · Концепт сайта — Артём</span>
            <span>{b.city}, {b.addr} · <a href={'tel:' + tel(b.phone)}>{b.phone}</a></span>
          </div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#f7f0e6]/95 backdrop-blur border-t border-[#2b1a10]/10" callCls="rounded-full border-2 border-[#2b1a10] text-[16px]" bookCls="rounded-full bg-[#d98a1f] text-[#2b1a10] text-[16px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
