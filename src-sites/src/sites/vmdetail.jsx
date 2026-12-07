import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useInView, AnimatePresence, MotionConfig, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, Check, Plus, Star, MapPin, Clock, Send, Bell, Coffee, Baby, X, RotateCcw } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, useIsMobile, IG, TG, PORTFOLIO } from '../lib/kit'

const CarScene = lazy(() => import('./vmdetail3d'))

const b = {
  slug: 'vmdetail', name: 'VM Detail', addr: 'ул. Ванеева, 42/10', city: 'Минск', stop: 'ост. «Троллейбусный парк», ~175 м', phone: '+375 29 184-44-46',
  rating: '5,0', marks: 297, rev: 122, oid: '232809679941',
  ig: 'https://instagram.com/vm_detail_minsk', tg: 'https://t.me/+375291844446', wa: 'https://wa.me/375291844446',
}
const PAPER = '#ecebe6', INK = '#111111', ORANGE = '#ff5a1f', BLUE = '#2f5bff'
const MONO = "font-['JetBrains_Mono',monospace]"
const SANS = "font-['Golos_Text',sans-serif]"
const SPR = { type: 'spring', stiffness: 420, damping: 30 }
const BOT = PORTFOLIO + 'bot/?b=' + b.slug
const WA = p => (<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...p}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z" /></svg>)
const SOC = [{ k: 'Telegram', href: b.tg, Icon: TG }, { k: 'WhatsApp', href: b.wa, Icon: WA }, { k: 'Instagram', href: b.ig, Icon: IG }]

/* zones of the diagram -> services with prices from the Yandex card */
const BODY_WASH = 'Мойка кузова: ручная, сушка, воск'
const ZONES = [
  { id: 'body', n: '01', t: 'Кузов', svc: BODY_WASH, p: 26 },
  { id: 'arches', n: '02', t: 'Арки и пороги', svc: BODY_WASH, p: 26, note: 'входят в мойку кузова' },
  { id: 'wheels', n: '03', t: 'Диски', svc: BODY_WASH, p: 26, note: 'входят в мойку кузова' },
  { id: 'lights', n: '04', t: 'Фары', svc: 'Полировка фар', p: 60 },
  { id: 'salon', n: '05', t: 'Салон', svc: 'Комплексная уборка', p: 45 },
  { id: 'paint', n: '06', t: 'ЛКП', svc: 'Химчистка кузова: битум, металл', p: 120 },
]
const planOf = sel => {
  const m = new Map()
  ZONES.filter(z => sel.includes(z.id)).forEach(z => { if (!m.has(z.svc)) m.set(z.svc, { svc: z.svc, p: z.p, zones: [] }); m.get(z.svc).zones.push(z.t) })
  return [...m.values()]
}

function useSpy(ids) {
  const [a, setA] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setA(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return a
}
const pickSvc = v => window.dispatchEvent(new CustomEvent('vm-pick', { detail: v }))

/* ---------------- header ---------------- */
const NAV = [['plan', 'Схема'], ['services', 'Прайс'], ['bonus', 'Бонус'], ['how', 'Как это работает'], ['contact', 'Контакты']]
function Logo() {
  return (
    <span className={`${MONO} inline-flex items-center text-[15px] font-bold`}>
      <span className="bg-[#111] px-1.5 py-0.5 text-[#ecebe6]">VM</span><span className="border-2 border-[#111] px-1.5 py-0 leading-[1.35]">DETAIL</span>
    </span>
  )
}
function Header({ active }) {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#111] bg-[#ecebe6]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 md:px-8">
        <a href="#top" aria-label="VM Detail — наверх"><Logo /></a>
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Разделы">
          {NAV.map(([id, t], i) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined} className={`${MONO} px-3 py-2 text-[14px] font-semibold uppercase transition-colors ${active === id ? 'bg-[#111] text-[#ecebe6]' : 'hover:bg-[#111]/5'}`}><span className="opacity-50">0{i + 1}</span> {t}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={'tel:' + tel(b.phone)} className={`${MONO} hidden items-center gap-2 px-2 text-[14px] font-bold md:flex`}><Phone size={15} />{b.phone}</a>
          <a href="#book" className="inline-flex h-10 items-center gap-1.5 bg-[#ff5a1f] px-4 text-[15px] font-bold text-white">Записаться</a>
        </div>
      </div>
    </header>
  )
}

/* ---------------- hero + diagram (value interaction) ---------------- */
function Gloss({ children, delay = 0 }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span className="inline-block bg-clip-text text-transparent"
        style={{ backgroundImage: 'linear-gradient(100deg, #111 0%, #111 42%, #ffffff 50%, #111 58%, #111 100%)', backgroundSize: '300% 100%' }}
        initial={{ y: '105%', backgroundPosition: '100% 0' }} animate={{ y: '0%', backgroundPosition: ['100% 0', '0% 0'] }}
        transition={{ y: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }, backgroundPosition: { duration: 1.8, delay: delay + 0.5, ease: 'easeInOut', repeat: Infinity, repeatDelay: 4 } }}>{children}</motion.span>
    </span>
  )
}
function LiteCar() {
  return (
    <svg viewBox="0 0 320 160" className="absolute inset-0 m-auto w-[80%]" aria-hidden="true">
      <rect x="20" y="70" width="280" height="50" rx="18" fill="#f3f2ee" stroke="#111" strokeWidth="3" />
      <rect x="80" y="36" width="150" height="44" rx="16" fill={BLUE} stroke="#111" strokeWidth="3" />
      <circle cx="85" cy="122" r="22" fill="#2a2a2a" /><circle cx="240" cy="122" r="22" fill="#2a2a2a" />
      <rect x="288" y="82" width="10" height="12" fill="#fff7d6" stroke="#111" strokeWidth="2" />
    </svg>
  )
}
function Receipt({ sel, setSel }) {
  const plan = planOf(sel)
  const sum = plan.reduce((a, x) => a + x.p, 0)
  return (
    <div className={`${MONO} border-t-2 border-[#111] bg-[#f6f5f1] p-4 md:p-5`}>
      <div className="flex items-center justify-between text-[13px] font-bold uppercase"><span>План мойки</span>{sel.length > 0 && <button type="button" onClick={() => setSel([])} className="inline-flex items-center gap-1 underline underline-offset-2"><RotateCcw size={12} />сброс</button>}</div>
      <div className="mt-2 min-h-[64px]">
        {plan.length === 0 ? <p className="text-[14px] text-[#111]/55">Нажмите номера 01–06 на схеме — соберём план и посчитаем по прайсу.</p> : (
          <ul className="space-y-1 text-[14px]">
            {plan.map(x => <li key={x.svc} className="flex items-baseline gap-2"><span className="min-w-0 flex-1 truncate">{x.svc}<span className="text-[#111]/45"> · {x.zones.join(', ')}</span></span><span className="shrink-0 font-bold">{x.p} BYN</span></li>)}
          </ul>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#111]/30 pt-3">
        <span className="text-[14px]"><span className="text-[#111]/55">Ориентир: </span><b className="text-[20px]">{sum ? `от ${sum} BYN` : '—'}</b></span>
        <a href="#book" onClick={() => plan.length && pickSvc(plan.map(x => x.svc).join(' + '))} className={`${SANS} inline-flex h-12 items-center gap-1.5 bg-[#111] px-5 text-[15px] font-bold text-white hover:bg-[#ff5a1f]`}>Записаться с этим планом <ArrowRight size={16} /></a>
      </div>
    </div>
  )
}
function Hero() {
  const lite = useLite()
  const box = useRef(null)
  const inView = useInView(box, { margin: '100px' })
  const [ready, setReady] = useState(false)
  const [sel, setSel] = useState(['wheels'])
  const toggle = id => setSel(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])
  useEffect(() => { const t = setTimeout(() => setReady(true), 150); return () => clearTimeout(t) }, [])
  return (
    <section id="top" className="px-4 pb-14 pt-8 md:px-8 md:pb-20 md:pt-10">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_1.05fr]">
        <div className="lg:pt-6">
          <p className={`${MONO} text-[13px] font-bold uppercase tracking-[0.06em] text-[#111]/60`}>[ Автомойка · детейлинг · {b.addr} ]</p>
          <h1 className={`${SANS} mt-5 text-[clamp(44px,6.4vw,96px)] font-extrabold leading-[0.92] tracking-[-0.045em]`}>
            <Gloss>Ручная мойка</Gloss>
            <Gloss delay={0.1}>и детейлинг</Gloss>
            <span className="block overflow-hidden"><motion.span className="inline-block text-[#ff5a1f]" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}>на Ванеева</motion.span></span>
          </h1>
          <p className="mt-6 hidden max-w-[520px] text-[18px] leading-[1.55] text-[#111]/75 sm:block">Мойка кузова с сушкой и воском, уборка салона, полировка фар, химчистка кузова и твёрдый воск. {b.addr} — {b.stop}.</p>
          <a href="#reviews" className={`${MONO} mt-6 inline-flex items-center gap-2 whitespace-nowrap border-2 border-[#111] bg-white px-3 py-2 text-[12.5px] font-bold sm:text-[14px]`}><Star size={15} fill={ORANGE} strokeWidth={0} />{b.rating} · {b.marks} оценок · {b.rev} отзыва · Яндекс</a>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#book" className="inline-flex h-14 items-center gap-2 bg-[#ff5a1f] px-7 text-[17px] font-bold text-white shadow-[5px_5px_0_#111] transition-transform active:translate-x-[3px] active:translate-y-[3px] active:shadow-none">Записаться <ArrowRight size={18} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 border-2 border-[#111] bg-white px-6 text-[17px] font-bold hover:bg-[#111] hover:text-white"><Phone size={18} />{b.phone}</a>
          </div>
          <p className={`${MONO} mt-4 text-[13px] text-[#111]/60`}>до 21:00 · запись по телефону, Telegram, WhatsApp</p>
        </div>
        <div id="plan" className="min-w-0 scroll-mt-20 border-2 border-[#111] bg-[#f3f2ee] shadow-[8px_8px_0_#111]">
          <div className={`${MONO} flex items-center justify-between border-b-2 border-[#111] px-4 py-2.5 text-[13px] font-bold uppercase`}>
            <span>Схема · что моем?</span><span className="text-[#ff5a1f]">{sel.length}/6</span>
          </div>
          <div ref={box} className="relative h-[300px] bg-[radial-gradient(#111_1px,transparent_1px)] [background-size:18px_18px] sm:h-[360px] lg:h-[400px]" style={{ backgroundColor: '#f3f2ee' }}>
            <div className="absolute inset-0 bg-[#f3f2ee]/80" />
            {ready && !lite ? <Suspense fallback={<LiteCar />}><div className="absolute inset-0"><CarScene active={inView} sel={sel} toggle={toggle} zones={ZONES} /></div></Suspense> : <LiteCar />}
          </div>
          <div className="grid grid-cols-3 border-t-2 border-[#111] sm:grid-cols-6">
            {ZONES.map(z => {
              const on = sel.includes(z.id)
              return <button key={z.id} type="button" aria-pressed={on} onClick={() => toggle(z.id)} className={`${MONO} flex min-h-[56px] flex-col items-start justify-center border-[#111] px-2.5 py-1.5 text-left text-[12px] font-bold uppercase leading-tight transition-colors [&:not(:last-child)]:border-r-2 max-sm:[&:nth-child(3)]:border-r-0 max-sm:[&:nth-child(-n+3)]:border-b-2 ${on ? 'bg-[#ff5a1f] text-white' : 'hover:bg-[#111]/5'}`}><span className="opacity-60">{z.n}</span>{z.t}</button>
            })}
          </div>
          <Receipt sel={sel} setSel={setSel} />
        </div>
      </div>
    </section>
  )
}

/* ---------------- price list ---------------- */
const SV = [
  ['Мойка кузова', 'Ручная мойка, сушка и воск. Арки, пороги и диски — тщательно.', '26 BYN'],
  ['Мойка без сушки', 'Быстрый вариант, если торопитесь.', '15 BYN'],
  ['Комплексная уборка', 'Кузов и салон за один визит — состав уточните у мастера.', '45 BYN'],
  ['Полировка фар', 'Вернём прозрачность помутневшим фарам.', '60 BYN'],
  ['Химчистка кузова', 'Удаление битума и металлических вкраплений.', '120 BYN'],
  ['Твёрдый воск', 'Долговременная защита лакокрасочного покрытия.', 'от 200 BYN'],
]
function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-y-2 border-[#111] bg-[#111] px-4 py-20 text-[#ecebe6] md:px-8 md:py-24">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className={`${SANS} text-[clamp(48px,7vw,104px)] font-extrabold leading-[0.9] tracking-[-0.05em]`}>Прайс</h2>
          <p className={`${MONO} max-w-[440px] text-[13px] leading-[1.6] text-[#ecebe6]/60`}>Цены — с карточки на Яндекс Картах. Итог зависит от размера авто и загрязнения — точную сумму назовёт мастер.</p>
        </div>
        <ul className="mt-10 border-t border-[#ecebe6]/20">
          {SV.map(([t, d, p], i) => (
            <Reveal as="li" key={t} delay={i * 0.04} className="group grid items-center gap-3 border-b border-[#ecebe6]/20 py-5 md:grid-cols-[70px_1fr_160px_auto] md:gap-6">
              <span className={`${MONO} text-[14px] text-[#ecebe6]/45`}>{String(i + 1).padStart(2, '0')}</span>
              <div><h3 className={`${SANS} text-[24px] font-bold tracking-[-0.02em] md:text-[28px]`}>{t}</h3><p className="mt-1 text-[16px] text-[#ecebe6]/60">{d}</p></div>
              <span className={`${MONO} text-[22px] font-bold text-[#ff5a1f]`}>{p}</span>
              <a href="#book" onClick={() => pickSvc(t)} className="inline-flex h-12 w-fit items-center gap-1.5 border-2 border-[#ecebe6] px-5 text-[15px] font-bold transition-colors group-hover:border-[#ff5a1f] group-hover:bg-[#ff5a1f]">Записаться <ArrowRight size={16} /></a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- bonus stamp card (useful) ---------------- */
function Bonus() {
  const [n, setN] = useState(0)
  useEffect(() => { const v = +localStorage.getItem('vm-stamps'); if (v >= 0 && v <= 10) setN(v) }, [])
  const save = v => { setN(v); try { localStorage.setItem('vm-stamps', v) } catch (e) {} }
  const left = Math.max(0, 9 - n)
  return (
    <section id="bonus" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className={`${MONO} text-[13px] font-bold uppercase text-[#ff5a1f]`}>[ Полезное · бонус ]</p>
          <h2 className={`${SANS} mt-3 text-[clamp(38px,5vw,72px)] font-extrabold leading-[0.95] tracking-[-0.045em]`}>Каждая 10-я мойка — <span className="text-[#ff5a1f]">−50%</span></h2>
          <p className="mt-4 max-w-[520px] text-[17px] leading-[1.55] text-[#111]/70">Про бонус пишут гости в отзывах. Отмечайте мойки на карточке — она сохранится в этом браузере, и вы увидите, сколько осталось до скидки. Условия бонуса уточняйте у администратора.</p>
          <p className={`${MONO} mt-6 text-[15px] font-bold`} aria-live="polite">{n >= 9 ? 'Следующая мойка — со скидкой 50%. Запишитесь!' : `До скидки: ${left} ${left === 1 ? 'мойка' : left < 5 ? 'мойки' : 'моек'}`}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" onClick={() => save(n >= 9 ? 0 : n + 1)} className="inline-flex h-14 items-center gap-2 bg-[#111] px-6 text-[16px] font-bold text-white hover:bg-[#ff5a1f]">{n >= 9 ? 'Начать новую карту' : 'Отметить мойку'} <Check size={18} /></button>
            <a href="#book" onClick={() => pickSvc(n >= 9 ? 'Мойка кузова (10-я, бонус −50%)' : 'Мойка кузова')} className="inline-flex h-14 items-center gap-2 border-2 border-[#111] px-6 text-[16px] font-bold hover:bg-white">Записаться <ArrowRight size={18} /></a>
          </div>
        </div>
        <div className="relative border-2 border-[#111] bg-white p-5 shadow-[8px_8px_0_#111] md:p-7">
          <div className={`${MONO} flex items-center justify-between text-[13px] font-bold uppercase`}><Logo /><span className="text-[#111]/50">бонусная карта</span></div>
          <div className="mt-6 grid grid-cols-5 gap-2.5 md:gap-3">
            {Array.from({ length: 10 }, (_, i) => {
              const on = i < n, last = i === 9
              return (
                <button key={i} type="button" onClick={() => !last && save(i + 1 === n ? i : i + 1)} aria-label={last ? 'Десятая мойка — скидка 50%' : `Мойка ${i + 1}${on ? ', отмечена' : ''}`}
                  className={`relative grid aspect-square place-items-center rounded-full border-2 ${last ? 'border-[#ff5a1f] bg-[#ff5a1f]/10' : 'border-dashed border-[#111]/35 hover:border-[#111]'}`}>
                  {last ? <span className={`${MONO} text-[clamp(13px,1.6vw,18px)] font-bold text-[#ff5a1f]`}>−50%</span> : <span className={`${MONO} text-[13px] text-[#111]/35`}>{i + 1}</span>}
                  <AnimatePresence>
                    {on && <motion.span initial={{ scale: 1.8, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 1, rotate: -12 }} exit={{ scale: 0.6, opacity: 0 }} transition={SPR}
                      className={`${MONO} absolute inset-[6%] grid place-items-center rounded-full border-[3px] border-[#2f5bff] text-[clamp(10px,1.2vw,13px)] font-extrabold uppercase text-[#2f5bff]`}>VM</motion.span>}
                  </AnimatePresence>
                </button>
              )
            })}
          </div>
          <p className={`${MONO} mt-5 text-[12px] text-[#111]/50`}>В готовом сайте штампы считает Telegram-бот автоматически.</p>
        </div>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const STEPS = [
  ['Запись', 'Звонок, Telegram или WhatsApp — подберём удобное время, запись гибкая.'],
  ['Приезжаете', `${b.addr}. Пока моем — кофе, для детей есть уголок.`],
  ['Мойка', 'Двухфазная мойка, арки, пороги и диски — без спешки.'],
  ['Готово', 'Принимаете авто, отмечаем мойку в бонусе.'],
]
function StepCard({ i, t, d, prog }) {
  const x = useTransform(prog, [0, 1], [40 * (i + 1), -20 * (i + 1)])
  return (
    <motion.li style={{ y: x }} className="border-2 border-[#111] bg-white p-6">
      <div className="flex items-center justify-between"><span className={`${MONO} text-[40px] font-bold leading-none text-[#ff5a1f]`}>{String(i + 1).padStart(2, '0')}</span><span className={`${MONO} text-[12px] uppercase text-[#111]/40`}>шаг</span></div>
      <h3 className={`${SANS} mt-8 text-[24px] font-extrabold tracking-[-0.02em]`}>{t}</h3>
      <p className="mt-2 text-[16px] leading-[1.5] text-[#111]/70">{d}</p>
    </motion.li>
  )
}
function How() {
  const ref = useRef(null)
  const mob = useIsMobile()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return (
    <section id="how" ref={ref} className="scroll-mt-20 border-t-2 border-[#111] px-4 py-20 md:px-8 md:py-28" style={{ background: BLUE }}>
      <div className="mx-auto max-w-[1320px]">
        <h2 className={`${SANS} text-[clamp(40px,6vw,92px)] font-extrabold leading-[0.92] tracking-[-0.05em] text-white`}>Как это работает</h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-4">{STEPS.map(([t, d], i) => mob ? <li key={t} className="border-2 border-[#111] bg-white p-6"><span className={`${MONO} text-[36px] font-bold text-[#ff5a1f]`}>0{i + 1}</span><h3 className={`${SANS} mt-4 text-[22px] font-extrabold`}>{t}</h3><p className="mt-2 text-[16px] text-[#111]/70">{d}</p></li> : <StepCard key={t} i={i} t={t} d={d} prog={scrollYProgress} />)}</ol>
      </div>
    </section>
  )
}

/* ---------------- reviews ---------------- */
function Reviews() {
  const facts = [
    [Check, 'Арки, пороги, диски', 'Отмечают, что тщательно моют то, что обычно пропускают.'],
    [Clock, 'Гибкая запись', 'Подстраиваются по времени.'],
    [Coffee, 'Кофе в ожидании', 'Можно подождать с комфортом.'],
    [Baby, 'Детский уголок', 'Удобно, если приехали с ребёнком.'],
  ]
  return (
    <section id="reviews" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-4 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="flex flex-col border-2 border-[#111] bg-[#ff5a1f] p-7 text-white shadow-[8px_8px_0_#111] md:p-9">
          <p className={`${MONO} text-[13px] font-bold uppercase`}>Яндекс Карты</p>
          <p className={`${SANS} mt-4 text-[clamp(110px,13vw,190px)] font-extrabold leading-[0.8] tracking-[-0.06em]`}>{b.rating}</p>
          <div className="mt-5 flex gap-1">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={24} fill="#fff" strokeWidth={0} />)}</div>
          <p className={`${MONO} mt-5 text-[16px] font-bold`}>{b.marks} оценок · {b.rev} отзыва</p>
          <a href={`https://yandex.by/maps/org/avtomoyka/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-8 inline-flex h-12 w-fit items-center gap-2 bg-[#111] px-5 text-[15px] font-bold lg:mt-auto">Читать отзывы <ArrowUpRight size={16} /></a>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {facts.map(([I, t, d], i) => (
            <Reveal key={t} delay={i * 0.05} className="border-2 border-[#111] bg-white p-6">
              <span className="grid h-11 w-11 place-items-center bg-[#111] text-white"><I size={20} /></span>
              <h3 className={`${SANS} mt-5 text-[22px] font-extrabold`}>{t}</h3>
              <p className="mt-1 text-[16px] text-[#111]/70">{d}</p>
            </Reveal>
          ))}
          <p className={`${MONO} text-[12px] text-[#111]/50 sm:col-span-2`}>По отзывам гостей на Яндекс Картах.</p>
        </div>
      </div>
    </section>
  )
}

/* ---------------- bot ---------------- */
const MSGS = [
  { me: false, t: 'VM Detail. Что делаем?', btn: ['Мойка кузова', 'Комплекс', 'Фары'] },
  { me: true, t: 'Мойка кузова' },
  { me: false, t: 'Свободно сегодня:', btn: ['16:00', '19:30'] },
  { me: true, t: '19:30' },
  { me: false, t: 'Записал! Это ваша 4-я мойка из 10. Напомню за 2 часа.' },
]
function Bot() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  return (
    <section ref={ref} id="bot" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 border-2 border-[#111] bg-white p-6 md:grid-cols-[1.1fr_1fr] md:p-12">
        <div>
          <span className={`${MONO} inline-flex items-center gap-2 bg-[#111] px-3 py-1.5 text-[13px] font-bold uppercase text-white`}><TG width={15} height={15} />Telegram</span>
          <h2 className={`${SANS} mt-5 text-[clamp(34px,4.6vw,64px)] font-extrabold leading-[0.95] tracking-[-0.045em]`}>Запись через Telegram-бот</h2>
          <p className="mt-4 max-w-[520px] text-[18px] leading-[1.5] text-[#111]/75">Запись в 3 касания: услуга, день, время. Бот напомнит за 2 часа, а мойка сразу получит запись в Telegram.</p>
          <ul className="mt-6 grid gap-2 text-[16px] font-medium">
            {[[Check, 'Без звонков за рулём'], [Bell, 'Напоминание за 2 часа'], [Send, 'Запись сразу у мастера в Telegram']].map(([I, t]) => <li key={t} className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center bg-[#ff5a1f] text-white"><I size={16} /></span>{t}</li>)}
          </ul>
          <a href={BOT} className="mt-8 inline-flex h-14 items-center gap-2 bg-[#111] px-7 text-[17px] font-bold text-white hover:bg-[#ff5a1f]">Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="mx-auto w-full max-w-[360px] border-2 border-[#111] bg-[#111] p-2.5">
          <div className="bg-[#ecebe6] p-4">
            <div className="flex items-center gap-3 border-b border-[#111]/15 pb-3">
              <span className={`${MONO} grid h-10 w-10 place-items-center bg-[#111] text-[13px] font-bold text-white`}>VM</span>
              <span><span className="block text-[15px] font-bold">VM Detail · запись</span><span className="block text-[13px] text-[#111]/50">бот</span></span>
            </div>
            <div className="mt-4 min-h-[290px] space-y-2.5">
              {MSGS.map((m, k) => (
                <motion.div key={k} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + k * 0.55, ...SPR }} className={m.me ? 'flex justify-end' : ''}>
                  <div className={`max-w-[85%] px-3.5 py-2 text-[15px] ${m.me ? 'bg-[#2f5bff] text-white' : 'bg-white'}`}>{m.t}</div>
                  {m.btn && <div className="mt-1.5 flex flex-wrap gap-1.5">{m.btn.map(x => <span key={x} className="border border-[#111]/20 bg-white px-3 py-1.5 text-[14px] font-medium">{x}</span>)}</div>}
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
  ['Сколько длится мойка?', 'Зависит от услуги, размера и загрязнения авто. Ориентировочное время скажем при записи.'],
  ['Нужно записываться заранее?', 'Лучше да — так не придётся ждать. Запись гибкая: позвоните или напишите в Telegram/WhatsApp.'],
  ['Можно приехать с ребёнком?', 'Да, по отзывам гостей, есть детский уголок, а взрослым предложат кофе.'],
  ['Как работает бонус «10-я мойка −50%»?', 'Гости пишут о скидке 50% на 10-ю мойку. Точные условия уточните у администратора.'],
  ['Сколько держится антидождь или воск?', 'Зависит от средства, погоды и режима эксплуатации. Мастер подскажет, какой вариант подойдёт под ваши задачи.'],
  ['Как оплатить?', 'Способы оплаты уточните у администратора при записи.'],
]
function FaqItem({ q, a, open, onClick, id }) {
  return (
    <div className={`border-2 border-[#111] ${open ? 'bg-white' : 'bg-transparent'}`}>
      <h3>
        <button type="button" onClick={onClick} aria-expanded={open} aria-controls={id} className="flex w-full items-center justify-between gap-4 p-5 text-left text-[18px] font-bold md:px-6">
          {q}<motion.span animate={{ rotate: open ? 45 : 0 }} transition={SPR} className={`grid h-10 w-10 shrink-0 place-items-center ${open ? 'bg-[#ff5a1f] text-white' : 'bg-[#111] text-white'}`}><Plus size={18} /></motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden"><p className="px-5 pb-5 text-[16px] leading-[1.55] text-[#111]/70 md:px-6">{a}</p></motion.div>}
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
          <h2 className={`${SANS} text-[clamp(44px,5.6vw,80px)] font-extrabold leading-[0.92] tracking-[-0.05em]`}>Вопросы</h2>
          <p className="mt-4 text-[17px] text-[#111]/70">Не нашли ответ? <a className="font-bold text-[#ff5a1f]" href={'tel:' + tel(b.phone)}>{b.phone}</a></p>
        </div>
        <div className="space-y-2">{FAQ.map(([q, a], k) => <FaqItem key={q} id={'vfaq' + k} q={q} a={a} open={o === k} onClick={() => setO(o === k ? -1 : k)} />)}</div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const QUICK = ['Мойка кузова', 'Мойка без сушки', 'Комплексная уборка', 'Полировка фар', 'Химчистка кузова', 'Твёрдый воск']
const DAYS = ['Сегодня', 'Завтра', 'На выходных', 'Другой день']
const PARTS = ['Утро', 'День', 'Вечер']
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0)
  const [day, setDay] = useState(DAYS[0])
  const [part, setPart] = useState(PARTS[2])
  const [car, setCar] = useState('')
  const [err, setErr] = useState('')
  const nameRef = useRef(null)
  useEffect(() => { if (step === 2) nameRef.current?.focus() }, [step])
  useEffect(() => { const h = e => { bk.upd('svc', e.detail); setStep(0); setErr('') }; window.addEventListener('vm-pick', h); return () => window.removeEventListener('vm-pick', h) }, [])
  const next = e => {
    e.preventDefault()
    if (step === 0) { if (!bk.s.svc) return setErr('Выберите услугу'); setErr(''); return setStep(1) }
    if (step === 1) return setStep(2)
    bk.submit()
  }
  const chip = on => `min-h-[48px] border-2 px-4 text-[16px] font-bold transition-colors ${on ? 'border-[#111] bg-[#111] text-white' : 'border-[#111]/20 bg-white hover:border-[#111]'}`
  return (
    <section id="book" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-5 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col border-2 border-[#111] bg-[#111] p-7 text-white md:p-10">
          <p className={`${MONO} text-[13px] font-bold uppercase text-[#ff5a1f]`}>[ Запись ]</p>
          <h2 className={`${SANS} mt-3 text-[clamp(44px,6vw,92px)] font-extrabold leading-[0.9] tracking-[-0.05em]`}>Займите слот</h2>
          <p className="mt-4 max-w-[420px] text-[17px] leading-[1.5] text-white/75">Три шага — мастер перезвонит и подтвердит время. Или напишите напрямую:</p>
          <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto">
            {SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-[52px] w-[52px] place-items-center border-2 border-white/40 hover:bg-white hover:text-[#111]"><s.Icon width={20} height={20} /></a>)}
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-[52px] items-center gap-2 bg-[#ff5a1f] px-5 text-[16px] font-bold"><Phone size={17} />{b.phone}</a>
          </div>
        </div>
        <div className="border-2 border-[#111] bg-white p-6 md:p-9">
          {bk.s.sent ? (
            <div role="status" className="flex min-h-[360px] flex-col items-start justify-center">
              <CheckDraw className="text-[#ff5a1f]" />
              <h3 className={`${SANS} mt-5 text-[34px] font-extrabold tracking-[-0.03em]`}>Заявка принята</h3>
              <p className="mt-3 max-w-[440px] text-[17px] text-[#111]/70">Мастер перезвонит и подтвердит время. В готовом сайте заявка сразу придёт в Telegram мойки.</p>
              <button type="button" onClick={() => { bk.reset(); setStep(0); setCar('') }} className="mt-6 text-[15px] font-bold text-[#ff5a1f] underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex items-center justify-between"><h3 className="text-[22px] font-extrabold">{['Что делаем?', 'Когда и какое авто?', 'Куда перезвонить?'][step]}</h3><span className={`${MONO} text-[14px] text-[#111]/50`}>{step + 1}/3</span></div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">{[0, 1, 2].map(k => <span key={k} className="h-2 overflow-hidden bg-[#111]/10"><motion.span className="block h-full bg-[#ff5a1f]" animate={{ width: step >= k ? '100%' : '0%' }} /></span>)}</div>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }} className="mt-6 min-h-[220px]">
                  {step === 0 && <fieldset><legend className="sr-only">Услуга</legend>
                    <div className="flex flex-wrap gap-2">{QUICK.map(q => <button key={q} type="button" aria-pressed={bk.s.svc === q} onClick={() => { bk.upd('svc', q); setErr('') }} className={chip(bk.s.svc === q)}>{q}</button>)}</div>
                    {bk.s.svc && !QUICK.includes(bk.s.svc) && <p className={`${MONO} mt-4 border-2 border-dashed border-[#111]/30 p-3 text-[14px]`}><b>План:</b> {bk.s.svc}</p>}
                  </fieldset>}
                  {step === 1 && <div className="space-y-5">
                    <fieldset><legend className="text-[15px] font-semibold text-[#111]/60">День</legend><div className="mt-2 flex flex-wrap gap-2">{DAYS.map(q => <button key={q} type="button" aria-pressed={day === q} onClick={() => setDay(q)} className={chip(day === q)}>{q}</button>)}</div></fieldset>
                    <fieldset><legend className="text-[15px] font-semibold text-[#111]/60">Время</legend><div className="mt-2 flex flex-wrap gap-2">{PARTS.map(q => <button key={q} type="button" aria-pressed={part === q} onClick={() => setPart(q)} className={chip(part === q)}>{q}</button>)}</div></fieldset>
                    <label className="block"><span className="text-[15px] font-semibold text-[#111]/60">Марка и модель (необязательно)</span>
                      <input value={car} onChange={e => setCar(e.target.value)} placeholder="Например, Volkswagen Polo" className="mt-1.5 h-14 w-full border-2 border-[#111]/20 px-4 text-[17px] outline-none focus:border-[#ff5a1f]" /></label>
                  </div>}
                  {step === 2 && <div className="space-y-4">
                    <label className="block"><span className="text-[15px] font-semibold">Имя</span>
                      <input ref={nameRef} value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className="mt-1.5 h-14 w-full border-2 border-[#111]/20 px-4 text-[17px] outline-none focus:border-[#ff5a1f]" /></label>
                    <label className="block"><span className="text-[15px] font-semibold">Телефон *</span>
                      <input value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby="v-perr"
                        className={`mt-1.5 h-14 w-full border-2 px-4 text-[17px] outline-none focus:border-[#ff5a1f] ${bk.s.err ? 'border-[#c0392b]' : 'border-[#111]/20'}`} /></label>
                    {bk.s.err && <p id="v-perr" className="text-[15px] font-semibold text-[#c0392b]">Проверьте номер: нужно 12 цифр с кодом +375.</p>}
                    <p className={`${MONO} text-[13px] text-[#111]/55`}>{bk.s.svc} · {day}, {part.toLowerCase()}{car ? ' · ' + car : ''}</p>
                  </div>}
                </motion.div>
              </AnimatePresence>
              {err && <p role="alert" className="text-[15px] font-semibold text-[#c0392b]">{err}</p>}
              <div className="mt-6 flex items-center justify-between gap-3">
                {step ? <button type="button" onClick={() => setStep(step - 1)} className="h-12 px-2 text-[15px] font-bold">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-14 items-center gap-2 bg-[#111] px-6 text-[17px] font-bold text-white hover:bg-[#ff5a1f] disabled:opacity-60">{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Отправить'} <ArrowRight size={18} /></button>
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
        <div className="border-2 border-[#111] bg-white p-7 md:p-9">
          <h2 className={`${SANS} text-[clamp(36px,3.8vw,56px)] font-extrabold tracking-[-0.045em]`}>Контакты</h2>
          <dl className="mt-7 space-y-5 text-[17px]">
            <div><dt className={`${MONO} text-[12px] font-bold uppercase text-[#111]/50`}>Адрес</dt><dd className="mt-1 font-bold">{b.city}, {b.addr}</dd><dd className="text-[15px] text-[#111]/60">{b.stop} · м. Пролетарская ~2,3 км</dd></div>
            <div><dt className={`${MONO} text-[12px] font-bold uppercase text-[#111]/50`}>Телефон</dt><dd className="mt-1"><a href={'tel:' + tel(b.phone)} className="text-[24px] font-extrabold text-[#ff5a1f]">{b.phone}</a></dd></div>
            <div><dt className={`${MONO} text-[12px] font-bold uppercase text-[#111]/50`}>Часы</dt><dd className="mt-1">До 21:00 — точный график уточняйте по телефону</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">{SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-12 w-12 place-items-center bg-[#111] text-white hover:bg-[#ff5a1f]"><s.Icon width={20} height={20} /></a>)}</div>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href="#book" className="inline-flex h-12 items-center gap-1.5 bg-[#ff5a1f] px-5 text-[15px] font-bold text-white">Записаться <ArrowRight size={16} /></a>
            <a href={`https://yandex.by/maps/?rtext=~${encodeURIComponent('Минск, ' + b.addr)}`} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 border-2 border-[#111] px-5 text-[15px] font-bold">Маршрут <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden border-2 border-[#111] md:h-auto md:min-h-[480px]"><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

function App() {
  useSmooth()
  const active = useSpy(['plan', 'services', 'bonus', 'how', 'reviews', 'bot', 'faq', 'book', 'contact'])
  return (
    <MotionConfig reducedMotion="user">
      <div className={`relative overflow-x-clip ${SANS}`} style={{ background: PAPER, color: INK }}>
        <Ribbon name={b.name} bg={INK} fg={PAPER} />
        <Header active={active} />
        <main>
          <Hero />
          <Services />
          <Bonus />
          <How />
          <Reviews />
          <Bot />
          <Faq />
          <Book />
          <Contact />
        </main>
        <footer className="px-4 pb-10 md:px-8">
          <div className={`${MONO} mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 border-t-2 border-[#111] pt-6 text-[13px] text-[#111]/65`}>
            <span>© 2026 {b.name} · Концепт сайта — Артём</span>
            <span>{b.city}, {b.addr} · <a href={'tel:' + tel(b.phone)}>{b.phone}</a></span>
          </div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#ecebe6]/95 backdrop-blur border-t-2 border-[#111]" callCls="border-2 border-[#111] bg-white text-[16px]" bookCls="bg-[#ff5a1f] text-white text-[16px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
