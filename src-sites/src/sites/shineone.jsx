import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, AnimatePresence, MotionConfig, useInView } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, MapPin, Clock, Star, Plus, Minus, Check, Bell, RotateCcw, Snowflake, Truck, Warehouse, Recycle, Disc3, Gauge, CircleDot, Car, KeyRound, PackageOpen } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, LineReveal, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, useIsMobile, IG, TG } from '../lib/kit'

const WheelScene = lazy(() => import('./shineone3d'))

const b = {
  name: 'Shine. One', addr: 'ул. Янковского, 35, корп. 1', district: 'Сухарево', stop: 'ост. «Янковского»', city: 'Минск',
  phone: '+375 29 306-77-70', ig: 'https://instagram.com/shin.yankovskogo.35', tg: 'https://t.me/+375293067770',
  rating: '5,0', marks: 152, rev: 77, oid: '207404081306', slug: 'shineone',
}
const BG = '#ebebe6', PANEL = '#f7f7f3', INK = '#121212', Y = '#ffd21f', LINE = 'rgba(18,18,18,.14)'
const DISP = "font-['Archivo',sans-serif] [font-stretch:125%]", MONO = "font-['JetBrains_Mono',monospace]", BODY = "font-['Archivo',sans-serif]"
const go = id => { const el = document.querySelector(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { offset: -72 }) : el.scrollIntoView({ behavior: 'smooth' }) }
const pick = detail => { window.dispatchEvent(new CustomEvent('sh-pick', { detail })); go('#book') }
const Tag = ({ children, dark }) => <p className={`${MONO} text-[13px] font-bold uppercase tracking-[.12em] ${dark ? 'text-white/60' : 'text-[#121212]/60'}`}>{children}</p>

/* ---------------- star-pattern torque game ---------------- */
const P5 = i => { const a = Math.PI / 2 + (i / 5) * Math.PI * 2; return [50 + Math.cos(a) * 38, 50 - Math.sin(a) * 38] }
function Diagram({ tight, onNut, wrong }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" role="group" aria-label="Схема затяжки гаек">
      <circle cx="50" cy="50" r="46" fill="none" stroke={INK} strokeOpacity=".15" strokeDasharray="2 3" />
      {tight.slice(1).map((n, k) => { const [x1, y1] = P5(tight[k]), [x2, y2] = P5(n); return <motion.line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35 }} /> })}
      {[0, 1, 2, 3, 4].map(i => { const [x, y] = P5(i), on = tight.includes(i), ord = tight.indexOf(i); return (
        <g key={i} role="button" tabIndex={0} aria-label={`Гайка ${i + 1}${on ? ', затянута' : ''}`} onClick={() => onNut(i)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onNut(i) } }} className="cursor-pointer outline-none [&:focus-visible_circle]:stroke-[3]">
          <circle cx={x} cy={y} r="11" fill={on ? Y : wrong === i ? '#ff5a4f' : '#fff'} stroke={INK} strokeWidth="1.5" />
          <text x={x} y={y + 3.6} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={INK}>{on ? ord + 1 : '·'}</text>
        </g>) })}
    </svg>
  )
}
function useTorque() {
  const [tight, setTight] = useState([])
  const [wrong, setWrong] = useState(-1)
  const [msg, setMsg] = useState('Нажмите любую гайку на колесе или на схеме')
  const spin = useRef(0)
  const onNut = i => {
    setTight(t => {
      if (t.includes(i) || t.length >= 5) return t
      if (t.length >= 1) {
        const last = t[t.length - 1], d = (i - last + 5) % 5
        const dir = t.length >= 2 ? (t[1] - t[0] + 5) % 5 : null
        const ok = dir === null ? (d === 2 || d === 3) : d === dir
        if (!ok) { setWrong(i); setMsg('Не по кругу — через одну, крест-накрест'); setTimeout(() => setWrong(-1), 600); return t }
      }
      const n = [...t, i]
      setMsg(n.length === 5 ? 'Готово: затянуто крест-накрест, диск сел ровно' : ['', 'Теперь — через одну, напротив', 'Так держать: снова через одну', 'Ещё две', 'Последняя'][n.length])
      if (n.length === 5) spin.current = 1.6
      return n
    })
  }
  const reset = () => { setTight([]); setMsg('Нажмите любую гайку на колесе или на схеме') }
  return { tight, wrong, msg, onNut, reset, spin }
}
function WheelLite({ tight, onNut, wrong }) {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="#1a1b1d" /><circle cx="100" cy="100" r="66" fill="#cfd2d7" /><circle cx="100" cy="100" r="58" fill="#b5b9bf" />
      {Array.from({ length: 10 }, (_, k) => { const a = k / 10 * Math.PI * 2; return <line key={k} x1={100 + Math.cos(a) * 22} y1={100 + Math.sin(a) * 22} x2={100 + Math.cos(a) * 60} y2={100 + Math.sin(a) * 60} stroke="#e6e8eb" strokeWidth="7" /> })}
      <circle cx="100" cy="100" r="26" fill="#d9dce0" />
      {[0, 1, 2, 3, 4].map(i => { const a = Math.PI / 2 + i / 5 * Math.PI * 2; return <circle key={i} onClick={() => onNut(i)} className="cursor-pointer" cx={100 + Math.cos(a) * 17} cy={100 - Math.sin(a) * 17} r="5" fill={tight.includes(i) ? Y : wrong === i ? '#ff5a4f' : '#fff'} stroke="#121212" /> })}
    </svg>
  )
}

/* ---------------- hero ---------------- */
function Hero({ lite }) {
  const tq = useTorque()
  const mob = useIsMobile()
  const ref = useRef(null)
  const near = useInView(ref, { margin: '200px 0px' })
  const done = tq.tight.length === 5
  return (
    <section ref={ref} id="top" className="relative overflow-hidden px-5 pb-16 pt-8 md:px-10 md:pb-20 md:pt-14" style={{ background: BG }}>
      <div aria-hidden="true" className="absolute inset-0 opacity-60" style={{ backgroundImage: `linear-gradient(${LINE} 1px, transparent 1px), linear-gradient(90deg, ${LINE} 1px, transparent 1px)`, backgroundSize: '48px 48px', maskImage: 'radial-gradient(70% 80% at 70% 40%, #000, transparent)' }} />
      <div className="relative mx-auto grid max-w-[1320px] items-center gap-8 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`${MONO} rounded-sm px-2 py-1 text-[13px] font-bold uppercase tracking-[.1em]`} style={{ background: Y }}>Шиномонтаж</span>
            <span className={`${MONO} rounded-sm border px-2 py-1 text-[13px] font-bold uppercase tracking-[.1em]`} style={{ borderColor: LINE }}>+ кондиционеры</span>
            <span className={`${MONO} text-[13px] font-bold uppercase tracking-[.08em] text-[#121212]/60`}>{b.district} · {b.addr}</span>
          </div>
          <h1 className={`${DISP} mt-6 text-[clamp(40px,6.2vw,96px)] font-black uppercase leading-[.9] tracking-[-0.035em]`}>
            <LineReveal delay={0.05}>Переобувка</LineReveal>
            <LineReveal delay={0.12}>по записи —</LineReveal>
            <LineReveal delay={0.19}><span className="relative inline-block px-2" style={{ background: Y }}>без очереди</span></LineReveal>
          </h1>
          <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-[17px] font-bold hover:underline">
            <span className="flex gap-0.5" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={18} fill={INK} stroke={INK} />)}</span>
            {b.rating} · {b.marks} оценок · {b.rev} отзывов на Яндекс Картах
          </a>
          <p className="mt-5 max-w-[540px] text-[18px] leading-relaxed text-[#121212]/75">Бережно с литыми дисками, балансировка, затяжка динамометрическим ключом. Поможем выгрузить и загрузить колёса. Хранение шин, правка дисков, выезд и заправка кондиционеров.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#book" className="inline-flex h-16 items-center justify-center gap-2 rounded-sm px-8 text-[18px] font-extrabold uppercase tracking-[.02em] text-[#121212] shadow-[6px_6px_0_#121212] transition-transform hover:-translate-y-0.5" style={{ background: Y }}>Записаться <ArrowRight size={20} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-16 items-center justify-center gap-3 rounded-sm border-2 border-[#121212] px-7 text-[18px] font-extrabold hover:bg-[#121212] hover:text-white"><Phone size={19} />{b.phone}</a>
          </div>
          <p className={`${MONO} mt-5 text-[14px] text-[#121212]/60`}>до 20:00 · график уточняйте · {b.stop}</p>
        </div>
        <div className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-[560px]">
            {lite ? <div className="absolute inset-[8%]"><WheelLite {...tq} /></div> : near && <Suspense fallback={null}><WheelScene tight={tq.tight} onNut={tq.onNut} wrong={tq.wrong} spin={tq.spin} active={near} mobile={mob} /></Suspense>}
            <span className={`${MONO} pointer-events-none absolute left-0 top-2 text-[12px] font-bold uppercase tracking-[.12em] text-[#121212]/55`}>fig. 01 — затяжка колеса</span>
          </div>
          <div className="mx-auto -mt-4 flex max-w-[560px] items-center gap-4 rounded-sm border-2 border-[#121212] bg-[#f7f7f3] p-4 shadow-[6px_6px_0_#121212] md:gap-5">
            <div className="h-[92px] w-[92px] shrink-0"><Diagram {...tq} /></div>
            <div className="min-w-0 flex-1">
              <p className={`${MONO} text-[12px] font-bold uppercase tracking-[.12em] text-[#121212]/55`}>Попробуйте · {tq.tight.length}/5</p>
              <p className="mt-1 text-[17px] font-extrabold leading-snug" aria-live="polite">{tq.msg}</p>
              <p className="mt-1 text-[14px] leading-snug text-[#121212]/65">{done ? 'Так затягиваем каждое колесо — моментом по данным производителя.' : 'Гайки тянут крест-накрест, чтобы диск сел ровно.'}</p>
            </div>
            {tq.tight.length > 0 && <button type="button" onClick={tq.reset} aria-label="Сначала" className="grid h-11 w-11 shrink-0 place-items-center rounded-sm border border-[#121212]/30 hover:bg-[#121212] hover:text-white"><RotateCcw size={18} /></button>}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
const SVC = [
  { k: 'swap', t: 'Переобувка', d: 'Снятие, монтаж, балансировка и затяжка динамометрическим ключом. 4 колеса — ориентир с карточки 60–120 BYN, точнее по телефону.', I: CircleDot, time: 'по записи, без ожидания' },
  { k: 'bal', t: 'Балансировка', d: 'Если бьёт руль на скорости или после ремонта шины.', I: Gauge, time: 'обычно быстро' },
  { k: 'store', t: 'Хранение шин', d: 'Оставьте комплект до следующего сезона — не нужно возить на балкон.', I: Warehouse, time: 'при переобувке' },
  { k: 'disk', t: 'Прокатка и правка дисков', d: 'После ям и бордюров: вернём геометрию диска, если это возможно.', I: Disc3, time: 'после осмотра' },
  { k: 'util', t: 'Утилизация шин', d: 'Заберём старую резину, чтобы вам не искать, куда её деть.', I: Recycle, time: 'при визите' },
  { k: 'truck', t: 'Грузовой шиномонтаж', d: 'Микроавтобусы и грузовые — размер уточните при записи.', I: Truck, time: 'по записи' },
  { k: 'mobile', t: 'Выездной шиномонтаж', d: 'Приедем, если машину неудобно пригнать. Адрес и время — по телефону.', I: Car, time: 'по договорённости' },
  { k: 'ac', t: 'Заправка кондиционера', d: 'Заправка и проверка. По утечке подскажем, что делать.', I: Snowflake, time: 'обычно до часа' },
]
function Services() {
  return (
    <section id="services" className="border-t px-5 py-24 md:px-10 md:py-32" style={{ background: PANEL, borderColor: LINE }}>
      <div className="mx-auto max-w-[1320px]">
        <Tag>02 / Услуги</Tag>
        <div className="mt-3 grid gap-6 md:grid-cols-[1.2fr_.8fr] md:items-end">
          <h2 className={`${DISP} text-[clamp(34px,4.6vw,68px)] font-black uppercase leading-[.95] tracking-[-0.03em]`}>Всё для колёс <br className="hidden md:block" />и немного холода</h2>
          <p className="text-[17px] leading-relaxed text-[#121212]/70">Цена зависит от диаметра, типа авто и дисков — мастер назовёт её до начала работ.</p>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border sm:grid-cols-2 lg:grid-cols-4" style={{ borderColor: LINE, background: LINE }}>
          {SVC.map((s, i) => (
            <Reveal key={s.k} delay={(i % 4) * 0.05} className="group flex flex-col bg-[#f7f7f3] p-6 md:p-7">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-sm transition-colors group-hover:bg-[#ffd21f]" style={{ border: `1.5px solid ${INK}` }}><s.I size={22} /></span>
                <span className={`${MONO} text-[13px] font-bold text-[#121212]/40`}>{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className={`${DISP} mt-6 text-[19px] font-extrabold uppercase leading-tight tracking-[-0.01em]`}>{s.t}</h3>
              <p className="mt-2 flex-1 text-[16px] leading-relaxed text-[#121212]/70">{s.d}</p>
              <p className={`${MONO} mt-5 flex items-center gap-2 text-[13px] text-[#121212]/65`}><Clock size={15} />{s.time}</p>
              <button type="button" onClick={() => pick({ svc: s.t })} className="mt-5 inline-flex h-12 items-center justify-center gap-1.5 rounded-sm border-2 border-[#121212] text-[15px] font-extrabold uppercase hover:bg-[#121212] hover:text-white">Записаться</button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- request builder + checklist ---------------- */
const CARS = ['Легковой', 'Кроссовер / внедорожник', 'Микроавтобус', 'Грузовой']
const RIMS = ['R13–R15', 'R16–R17', 'R18–R19', 'R20 и больше']
const WHAT = ['Колёса в сборе (на дисках)', 'Только резина — нужна перебортовка']
const EXTRA = ['Хранение шин', 'Утилизация старых', 'Правка дисков', 'Заправка кондиционера']
function Opt({ on, onClick, children, multi }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={`flex min-h-[54px] items-center gap-2 rounded-sm border-2 px-4 py-2 text-left text-[16px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212] ${on ? 'border-[#121212] bg-[#ffd21f]' : 'border-[#121212]/15 bg-white hover:border-[#121212]/60'}`}>
      {multi && <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-[3px] border-2 border-[#121212] ${on ? 'bg-[#121212] text-[#ffd21f]' : ''}`}>{on && <Check size={13} strokeWidth={3} />}</span>}{children}
    </button>
  )
}
function Builder() {
  const [car, setCar] = useState(CARS[0]), [rim, setRim] = useState(RIMS[1]), [what, setWhat] = useState(WHAT[0]), [ex, setEx] = useState([]), [away, setAway] = useState(false)
  const togEx = x => setEx(e => e.includes(x) ? e.filter(y => y !== x) : [...e, x])
  const list = [
    { I: KeyRound, t: 'Ключ от секреток', d: 'Если стоят секретные болты — без ключа колесо не снять.' },
    what === WHAT[0] ? { I: PackageOpen, t: 'Освободите багажник', d: 'Колёса тяжёлые — поможем выгрузить и загрузить.' } : { I: PackageOpen, t: 'Резину — комплектом', d: 'Перебортовка занимает больше времени — учтём при записи.' },
    ...(ex.includes('Хранение шин') ? [{ I: Warehouse, t: 'Комплект на хранение', d: 'Что положить вместе с шинами (колпаки, болты) — подскажем.' }] : []),
    ...(ex.includes('Правка дисков') ? [{ I: Disc3, t: 'Покажите проблемный диск', d: 'Мастер осмотрит и скажет, можно ли выправить.' }] : []),
    ...(ex.includes('Заправка кондиционера') ? [{ I: Snowflake, t: 'Расскажите про кондиционер', d: 'Когда стал хуже холодить — это поможет найти утечку.' }] : []),
    ...(away ? [{ I: Car, t: 'Адрес для выезда', d: 'Где стоит машина и удобное время — уточним по телефону.' }] : []),
  ]
  const summary = `${away ? 'Выездной шиномонтаж' : 'Переобувка'} · ${car} · ${rim} · ${what.split(' —')[0]}${ex.length ? ' · ' + ex.join(', ') : ''}`
  return (
    <section id="builder" className="px-5 py-24 text-white md:px-10 md:py-32" style={{ background: INK }}>
      <div className="mx-auto max-w-[1320px]">
        <Tag dark>03 / Полезное · заявка за 20 секунд</Tag>
        <div className="mt-3 grid gap-6 md:grid-cols-[1.2fr_.8fr] md:items-end">
          <h2 className={`${DISP} text-[clamp(34px,4.6vw,68px)] font-black uppercase leading-[.95] tracking-[-0.03em]`}>Отметьте машину — <span style={{ color: Y }}>получите чек-лист</span></h2>
          <p className="text-[17px] leading-relaxed text-white/70">Мастер сразу поймёт, какой подъёмник и сколько времени нужно. А вы — что не забыть взять.</p>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
          <div className="space-y-7 rounded-sm bg-[#f7f7f3] p-6 text-[#121212] md:p-8">
            <fieldset><legend className={`${MONO} text-[13px] font-bold uppercase tracking-[.1em] text-[#121212]/60`}>A · Тип авто</legend>
              <div className="mt-3 grid grid-cols-2 gap-2">{CARS.map(x => <Opt key={x} on={car === x} onClick={() => setCar(x)}>{x}</Opt>)}</div></fieldset>
            <fieldset><legend className={`${MONO} text-[13px] font-bold uppercase tracking-[.1em] text-[#121212]/60`}>B · Диаметр (на боковине шины)</legend>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">{RIMS.map(x => <Opt key={x} on={rim === x} onClick={() => setRim(x)}>{x}</Opt>)}</div></fieldset>
            <fieldset><legend className={`${MONO} text-[13px] font-bold uppercase tracking-[.1em] text-[#121212]/60`}>C · Что привезёте</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">{WHAT.map(x => <Opt key={x} on={what === x} onClick={() => setWhat(x)}>{x}</Opt>)}</div></fieldset>
            <fieldset><legend className={`${MONO} text-[13px] font-bold uppercase tracking-[.1em] text-[#121212]/60`}>D · Дополнительно</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">{EXTRA.map(x => <Opt key={x} multi on={ex.includes(x)} onClick={() => togEx(x)}>{x}</Opt>)}
                <Opt multi on={away} onClick={() => setAway(!away)}>Нужен выезд к машине</Opt></div></fieldset>
          </div>
          <div className="flex flex-col rounded-sm border-2 border-[#ffd21f] p-6 md:p-8">
            <p className={`${MONO} text-[13px] font-bold uppercase tracking-[.1em]`} style={{ color: Y }}>Ваша заявка</p>
            <p className={`${DISP} mt-3 text-[22px] font-extrabold leading-snug`}>{summary}</p>
            <p className={`${MONO} mt-8 text-[13px] font-bold uppercase tracking-[.1em] text-white/60`}>Взять с собой</p>
            <ul className="mt-3 flex-1 space-y-3">
              <AnimatePresence initial={false}>{list.map(x => (
                <motion.li key={x.t} layout initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} className="flex gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-sm" style={{ background: Y, color: INK }}><x.I size={19} /></span>
                  <span><span className="block text-[17px] font-bold">{x.t}</span><span className="block text-[15px] leading-snug text-white/65">{x.d}</span></span>
                </motion.li>))}</AnimatePresence>
            </ul>
            <button type="button" onClick={() => pick({ svc: away ? 'Выездной шиномонтаж' : 'Переобувка', note: summary })} className="mt-8 inline-flex h-16 items-center justify-center gap-2 rounded-sm text-[17px] font-extrabold uppercase text-[#121212] hover:brightness-110" style={{ background: Y }}>Записаться с этой заявкой <ArrowRight size={19} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- telegram bot ---------------- */
function Bot() {
  return (
    <section id="bot" className="px-5 py-20 md:px-10 md:py-24" style={{ background: BG }}>
      <div className="mx-auto grid max-w-[1320px] items-center gap-8 rounded-sm border-2 border-[#121212] bg-[#f7f7f3] p-7 shadow-[8px_8px_0_#121212] md:grid-cols-[1.25fr_.75fr] md:p-12">
        <div>
          <Tag>04 / Новое</Tag>
          <h2 className={`${DISP} mt-3 text-[clamp(30px,3.8vw,56px)] font-black uppercase leading-[.95] tracking-[-0.03em]`}>Запись через <span className="px-1.5" style={{ background: Y }}>Telegram-бот</span></h2>
          <p className="mt-5 max-w-[580px] text-[17px] leading-relaxed text-[#121212]/75">Запись в 3 касания: услуга, марка, время. Бот напомнит за 2 часа до визита, а шиномонтаж сразу получит запись в Telegram — в сезон не нужно дозваниваться.</p>
          <a href={`/portfolio/bot/?b=${b.slug}`} target="_blank" rel="noopener" className="mt-7 inline-flex h-14 items-center gap-2 rounded-sm px-7 text-[17px] font-extrabold text-white hover:brightness-110" style={{ background: '#2aa0da' }}><TG />Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <ol className={`${MONO} space-y-2 text-[15px] font-bold`}>
          {['01  услуга', '02  марка и время', '03  подтвердить'].map(t => <li key={t} className="rounded-sm border-2 border-[#121212] bg-white px-4 py-3">{t}</li>)}
          <li className="flex items-center gap-2 rounded-sm px-4 py-3" style={{ background: Y }}><Bell size={17} />напоминание за 2 ч</li>
        </ol>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const HOW = [
  { t: 'Запись', d: 'Сайт, Telegram или звонок. Укажите авто и диаметр.' },
  { t: 'Приезжаете ко времени', d: 'По записи принимают вовремя — так пишут в отзывах.' },
  { t: 'Работа', d: 'Монтаж, балансировка, затяжка динамометрическим ключом крест-накрест.' },
  { t: 'Колёса в багажник', d: 'Старые — на хранение, в утилизацию или поможем загрузить.' },
]
function How() {
  return (
    <section id="how" className="border-t px-5 py-24 md:px-10 md:py-32" style={{ background: PANEL, borderColor: LINE }}>
      <div className="mx-auto max-w-[1320px]">
        <Tag>05 / Как это работает</Tag>
        <h2 className={`${DISP} mt-3 text-[clamp(34px,4.6vw,68px)] font-black uppercase leading-[.95] tracking-[-0.03em]`}>Четыре шага</h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-4">
          {HOW.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.07} className="relative rounded-sm border-2 border-[#121212] bg-white p-6">
              <span className={`${DISP} block text-[64px] font-black leading-none`} style={{ WebkitTextStroke: `2px ${INK}`, color: i === 0 ? Y : 'transparent' }}>{i + 1}</span>
              <h3 className="mt-5 text-[20px] font-extrabold">{s.t}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-[#121212]/70">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- reviews ---------------- */
const FACTS = [
  ['Аккуратно с литыми дисками', 'балансировка и затяжка динамометрическим ключом'],
  ['Помогают с колёсами', 'выгрузить из багажника и загрузить обратно'],
  ['Приняли вовремя', 'по записи — без ожидания'],
  ['Подсказали по кондиционеру', 'бесплатно проконсультировали по утечке'],
]
function Reviews() {
  return (
    <section id="reviews" className="px-5 py-24 md:px-10 md:py-32" style={{ background: BG }}>
      <div className="mx-auto max-w-[1320px]">
        <Tag>06 / Отзывы</Tag>
        <div className="mt-8 grid gap-4 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal className="rounded-sm p-8 md:p-10" style={{ background: Y }}>
            <p className={`${MONO} text-[13px] font-bold uppercase tracking-[.1em]`}>Яндекс Карты</p>
            <p className={`${DISP} mt-4 text-[clamp(110px,14vw,200px)] font-black leading-[.8] tracking-[-0.05em]`}>{b.rating}</p>
            <div className="mt-5 flex gap-1" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={24} fill={INK} stroke={INK} />)}</div>
            <p className="mt-4 text-[19px] font-bold">{b.marks} оценок · {b.rev} отзывов</p>
            <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-8 inline-flex h-14 items-center gap-2 rounded-sm border-2 border-[#121212] px-6 text-[17px] font-extrabold hover:bg-[#121212] hover:text-white">Читать отзывы <ArrowUpRight size={18} /></a>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {FACTS.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.06} className="flex flex-col justify-between rounded-sm border-2 border-[#121212] bg-[#f7f7f3] p-6">
                <span className={`${MONO} text-[13px] font-bold text-[#121212]/50`}>из отзывов · {String(i + 1).padStart(2, '0')}</span>
                <div className="mt-8"><p className={`${DISP} text-[22px] font-extrabold uppercase leading-tight tracking-[-0.01em]`}>{t}</p><p className="mt-2 text-[16px] text-[#121212]/70">{d}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const BSVC = SVC.map(s => s.t)
const WHEN = [{ t: 'Сегодня–завтра', d: 'если есть окно' }, { t: 'На этой неделе', d: 'подберём время' }, { t: 'Заранее, к сезону', d: 'забронируем слот' }]
function Chip({ on, onClick, children, className = '' }) {
  return <button type="button" aria-pressed={!!on} onClick={onClick} className={`min-h-[56px] rounded-sm border-2 px-4 py-3 text-left text-[16px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${on ? 'border-[#ffd21f] bg-[#ffd21f] text-[#121212]' : 'border-white/15 hover:border-white/60'} ${className}`}>{children}</button>
}
const inputCls = 'mt-2 h-16 w-full rounded-sm border-2 bg-white/[.04] px-5 text-[18px] text-white outline-none placeholder:text-white/35 focus:border-[#ffd21f]'
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0), [car, setCar] = useState(''), [note, setNote] = useState(''), [when, setWhen] = useState(''), [err, setErr] = useState('')
  const head = useRef(null)
  useEffect(() => { if (step) head.current?.focus() }, [step])
  useEffect(() => {
    const h = e => { if (e.detail.svc) bk.upd('svc', e.detail.svc); setNote(e.detail.note || ''); setStep(0); setErr('') }
    window.addEventListener('sh-pick', h); return () => window.removeEventListener('sh-pick', h)
  }, [])
  const next = e => {
    e.preventDefault()
    if (step === 0 && !bk.s.svc) return setErr('Выберите услугу')
    if (step === 1 && !when) return setErr('Выберите, когда удобно')
    setErr('')
    if (step < 2) setStep(step + 1); else bk.submit()
  }
  const titles = ['Что нужно?', 'Машина и время', 'Куда перезвонить?']
  return (
    <section id="book" className="px-5 py-24 text-white md:px-10 md:py-32" style={{ background: INK }}>
      <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Tag dark>07 / Запись</Tag>
          <h2 className={`${DISP} mt-3 text-[clamp(34px,4.4vw,64px)] font-black uppercase leading-[.95] tracking-[-0.03em]`}>Записаться <span style={{ color: Y }}>без очереди</span></h2>
          <p className="mt-6 max-w-[420px] text-[17px] leading-relaxed text-white/70">Три шага — перезвоним и подтвердим время. Или сразу:</p>
          <a href={'tel:' + tel(b.phone)} className="mt-8 flex items-center gap-5 rounded-sm border-2 border-white/15 p-5 hover:border-[#ffd21f]">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-sm text-[#121212]" style={{ background: Y }}><Phone size={22} /></span>
            <span><span className="block text-[14px] font-semibold text-white/60">Позвонить</span><span className="block text-[23px] font-extrabold">{b.phone}</span></span>
          </a>
          <a href={b.tg} target="_blank" rel="noopener" className="mt-3 inline-flex h-12 items-center gap-2 rounded-sm border-2 border-white/15 px-5 text-[15px] font-bold hover:border-white/60"><TG />Написать в Telegram</a>
        </div>
        <div className="rounded-sm border-2 border-white/15 p-6 md:p-10">
          {bk.s.sent ? (
            <div className="py-10 text-center" role="status">
              <CheckDraw className="mx-auto text-[#ffd21f]" size={84} />
              <p className={`${DISP} mt-6 text-[30px] font-black uppercase`}>Заявка принята</p>
              <p className="mx-auto mt-3 max-w-[440px] text-[17px] leading-relaxed text-white/75">Перезвоним и подтвердим время. В готовом сайте заявка сразу придёт вам в Telegram.</p>
              <button type="button" onClick={() => { bk.reset(); setStep(0); setCar(''); setWhen(''); setNote('') }} className="mt-8 h-12 text-[16px] font-bold underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex gap-2" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} className="h-1.5 flex-1" style={{ background: i <= step ? Y : 'rgba(255,255,255,.12)' }} />)}</div>
              <p className={`${MONO} mt-4 text-[13px] font-bold text-white/60`}>ШАГ {step + 1} / 3</p>
              <h3 ref={head} tabIndex={-1} className={`${DISP} mb-6 mt-1 text-[26px] font-black uppercase outline-none`}>{titles[step]}</h3>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.2 }}>
                  {step === 0 && (<>
                    <div className="grid gap-2 sm:grid-cols-2">{BSVC.map(w => <Chip key={w} on={bk.s.svc === w} onClick={() => { bk.upd('svc', w); setErr('') }}>{w}</Chip>)}</div>
                    {note && <p className="mt-4 rounded-sm bg-white/[.06] p-4 text-[15px] text-white/80">Из конструктора: {note}</p>}
                  </>)}
                  {step === 1 && (<>
                    <label htmlFor="sh-car" className="text-[16px] font-bold">Марка, модель, размер шин <span className="font-normal text-white/50">(необязательно)</span></label>
                    <input id="sh-car" value={car} onChange={e => setCar(e.target.value)} placeholder="Например, Skoda Octavia, 205/55 R16" className={inputCls + ' border-white/15'} />
                    <p className="mt-6 text-[16px] font-bold">Когда удобно</p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">{WHEN.map(w => <Chip key={w.t} on={when === w.t} onClick={() => { setWhen(w.t); setErr('') }}><span className="block">{w.t}</span><span className="block text-[14px] font-normal opacity-75">{w.d}</span></Chip>)}</div>
                  </>)}
                  {step === 2 && (<div className="space-y-5">
                    <div><label htmlFor="sh-name" className="text-[16px] font-bold">Имя</label><input id="sh-name" value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className={inputCls + ' border-white/15'} /></div>
                    <div><label htmlFor="sh-phone" className="text-[16px] font-bold">Телефон</label>
                      <input id="sh-phone" value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby={bk.s.err ? 'sh-perr' : undefined} className={inputCls + (bk.s.err ? ' border-[#ff6b6b]' : ' border-white/15')} /></div>
                    {bk.s.err && <p id="sh-perr" className="text-[15px] font-semibold text-[#ff8a8a]">Проверьте номер: 12 цифр, начиная с +375.</p>}
                    <p className="rounded-sm bg-white/[.06] p-4 text-[15px] text-white/85">{bk.s.svc}{car ? ' · ' + car : ''} · {when}</p>
                  </div>)}
                </motion.div>
              </AnimatePresence>
              {err && <p className="mt-4 text-[15px] font-semibold text-[#ff8a8a]" role="alert">{err}</p>}
              <div className="mt-8 flex items-center justify-between gap-4">
                {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="h-14 px-2 text-[16px] font-bold text-white/65 hover:text-white">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-16 items-center gap-2 rounded-sm px-8 text-[17px] font-extrabold uppercase text-[#121212] hover:brightness-110 disabled:opacity-60" style={{ background: Y }}>{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Записаться'} <ArrowRight size={19} /></button>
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
  ['Сколько длится переобувка?', 'Зависит от диаметра и того, привезёте ли вы колёса в сборе или резину отдельно. По записи принимают вовремя — без ожидания в очереди.'],
  ['Сколько стоит?', 'Переобувка 4 колёс по карточке на Яндексе — 60–120 BYN в зависимости от авто и диаметра. Точную цену назовут по телефону.'],
  ['Не поцарапаете литые диски?', 'В отзывах отдельно отмечают аккуратную работу с литыми дисками и затяжку динамометрическим ключом.'],
  ['Можно оставить шины на хранение?', 'Да, есть хранение шин. Объём и условия уточните при записи.'],
  ['Работаете с микроавтобусами и грузовыми?', 'Да, есть грузовой шиномонтаж. Назовите модель и размер шин при записи.'],
  ['Заправляете кондиционеры?', 'Да. Если кондиционер стал хуже холодить, подскажут, как проверить утечку.'],
]
function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="border-t px-5 py-24 md:px-10 md:py-28" style={{ background: PANEL, borderColor: LINE }}>
      <div className="mx-auto grid max-w-[1320px] gap-10 md:grid-cols-[.8fr_1.2fr]">
        <div><Tag>08 / Вопросы</Tag><h2 className={`${DISP} mt-3 text-[clamp(34px,4.4vw,60px)] font-black uppercase leading-[.95] tracking-[-0.03em]`}>Частые вопросы</h2></div>
        <div className="border-t-2 border-[#121212]">
          {FAQ.map(([q, a], i) => (
            <div key={q} className="border-b" style={{ borderColor: LINE }}>
              <h3><button type="button" aria-expanded={open === i} aria-controls={'shf-' + i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-[72px] w-full items-center justify-between gap-4 py-4 text-left text-[18px] font-extrabold">
                {q}<span className="grid h-10 w-10 shrink-0 place-items-center rounded-sm" style={{ background: open === i ? Y : 'rgba(18,18,18,.07)' }}>{open === i ? <Minus size={18} /> : <Plus size={18} />}</span>
              </button></h3>
              <AnimatePresence initial={false}>{open === i && <motion.div id={'shf-' + i} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><p className="pb-6 text-[17px] leading-relaxed text-[#121212]/75">{a}</p></motion.div>}</AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- contacts ---------------- */
function Contact() {
  return (
    <section id="contact" className="px-5 py-24 md:px-10 md:py-28" style={{ background: BG }}>
      <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Tag>09 / Контакты</Tag>
          <h2 className={`${DISP} mt-3 text-[clamp(32px,4vw,56px)] font-black uppercase leading-[.95] tracking-[-0.03em]`}>Сухарево, Янковского, 35/1</h2>
          <ul className="mt-8 space-y-5 text-[17px]">
            <li className="flex items-start gap-3"><MapPin className="mt-1 shrink-0" size={21} /><span>{b.addr}<br /><span className="text-[#121212]/60">{b.district}, {b.stop}</span></span></li>
            <li className="flex items-start gap-3"><Clock className="mt-1 shrink-0" size={21} />До 20:00 — полный график уточняйте по телефону</li>
            <li><a href={'tel:' + tel(b.phone)} className="flex items-center gap-3 text-[25px] font-extrabold"><Phone size={21} />{b.phone}</a></li>
            <li className="flex flex-wrap gap-x-5 gap-y-2 font-bold">
              <a href={b.tg} target="_blank" rel="noopener" className="flex items-center gap-2 hover:underline"><TG />Telegram</a>
              <a href={b.ig} target="_blank" rel="noopener" className="flex items-center gap-2 hover:underline"><IG />Instagram</a>
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-sm px-7 text-[17px] font-extrabold text-[#121212] shadow-[4px_4px_0_#121212]" style={{ background: Y }}><Phone size={18} />Позвонить</a>
            <a href={`https://yandex.by/maps/org/${b.oid}/`} target="_blank" rel="noopener" className="inline-flex h-14 items-center gap-2 rounded-sm border-2 border-[#121212] px-6 text-[17px] font-extrabold hover:bg-[#121212] hover:text-white">Маршрут <ArrowUpRight size={18} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-sm border-2 border-[#121212] md:h-[480px]"><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

/* ---------------- header ---------------- */
const NAV = [['#services', 'Услуги'], ['#builder', 'Заявка'], ['#how', 'Как это работает'], ['#reviews', 'Отзывы'], ['#contact', 'Контакты']]
function useActive() {
  const [a, setA] = useState('')
  useEffect(() => {
    const els = ['#services', '#builder', '#bot', '#how', '#reviews', '#book', '#faq', '#contact'].map(h => document.querySelector(h)).filter(Boolean)
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setA('#' + e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [])
  return { '#bot': '#builder', '#book': '#reviews', '#faq': '#contact' }[a] || a
}
function Header() {
  const active = useActive()
  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#121212] bg-[#ebebe6]/90 backdrop-blur">
      <div className="mx-auto flex h-[64px] max-w-[1360px] items-center justify-between gap-4 px-4 md:h-[72px] md:px-10">
        <a href="#top" className="flex min-w-0 items-center gap-3 leading-none" aria-label="Shine. One — наверх">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-[5px] border-[#121212]"><span className="h-2.5 w-2.5 rounded-full" style={{ background: Y, boxShadow: '0 0 0 2px #121212' }} /></span>
          <span><span className={`${DISP} block text-[18px] font-black uppercase tracking-[-0.02em]`}>Shine.One</span><span className={`${MONO} mt-1 block text-[11px] font-bold uppercase tracking-[.1em] text-[#121212]/60`}>шиномонтаж · Сухарево</span></span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([h, t]) => <a key={h} href={h} aria-current={active === h ? 'true' : undefined} className={`relative px-3.5 py-2 text-[15px] font-bold ${active === h ? '' : 'text-[#121212]/65 hover:text-[#121212]'}`}>{active === h && <motion.span layoutId="sh-nav" className="absolute inset-0 rounded-sm" style={{ background: Y }} />}<span className="relative">{t}</span></a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <a href={'tel:' + tel(b.phone)} className="hidden text-[16px] font-extrabold xl:inline">{b.phone}</a>
          <a href={'tel:' + tel(b.phone)} className="grid h-11 w-11 place-items-center rounded-sm border-2 border-[#121212] sm:hidden" aria-label="Позвонить"><Phone size={18} /></a>
          <a href="#book" className="hidden h-11 items-center rounded-sm px-5 text-[15px] font-extrabold uppercase sm:inline-flex" style={{ background: Y, boxShadow: '3px 3px 0 #121212' }}>Записаться</a>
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
      <div className={`${BODY} text-[17px]`} style={{ background: BG, color: INK, '--sel': Y, '--selc': INK }}>
        <Ribbon name={b.name} bg={INK} fg="#fff" />
        <Header />
        <main>
          <Hero lite={lite} />
          <Services />
          <Builder />
          <Bot />
          <How />
          <Reviews />
          <Book />
          <Faq />
          <Contact />
        </main>
        <footer className={`${MONO} border-t-2 border-[#121212] px-5 py-10 text-[14px] md:px-10`} style={{ color: 'rgba(18,18,18,.65)' }}>
          <div className="mx-auto flex max-w-[1320px] flex-wrap justify-between gap-4"><span>© 2026 {b.name} · Концепт сайта — Артём</span><span>{b.addr}, {b.city}</span></div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#ebebe6]/95 backdrop-blur border-t-2 border-[#121212]" callCls="rounded-sm border-2 border-[#121212] text-[17px]" bookCls="rounded-sm bg-[#ffd21f] text-[#121212] text-[17px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
