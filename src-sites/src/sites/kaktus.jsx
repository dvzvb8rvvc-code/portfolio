import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useScroll, useInView, AnimatePresence, MotionConfig, useTransform, useMotionTemplate } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, Check, Plus, Star, MapPin, Clock, Send, Bell, CalendarPlus, RefreshCw } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, IG, TG, PORTFOLIO } from '../lib/kit'

const CactusScene = lazy(() => import('./kaktus3d'))

const b = {
  slug: 'kaktus', name: 'Кактус', addr: 'просп. Дзержинского, 123', floor: '1 этаж', city: 'Минск', metro: 'м. Малиновка, ~340 м', phone: '+375 29 110-68-32',
  rating: '5,0', marks: 764, rev: 320, oid: '60051008807',
  dikidi: 'https://dikidi.net/1116824', ig: 'https://instagram.com/kaktus_barbershop_minsk', tg: 'https://t.me/KAKTYC_MINSK', viber: 'viber://chat?number=%2B375291106832', wa: 'https://wa.me/375291106832',
}
const SAND = '#efe6d4', INK = '#0f2a1f', CACT = '#3f8f5a', TERRA = '#e2582b'
const F = "font-['Roboto_Flex',sans-serif]"
const SPR = { type: 'spring', stiffness: 360, damping: 28 }
const BOT = PORTFOLIO + 'bot/?b=' + b.slug
const VB = p => (<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...p}><path d="M12 2.2c-5 0-9 3.3-9 8.3 0 2.8 1.3 4.8 3.4 6.1V21l3.4-2.4c.7.1 1.4.2 2.2.2 5 0 9-3.3 9-8.3S17 2.2 12 2.2Zm4.6 11.9-.8.8c-.5.4-1.3.2-2.6-.5a12 12 0 0 1-4.9-5.1c-.3-.8-.3-1.4.1-1.8l.7-.7c.3-.3.8-.2 1 .1l1 1.5c.2.3.1.7-.1.9l-.4.4c.5 1.2 1.5 2.2 2.8 2.8l.4-.4c.3-.2.6-.3.9-.1l1.5 1c.4.3.5.8.4 1.1Z" /></svg>)
const WA = p => (<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...p}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z" /></svg>)
const SOC = [
  { k: 'Telegram', href: b.tg, Icon: TG }, { k: 'Instagram', href: b.ig, Icon: IG }, { k: 'Viber', href: b.viber, Icon: VB }, { k: 'WhatsApp', href: b.wa, Icon: WA },
]
const W = (w, g = 900) => ({ fontVariationSettings: `'wdth' ${w}, 'wght' ${g}` })

function useSpy(ids) {
  const [a, setA] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setA(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return a
}

/* ---------------- header ---------------- */
const NAV = [['services', 'Услуги'], ['next', 'Когда стричься'], ['how', 'Как записаться'], ['reviews', 'Отзывы'], ['contact', 'Контакты']]
function CactusMark({ size = 30 }) {
  return <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true"><rect x="12" y="3" width="8" height="24" rx="4" fill={CACT} /><path d="M12 17H8a3 3 0 0 1-3-3v-4" stroke={CACT} strokeWidth="4" strokeLinecap="round" fill="none" /><path d="M20 13h4a3 3 0 0 0 3-3V7" stroke={CACT} strokeWidth="4" strokeLinecap="round" fill="none" /><rect x="8" y="25" width="16" height="5" rx="1.5" fill={TERRA} /></svg>
}
function Header({ active }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#0f2a1f]/10 bg-[#efe6d4]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 md:px-8">
        <a href="#top" className="flex items-center gap-2" aria-label="Кактус — наверх"><CactusMark /><span className="text-[22px] uppercase leading-none" style={W(130, 900)}>Кактус</span></a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([id, t]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined} className={`rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors ${active === id ? 'bg-[#0f2a1f] text-[#efe6d4]' : 'hover:bg-[#0f2a1f]/5'}`}>{t}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={'tel:' + tel(b.phone)} className="hidden items-center gap-2 px-2 text-[15px] font-bold md:flex"><Phone size={16} />{b.phone}</a>
          <a href={b.dikidi} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#e2582b] px-4 text-[15px] font-bold text-white">Записаться<ArrowUpRight size={16} /></a>
        </div>
      </div>
    </header>
  )
}

/* ---------------- hero ---------------- */
const NOZ = [['1 мм', 0.012], ['3 мм', 0.045], ['6 мм', 0.09]]
function Hero() {
  const lite = useLite()
  const box = useRef(null)
  const inView = useInView(box, { margin: '100px' })
  const [ready, setReady] = useState(false)
  const [noz, setNoz] = useState(1)
  const [pc, setPc] = useState(0)
  const [regrow, setRegrow] = useState(0)
  useEffect(() => { const t = setTimeout(() => setReady(true), 200); return () => clearTimeout(t) }, [])
  return (
    <section id="top" className="relative px-4 pb-14 pt-8 md:px-8 md:pb-20 md:pt-10">
      <div className="mx-auto grid max-w-[1320px] items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="flex flex-wrap gap-2">
            <a href="#contact" className="inline-flex items-center gap-1.5 rounded-full border border-[#0f2a1f]/15 bg-white/60 px-3 py-1.5 text-[14px] font-semibold"><MapPin size={15} className="text-[#e2582b]" />Малиновка · {b.addr}</a>
            <a href="#reviews" className="inline-flex items-center gap-1.5 rounded-full bg-[#0f2a1f] px-3 py-1.5 text-[14px] font-bold text-[#efe6d4]"><Star size={14} fill="#f2b33d" strokeWidth={0} />{b.rating} · {b.marks} оценок</a>
          </div>
          <h1 className="mt-6 uppercase leading-[0.82]">
            <motion.span className="block text-[clamp(30px,4.2vw,56px)]" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={W(100, 700)}>Барбершоп</motion.span>
            <motion.span className="block text-[clamp(64px,8.6vw,140px)] tracking-[-0.03em] text-[#3f8f5a]" initial={{ fontVariationSettings: "'wdth' 25, 'wght' 900", opacity: 0 }} animate={{ fontVariationSettings: "'wdth' 151, 'wght' 1000", opacity: 1 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}>Кактус</motion.span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-5 max-w-[520px] text-[18px] leading-[1.5] text-[#0f2a1f]/75">
            Мужские и детские стрижки, борода, «Отец + сын». У метро Малиновка, {b.addr}, {b.floor}.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...SPR }} className="mt-7 flex flex-wrap items-center gap-3">
            <a href={b.dikidi} target="_blank" rel="noopener" className="inline-flex h-14 items-center gap-2 rounded-full bg-[#e2582b] px-7 text-[17px] font-bold text-white shadow-[0_6px_0_#a63c18] transition-transform active:translate-y-[4px] active:shadow-none">Записаться онлайн <ArrowUpRight size={18} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-full border-2 border-[#0f2a1f] px-6 text-[17px] font-bold transition-colors hover:bg-[#0f2a1f] hover:text-[#efe6d4]"><Phone size={18} />{b.phone}</a>
          </motion.div>
          <p className="mt-3 text-[15px] text-[#0f2a1f]/60">Онлайн-запись через DIKIDI · до 22:00</p>
        </div>
        <div className="relative overflow-hidden rounded-[36px] bg-[#e6d8bd] md:rounded-[44px]">
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#d9c6a2] to-transparent" />
          <div className="absolute left-4 right-4 top-4 z-10 flex items-start justify-between gap-2 md:left-6 md:right-6 md:top-6">
            <div className="rounded-[18px] bg-white/80 px-3 py-2 backdrop-blur">
              <p className="text-[13px] font-semibold text-[#0f2a1f]/60">Подстрижено</p>
              <p className="text-[32px] leading-none tabular-nums" style={W(120, 900)}>{pc}%</p>
            </div>
            <div className="flex gap-1 rounded-full bg-white/80 p-1 backdrop-blur" role="group" aria-label="Насадка">
              {NOZ.map(([t], i) => <button key={t} type="button" aria-pressed={noz === i} onClick={() => setNoz(i)} className={`h-10 rounded-full px-3 text-[14px] font-bold transition-colors ${noz === i ? 'bg-[#0f2a1f] text-white' : ''}`}>{t}</button>)}
            </div>
          </div>
          <div ref={box} className="relative h-[380px] touch-pan-y sm:h-[440px] lg:h-[560px]">
            {ready && !lite && <Suspense fallback={null}><div className="absolute inset-0 cursor-crosshair"><CactusScene active={inView} nozzle={NOZ[noz][1]} onProgress={setPc} regrow={regrow} /></div></Suspense>}
            {lite && <div className="grid h-full place-items-center"><CactusMark size={220} /></div>}
          </div>
          <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-2 md:bottom-6 md:left-6 md:right-6">
            <p className="text-[15px] font-semibold text-[#0f2a1f]/75">{lite ? 'Колючий, но аккуратный' : pc > 60 ? 'Отличная работа. Через пару недель отрастёт — как и у вас.' : 'Проведите по кактусу — подстригите его'}</p>
            {!lite && <button type="button" onClick={() => setRegrow(r => r + 1)} className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-white/80 px-3 text-[14px] font-bold backdrop-blur"><RefreshCw size={14} />Отрастить</button>}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
const SV = [
  { t: 'Первая стрижка', d: 'Знакомство с барбершопом — по прайсу на карточке.', p: '25 BYN' },
  { t: 'Студенческая стрижка', d: 'Для студентов — уточните условия при записи.', p: '30 BYN' },
  { t: 'Стрижка + борода', d: 'Стрижка и оформление бороды за один визит.', p: '50 BYN' },
  { t: '«Отец + сын»', d: 'Стрижки для папы и ребёнка вместе.', p: '60 BYN' },
  { t: 'Мужская стрижка', d: 'Фейд, классика, текстура — подберут форму под вас.', p: '' },
  { t: 'Детская стрижка', d: 'Аккуратно и спокойно, без спешки.', p: '' },
  { t: 'Борода', d: 'Форма, контур и советы по уходу.', p: '' },
]
function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-[#0f2a1f] px-4 py-20 text-[#efe6d4] md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(52px,8vw,120px)] uppercase leading-[0.85]" style={W(140, 900)}>Услуги</h2>
          <p className="max-w-[420px] text-[16px] text-[#efe6d4]/60">Цены — с карточки барбершопа на Яндекс Картах. Актуальный прайс уточняйте в DIKIDI или по телефону.</p>
        </div>
        <ul className="mt-10 grid gap-3 md:grid-cols-2">
          {SV.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.04} className={`group flex flex-col justify-between gap-5 rounded-[26px] p-6 transition-colors md:p-7 ${s.p ? 'bg-[#efe6d4] text-[#0f2a1f]' : 'border border-[#efe6d4]/15 hover:bg-[#efe6d4]/[.05]'}`}>
              <div className="flex items-start justify-between gap-4">
                <div><h3 className="text-[24px] leading-[1.1] md:text-[28px]" style={W(115, 800)}>{s.t}</h3><p className={`mt-2 text-[16px] leading-[1.5] ${s.p ? 'text-[#0f2a1f]/65' : 'text-[#efe6d4]/60'}`}>{s.d}</p></div>
                <span className={`shrink-0 leading-none tabular-nums ${s.p ? 'text-[26px] text-[#e2582b] md:text-[34px]' : 'pt-1 text-[15px] text-[#efe6d4]/50'}`} style={s.p ? W(120, 900) : undefined}>{s.p || 'цена — уточняйте'}</span>
              </div>
              <a href="#book" data-svc={s.t} className={`inline-flex h-11 w-fit items-center gap-1.5 rounded-full px-5 text-[15px] font-bold transition-colors ${s.p ? 'bg-[#0f2a1f] text-[#efe6d4] group-hover:bg-[#e2582b]' : 'bg-[#efe6d4] text-[#0f2a1f] group-hover:bg-[#e2582b] group-hover:text-white'}`}>Записаться <ArrowRight size={16} /></a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- masters ---------------- */
const MASTERS = [['Алеся Улащик', 'Барбер'], ['Владислав', 'Барбер'], ['Анна', 'Парикмахер']]
function Masters() {
  return (
    <section className="px-4 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[15px] font-bold uppercase tracking-[0.14em] text-[#e2582b]">Кого называют в отзывах</p>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {MASTERS.map(([n, r], i) => (
            <Reveal key={n} delay={i * 0.06} className="flex items-center gap-4 rounded-[26px] border border-[#0f2a1f]/12 bg-white/60 p-5">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#3f8f5a] text-[26px] text-white" style={W(130, 900)}>{n[0]}</span>
              <span className="min-w-0 flex-1"><span className="block text-[21px] leading-tight" style={W(110, 800)}>{n}</span><span className="block text-[15px] text-[#0f2a1f]/60">{r}</span></span>
              <a href="#book" data-svc={'Стрижка · мастер ' + n} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#0f2a1f] text-white" aria-label={'Записаться к мастеру ' + n}><ArrowRight size={18} /></a>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-[15px] text-[#0f2a1f]/60">Хвалят точную работу, советы по форме и уходу, спокойную атмосферу и музыку.</p>
      </div>
    </section>
  )
}

/* ---------------- next haircut planner (useful feature) ---------------- */
const STYLES = [
  ['Фейд / коротко по бокам', 14, 21], ['Классическая короткая', 21, 28], ['Средняя длина', 28, 42], ['Борода', 14, 21], ['Детская', 28, 42],
]
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d }
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x }
const human = d => d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })
function makeIcs(date, style) {
  const ymd = iso(date).replace(/-/g, '')
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//kaktus-demo//RU', 'BEGIN:VEVENT', `UID:${ymd}-kaktus@demo`, `DTSTAMP:${ymd}T090000`, `DTSTART:${ymd}T100000`, `DTEND:${ymd}T103000`,
    `SUMMARY:Пора в барбершоп «Кактус» (${style})`, `DESCRIPTION:Запись: ${b.dikidi} · ${b.phone}`, `LOCATION:Минск\\, ${b.addr}`,
    'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Пора записаться на стрижку', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')
  const url = URL.createObjectURL(new Blob([body], { type: 'text/calendar;charset=utf-8' }))
  const a = document.createElement('a'); a.href = url; a.download = 'kaktus-strizhka.ics'; document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
function NextCut() {
  const [st, setSt] = useState(0)
  const [last, setLast] = useState(iso(today()))
  const [lo, hi] = [STYLES[st][1], STYLES[st][2]]
  const base = last ? new Date(last + 'T00:00:00') : today()
  const from = addD(base, lo), to = addD(base, hi)
  const passed = Math.round((today() - base) / 864e5)
  const pos = Math.max(0, Math.min(42, passed))
  return (
    <section id="next" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto max-w-[1320px] overflow-hidden rounded-[40px] bg-[#3f8f5a] p-6 text-white md:p-12">
        <p className="text-[15px] font-bold uppercase tracking-[0.14em] text-[#0f2a1f]">Полезное</p>
        <h2 className="mt-2 max-w-[900px] text-[clamp(40px,6vw,92px)] uppercase leading-[0.86]" style={W(120, 900)}>Когда снова к барберу?</h2>
        <p className="mt-4 max-w-[600px] text-[17px] leading-[1.5] text-white/85">Выберите стрижку и дату последнего визита — покажем, когда форма начнёт теряться, и добавим напоминание в календарь телефона.</p>
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-6 rounded-[30px] bg-[#efe6d4] p-6 text-[#0f2a1f] md:p-8">
            <fieldset><legend className="text-[15px] font-bold text-[#0f2a1f]/60">Ваша стрижка</legend>
              <div className="mt-3 flex flex-wrap gap-2">{STYLES.map(([t], i) => <button key={t} type="button" aria-pressed={st === i} onClick={() => setSt(i)} className={`h-12 rounded-full border-2 px-4 text-[16px] font-bold transition-colors ${st === i ? 'border-[#0f2a1f] bg-[#0f2a1f] text-white' : 'border-[#0f2a1f]/15 bg-white hover:border-[#0f2a1f]/40'}`}>{t}</button>)}</div>
            </fieldset>
            <label className="block"><span className="text-[15px] font-bold text-[#0f2a1f]/60">Последний раз стриглись</span>
              <input type="date" value={last} max={iso(today())} onChange={e => setLast(e.target.value)} className="mt-2 block h-14 w-full rounded-[16px] border-2 border-[#0f2a1f]/15 bg-white px-4 text-[17px] font-semibold outline-none focus:border-[#e2582b]" />
            </label>
            <div>
              <div className="relative h-14 rounded-[16px] bg-white">
                <div className="absolute inset-y-0 rounded-[16px] bg-[#3f8f5a]/25" style={{ left: `${(lo / 42) * 100}%`, width: `${((hi - lo) / 42) * 100}%` }} />
                {[0, 7, 14, 21, 28, 35, 42].map(d => <span key={d} className="absolute bottom-1 -translate-x-1/2 text-[12px] font-semibold text-[#0f2a1f]/45" style={{ left: `${Math.min(97, Math.max(3, (d / 42) * 100))}%` }}>{d / 7} нед</span>)}
                <motion.span className="absolute top-1.5 h-6 w-1.5 -translate-x-1/2 rounded-full bg-[#e2582b]" animate={{ left: `${(pos / 42) * 100}%` }} transition={SPR} />
              </div>
              <p className="mt-2 text-[14px] text-[#0f2a1f]/55">Красная метка — сегодня ({passed} дн. с визита). Интервалы — ориентир, барбер подскажет точнее под ваши волосы.</p>
            </div>
          </div>
          <div className="flex flex-col rounded-[30px] bg-[#0f2a1f] p-6 md:p-8">
            <p className="text-[15px] font-bold text-white/55">Следующая стрижка</p>
            <AnimatePresence mode="wait">
              <motion.p key={iso(from) + iso(to)} initial={{ opacity: 0, y: 20, fontVariationSettings: "'wdth' 40, 'wght' 900" }} animate={{ opacity: 1, y: 0, fontVariationSettings: "'wdth' 120, 'wght' 900" }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="mt-2 text-[clamp(38px,4.6vw,64px)] uppercase leading-[0.95] text-[#f2b33d]">{human(from)} — {human(to)}</motion.p>
            </AnimatePresence>
            <p className="mt-3 text-[16px] text-white/70">{passed >= lo ? 'Похоже, уже пора — запишитесь на ближайшее окно.' : `Через ${lo - passed} дн. — самое время записаться заранее: вечерние окна около 18:00 разбирают быстрее.`}</p>
            <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:mt-auto">
              <button type="button" onClick={() => makeIcs(from, STYLES[st][0])} className="flex h-14 items-center justify-center gap-2 rounded-full bg-[#efe6d4] text-[16px] font-bold text-[#0f2a1f]"><CalendarPlus size={18} />В календарь</button>
              <a href={b.dikidi} target="_blank" rel="noopener" className="flex h-14 items-center justify-center gap-2 rounded-full bg-[#e2582b] text-[16px] font-bold text-white">Записаться <ArrowUpRight size={18} /></a>
            </div>
            <p className="mt-3 text-[13px] text-white/45">Файл .ics откроется в календаре iPhone, Android или Outlook — с напоминанием.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- telegram bot ---------------- */
const MSGS = [
  { me: false, t: 'Привет! Это Кактус. К кому записать?', btn: ['Алеся', 'Владислав', 'Любой'] },
  { me: true, t: 'Любой' },
  { me: false, t: 'Стрижка + борода. Свободно:', btn: ['Сб 12:00', 'Сб 16:30'] },
  { me: true, t: 'Сб 16:30' },
  { me: false, t: 'Готово! Напомню за 2 часа.' },
]
function Bot() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  return (
    <section ref={ref} id="bot" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 rounded-[40px] border-2 border-[#0f2a1f] p-6 md:grid-cols-[1.1fr_1fr] md:p-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0f2a1f] px-3 py-1.5 text-[14px] font-bold text-[#efe6d4]"><TG width={16} height={16} />Telegram</span>
          <h2 className="mt-5 text-[clamp(40px,5.4vw,80px)] uppercase leading-[0.88]" style={W(115, 900)}>Запись через Telegram-бот</h2>
          <p className="mt-4 max-w-[520px] text-[18px] leading-[1.5] text-[#0f2a1f]/75">Запись в 3 касания: мастер, услуга, время. Бот напомнит за 2 часа, а барбершоп сразу получит запись в Telegram.</p>
          <ul className="mt-6 grid gap-2 text-[16px] font-medium">
            {[[Check, 'Без звонков и приложений'], [Bell, 'Напоминание за 2 часа'], [Send, 'Запись сразу у администратора в Telegram']].map(([I, t]) => <li key={t} className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#3f8f5a] text-white"><I size={16} /></span>{t}</li>)}
          </ul>
          <a href={BOT} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-[#0f2a1f] px-7 text-[17px] font-bold text-[#efe6d4] transition-colors hover:bg-[#e2582b]">Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="mx-auto w-full max-w-[360px] rounded-[36px] bg-[#0f2a1f] p-3">
          <div className="rounded-[28px] bg-[#f7f1e4] p-4">
            <div className="flex items-center gap-3 border-b border-[#0f2a1f]/10 pb-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white"><CactusMark size={24} /></span>
              <span><span className="block text-[15px] font-bold">Кактус · запись</span><span className="block text-[13px] text-[#0f2a1f]/50">бот</span></span>
            </div>
            <div className="mt-4 min-h-[290px] space-y-2.5">
              {MSGS.map((m, k) => (
                <motion.div key={k} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + k * 0.55, ...SPR }} className={m.me ? 'flex justify-end' : ''}>
                  <div className={`max-w-[85%] rounded-[18px] px-3.5 py-2 text-[15px] ${m.me ? 'rounded-br-[6px] bg-[#3f8f5a] text-white' : 'rounded-bl-[6px] bg-white shadow-sm'}`}>{m.t}</div>
                  {m.btn && <div className="mt-1.5 flex flex-wrap gap-1.5">{m.btn.map(x => <span key={x} className="rounded-[10px] border border-[#0f2a1f]/10 bg-white px-3 py-1.5 text-[14px] font-medium">{x}</span>)}</div>}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- how: kinetic width scrub ---------------- */
const STEPS = [
  ['Запись', 'DIKIDI, Telegram-бот, Viber, WhatsApp или звонок.'],
  ['Мастер', 'К своему барберу или к любому свободному.'],
  ['Приходите', `${b.addr}, ${b.floor} — ${b.metro}.`],
  ['Стрижка', 'Обсудите форму — подскажут по укладке и уходу.'],
]
function StepRow({ i, t, d, prog }) {
  const s = i / STEPS.length, e = (i + 1) / STEPS.length
  const w = useTransform(prog, [s - 0.15, s + 0.05, e, e + 0.15], [30, 140, 140, 60])
  const fv = useMotionTemplate`'wdth' ${w}, 'wght' 900`
  const op = useTransform(prog, [s - 0.15, s + 0.05], [0.25, 1])
  return (
    <motion.li style={{ opacity: op }} className="grid items-end gap-2 border-b border-[#0f2a1f]/15 py-5 md:grid-cols-[100px_1fr_380px] md:gap-6">
      <span className="text-[18px] font-bold text-[#e2582b]">0{i + 1}</span>
      <motion.h3 style={{ fontVariationSettings: fv }} className="whitespace-nowrap text-[clamp(40px,7vw,110px)] uppercase leading-[0.85]">{t}</motion.h3>
      <p className="pb-2 text-[17px] leading-[1.5] text-[#0f2a1f]/70">{d}</p>
    </motion.li>
  )
}
function How() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 40%'] })
  return (
    <section id="how" ref={ref} className="scroll-mt-20 overflow-hidden px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[15px] font-bold uppercase tracking-[0.14em] text-[#e2582b]">Как записаться</p>
        <ol className="mt-4 border-t border-[#0f2a1f]/15">{STEPS.map(([t, d], i) => <StepRow key={t} i={i} t={t} d={d} prog={scrollYProgress} />)}</ol>
      </div>
    </section>
  )
}

/* ---------------- reviews ---------------- */
function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-[#0f2a1f] px-4 py-20 text-[#efe6d4] md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr_1fr]">
          <Reveal className="rounded-[32px] bg-[#e2582b] p-7 text-white md:row-span-2 md:p-9">
            <p className="text-[16px] font-bold text-white/80">Яндекс Карты</p>
            <p className="mt-3 text-[clamp(110px,15vw,210px)] leading-[0.8]" style={W(140, 1000)}>{b.rating}</p>
            <div className="mt-4 flex gap-1">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={26} fill="#fff" strokeWidth={0} />)}</div>
            <p className="mt-6 text-[20px] font-bold">{b.marks} оценок · {b.rev} отзывов</p>
            <a href={`https://yandex.by/maps/org/kaktus/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-bold text-[#e2582b]">Читать отзывы <ArrowUpRight size={16} /></a>
          </Reveal>
          {[['98%', 'положительных об ожидании'], ['100%', 'об атмосфере и интерьере'], ['Точность', 'хвалят аккуратную работу и советы по форме'], ['Музыка', 'и спокойная атмосфера — пишут гости']].map(([n, d], k) => (
            <Reveal key={n} delay={k * 0.05} className="rounded-[32px] border border-[#efe6d4]/15 p-6 md:p-7">
              <p className="text-[clamp(44px,5vw,72px)] leading-[0.9] text-[#f2b33d]" style={W(125, 900)}>{n}</p>
              <p className="mt-3 text-[17px] text-[#efe6d4]/75">{d}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-[14px] text-[#efe6d4]/45">По данным отзывов на Яндекс Картах.</p>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
const FAQ = [
  ['Как записаться к конкретному мастеру?', 'В DIKIDI выберите мастера и время сами. Или напишите в Telegram, Viber, WhatsApp — администратор подберёт окно.'],
  ['Сколько длится стрижка?', 'Зависит от стрижки и длины. Ориентировочное время видно при записи в DIKIDI.'],
  ['Можно прийти с ребёнком?', 'Да, есть детские стрижки и услуга «Отец + сын» — можно постричься вместе.'],
  ['Что такое «Первая стрижка»?', 'Специальная цена для первого визита по прайсу на карточке барбершопа. Условия уточните при записи.'],
  ['Есть студенческая цена?', 'В прайсе есть студенческая стрижка. Возьмите студенческий и уточните условия при записи.'],
  ['Как оплатить?', 'Способы оплаты лучше уточнить у администратора.'],
]
function FaqItem({ q, a, open, onClick, id }) {
  return (
    <div className={`rounded-[22px] transition-colors ${open ? 'bg-white' : 'bg-white/45'}`}>
      <h3>
        <button type="button" onClick={onClick} aria-expanded={open} aria-controls={id} className="flex w-full items-center justify-between gap-4 p-5 text-left text-[18px] font-bold md:px-6">
          {q}<motion.span animate={{ rotate: open ? 45 : 0 }} transition={SPR} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${open ? 'bg-[#e2582b] text-white' : 'bg-[#0f2a1f]/5'}`}><Plus size={18} /></motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden"><p className="px-5 pb-5 text-[16px] leading-[1.55] text-[#0f2a1f]/70 md:px-6">{a}</p></motion.div>}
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
          <h2 className="text-[clamp(52px,6vw,84px)] uppercase leading-[0.85]" style={W(100, 900)}>Вопросы</h2>
          <p className="mt-4 text-[17px] text-[#0f2a1f]/70">Не нашли ответ? <a className="font-bold text-[#e2582b]" href={'tel:' + tel(b.phone)}>{b.phone}</a></p>
        </div>
        <div className="space-y-2">{FAQ.map(([q, a], k) => <FaqItem key={q} id={'kfaq' + k} q={q} a={a} open={o === k} onClick={() => setO(o === k ? -1 : k)} />)}</div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const QUICK = ['Мужская стрижка', 'Стрижка + борода', 'Борода', 'Детская стрижка', '«Отец + сын»', 'Первая стрижка', 'Студенческая стрижка']
const WHO = ['Любой свободный', 'Алеся Улащик', 'Владислав', 'Анна']
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0)
  const [who, setWho] = useState('Любой свободный')
  const [err, setErr] = useState('')
  const nameRef = useRef(null)
  useEffect(() => { if (step === 2) nameRef.current?.focus() }, [step])
  useEffect(() => { const m = WHO.find(w => bk.s.svc.includes(w)); if (m) setWho(m) }, [bk.s.svc])
  const next = e => {
    e.preventDefault()
    if (step === 0) { if (!bk.s.svc) return setErr('Выберите услугу'); setErr(''); return setStep(1) }
    if (step === 1) return setStep(2)
    bk.submit()
  }
  const chip = on => `h-12 rounded-full border-2 px-4 text-[16px] font-bold transition-colors ${on ? 'border-[#0f2a1f] bg-[#0f2a1f] text-white' : 'border-[#0f2a1f]/15 bg-white hover:border-[#0f2a1f]/40'}`
  return (
    <section id="book" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col rounded-[36px] bg-[#e2582b] p-7 text-white md:p-10">
          <h2 className="text-[clamp(52px,7vw,104px)] uppercase leading-[0.85]" style={W(130, 900)}>Запись</h2>
          <p className="mt-4 max-w-[420px] text-[17px] leading-[1.5] text-white/90">Оставьте заявку — администратор перезвонит. Или выберите время сами в DIKIDI.</p>
          <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto">
            <a href={b.dikidi} target="_blank" rel="noopener" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-5 text-[16px] font-bold text-[#e2582b]">Записаться в DIKIDI <ArrowUpRight size={17} /></a>
            {SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-[52px] w-[52px] place-items-center rounded-full border-2 border-white/40 hover:bg-white/10"><s.Icon width={20} height={20} /></a>)}
          </div>
        </div>
        <div className="rounded-[36px] bg-white p-6 md:p-9">
          {bk.s.sent ? (
            <div role="status" className="flex min-h-[340px] flex-col items-start justify-center">
              <CheckDraw className="text-[#3f8f5a]" />
              <h3 className="mt-5 text-[38px] uppercase" style={W(120, 900)}>Заявка принята</h3>
              <p className="mt-3 max-w-[420px] text-[17px] text-[#0f2a1f]/70">Администратор перезвонит и подтвердит время. В готовом сайте заявка сразу придёт в Telegram барбершопа.</p>
              <button type="button" onClick={() => { bk.reset(); setWho('Любой свободный'); setStep(0) }} className="mt-6 text-[15px] font-bold text-[#e2582b] underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex items-center justify-between"><h3 className="text-[22px] font-bold">{['Что делаем?', 'К кому?', 'Куда перезвонить?'][step]}</h3><span className="text-[15px] text-[#0f2a1f]/50">Шаг {step + 1} из 3</span></div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">{[0, 1, 2].map(k => <span key={k} className="h-1.5 overflow-hidden rounded-full bg-[#0f2a1f]/10"><motion.span className="block h-full bg-[#3f8f5a]" animate={{ width: step >= k ? '100%' : '0%' }} /></span>)}</div>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }} className="mt-6 min-h-[190px]">
                  {step === 0 && <fieldset><legend className="sr-only">Услуга</legend>
                    <div className="flex flex-wrap gap-2">{QUICK.map(q => <button key={q} type="button" aria-pressed={bk.s.svc === q} onClick={() => { bk.upd('svc', q); setErr('') }} className={chip(bk.s.svc === q)}>{q}</button>)}</div>
                    {bk.s.svc && !QUICK.includes(bk.s.svc) && <p className="mt-4 rounded-[14px] bg-[#efe6d4] p-3 text-[15px]"><b>Выбрано:</b> {bk.s.svc}</p>}
                  </fieldset>}
                  {step === 1 && <fieldset><legend className="sr-only">Мастер</legend>
                    <div className="grid gap-2 sm:grid-cols-2">{WHO.map(q => <button key={q} type="button" aria-pressed={who === q} onClick={() => setWho(q)} className={`flex h-14 items-center justify-between rounded-[16px] border-2 px-4 text-left text-[16px] font-bold ${who === q ? 'border-[#3f8f5a] bg-[#3f8f5a]/10' : 'border-[#0f2a1f]/12'}`}>{q}{who === q && <Check size={18} className="text-[#3f8f5a]" />}</button>)}</div>
                  </fieldset>}
                  {step === 2 && <div className="space-y-4">
                    <label className="block"><span className="text-[15px] font-semibold">Имя</span>
                      <input ref={nameRef} value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className="mt-1.5 h-14 w-full rounded-[16px] border-2 border-[#0f2a1f]/15 px-4 text-[17px] outline-none focus:border-[#3f8f5a]" /></label>
                    <label className="block"><span className="text-[15px] font-semibold">Телефон *</span>
                      <input value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby="k-perr"
                        className={`mt-1.5 h-14 w-full rounded-[16px] border-2 px-4 text-[17px] outline-none focus:border-[#3f8f5a] ${bk.s.err ? 'border-[#c0392b]' : 'border-[#0f2a1f]/15'}`} /></label>
                    {bk.s.err && <p id="k-perr" className="text-[15px] font-semibold text-[#c0392b]">Проверьте номер: нужно 12 цифр с кодом +375.</p>}
                    <p className="text-[14px] text-[#0f2a1f]/55">{bk.s.svc} · {who}</p>
                  </div>}
                </motion.div>
              </AnimatePresence>
              {err && <p role="alert" className="text-[15px] font-semibold text-[#c0392b]">{err}</p>}
              <div className="mt-6 flex items-center justify-between gap-3">
                {step ? <button type="button" onClick={() => setStep(step - 1)} className="h-12 px-2 text-[15px] font-bold">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-14 items-center gap-2 rounded-full bg-[#0f2a1f] px-6 text-[17px] font-bold text-white disabled:opacity-60">{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Отправить'} <ArrowRight size={18} /></button>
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
          <h2 className="text-[clamp(40px,4.4vw,64px)] uppercase leading-[0.9]" style={W(125, 900)}>Контакты</h2>
          <dl className="mt-7 space-y-5 text-[17px]">
            <div><dt className="text-[14px] font-semibold text-[#0f2a1f]/55">Адрес</dt><dd className="mt-1 font-bold">{b.city}, {b.addr}, {b.floor}</dd><dd className="text-[15px] text-[#0f2a1f]/60">{b.metro}</dd></div>
            <div><dt className="text-[14px] font-semibold text-[#0f2a1f]/55">Телефон</dt><dd className="mt-1"><a href={'tel:' + tel(b.phone)} className="text-[24px] font-extrabold text-[#e2582b]">{b.phone}</a></dd></div>
            <div><dt className="flex items-center gap-1.5 text-[14px] font-semibold text-[#0f2a1f]/55"><Clock size={14} />Часы работы</dt><dd className="mt-1">До 22:00 — точный график уточняйте</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">{SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-12 w-12 place-items-center rounded-full bg-[#0f2a1f] text-[#efe6d4] transition-colors hover:bg-[#e2582b]"><s.Icon width={20} height={20} /></a>)}</div>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href={b.dikidi} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-full bg-[#e2582b] px-5 text-[15px] font-bold text-white">Записаться <ArrowUpRight size={16} /></a>
            <a href={`https://yandex.by/maps/?rtext=~${encodeURIComponent('Минск, ' + b.addr)}`} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-full border-2 border-[#0f2a1f]/15 px-5 text-[15px] font-bold">Маршрут <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[32px] md:h-auto md:min-h-[480px]"><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

function App() {
  useSmooth()
  const active = useSpy(['services', 'next', 'bot', 'how', 'reviews', 'faq', 'book', 'contact'])
  return (
    <MotionConfig reducedMotion="user">
      <div className={`relative overflow-x-clip ${F}`} style={{ background: SAND, color: INK }}>
        <Ribbon name={b.name} bg={INK} fg={SAND} />
        <Header active={active} />
        <main>
          <Hero />
          <Services />
          <Masters />
          <NextCut />
          <Bot />
          <How />
          <Reviews />
          <Faq />
          <Book />
          <Contact />
        </main>
        <footer className="px-4 pb-10 md:px-8">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 border-t border-[#0f2a1f]/15 pt-6 text-[15px] text-[#0f2a1f]/65">
            <span>© 2026 Барбершоп «{b.name}» · Концепт сайта — Артём</span>
            <span>{b.city}, {b.addr} · <a href={'tel:' + tel(b.phone)}>{b.phone}</a></span>
          </div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#efe6d4]/95 backdrop-blur border-t border-[#0f2a1f]/10" callCls="rounded-full border-2 border-[#0f2a1f] text-[16px]" bookCls="rounded-full bg-[#e2582b] text-white text-[16px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
