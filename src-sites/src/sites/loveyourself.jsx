import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useInView, AnimatePresence, MotionConfig, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, Check, Plus, Star, MapPin, Clock, Send, Bell, RefreshCw, UserCheck } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, IG, TG, WA, PORTFOLIO } from '../lib/kit'

const Scene = lazy(() => import('./loveyourself3d'))

const b = {
  slug: 'loveyourself', name: 'Love yourself', addr: 'Мястровская ул., 8', city: 'Минск', near: 'ост. «Мястровская» — 150 м',
  phone: '+375 29 860-92-68', rating: '5,0', marks: 106, rev: 64, oid: '123109503839',
  ig: 'https://instagram.com/loveyourself_minsk', tg: 'https://t.me/loveyourself_minsk', viber: 'viber://chat?number=%2B375298609268', wa: 'https://wa.me/375298609268',
}
const CREAM = '#f5ede7', INK = '#2a1c1a', CLAY = '#b4553f', BLUSH = '#ead6cb'
const SERIF = "font-['Cormorant_Garamond',serif]"
const SANS = "font-['Manrope',sans-serif]"
const SPR = { type: 'spring', stiffness: 300, damping: 26 }
const BOT = PORTFOLIO + 'bot/?b=' + b.slug
const VB = p => (<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...p}><path d="M12 2.2c-5 0-9 3.3-9 8.3 0 2.8 1.3 4.8 3.4 6.1V21l3.4-2.4c.7.1 1.4.2 2.2.2 5 0 9-3.3 9-8.3S17 2.2 12 2.2Zm4.6 11.9-.8.8c-.5.4-1.3.2-2.6-.5a12 12 0 0 1-4.9-5.1c-.3-.8-.3-1.4.1-1.8l.7-.7c.3-.3.8-.2 1 .1l1 1.5c.2.3.1.7-.1.9l-.4.4c.5 1.2 1.5 2.2 2.8 2.8l.4-.4c.3-.2.6-.3.9-.1l1.5 1c.4.3.5.8.4 1.1Z" /></svg>)
const SOC = [{ k: 'Telegram', href: b.tg, Icon: TG }, { k: 'Instagram', href: b.ig, Icon: IG }, { k: 'Viber', href: b.viber, Icon: VB }, { k: 'WhatsApp', href: b.wa, Icon: WA }]
const go = id => { const el = document.querySelector(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { offset: -70 }) : el.scrollIntoView({ behavior: 'smooth' }) }
const pick = svc => { window.dispatchEvent(new CustomEvent('ly-pick', { detail: svc })); go('#book') }

function useSpy(ids) {
  const [a, setA] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setA(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return a
}

/* soft letters: each glyph sinks under the finger like a pressed cushion */
function SoftLine({ text, className = '', delay = 0 }) {
  return (
    <span className={'block ' + className} aria-label={text}>
      {text.split(' ').map((w, wi, arr) => (
        <span key={wi} aria-hidden="true" className="inline-block whitespace-nowrap">
          {[...w].map((ch, ci) => (
            <motion.span key={ci} className="inline-block origin-bottom will-change-transform"
              initial={{ y: '0.5em', opacity: 0, scaleY: 0.6 }} animate={{ y: 0, opacity: 1, scaleY: 1 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: delay + (wi * 4 + ci) * 0.03 }}
              whileHover={{ scaleY: 0.78, scaleX: 1.1, transition: { type: 'spring', stiffness: 500, damping: 9 } }}>{ch}</motion.span>
          ))}
          {wi < arr.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  )
}

/* ---------------- header ---------------- */
const NAV = [['services', 'Услуги'], ['zones', 'Подбор'], ['how', 'Как проходит'], ['reviews', 'Отзывы'], ['contact', 'Контакты']]
function Header({ active }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#2a1c1a]/10 bg-[#f5ede7]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 md:px-8">
        <a href="#top" className={`${SERIF} text-[28px] italic leading-none`} aria-label="Love yourself — наверх">Love <span className="text-[#b4553f]">yourself</span></a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([id, t]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined} className={`relative rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors ${active === id ? 'text-[#b4553f]' : 'text-[#2a1c1a]/75 hover:text-[#2a1c1a]'}`}>
              {t}{active === id && <motion.span layoutId="ly-nav" className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[#b4553f]" />}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={'tel:' + tel(b.phone)} className="hidden items-center gap-2 px-2 text-[15px] font-bold md:flex"><Phone size={16} />{b.phone}</a>
          <a href="#book" className="inline-flex h-10 items-center rounded-full bg-[#2a1c1a] px-5 text-[15px] font-bold text-[#f5ede7] transition-colors hover:bg-[#b4553f]">Записаться</a>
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
  const [pc, setPc] = useState(0)
  const [reset, setReset] = useState(0)
  useEffect(() => { const t = setTimeout(() => setReady(true), 250); return () => clearTimeout(t) }, [])
  const done = pc >= 95
  return (
    <section id="top" className="relative px-4 pb-16 pt-8 md:px-8 md:pb-24 md:pt-12">
      <div className="mx-auto grid max-w-[1320px] items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        <div>
          <div className="flex flex-wrap gap-2">
            <a href="#contact" className="inline-flex items-center gap-1.5 rounded-full border border-[#2a1c1a]/15 px-3 py-1.5 text-[14px] font-semibold"><MapPin size={15} className="text-[#b4553f]" />{b.addr}</a>
            <a href="#reviews" className="inline-flex items-center gap-1.5 rounded-full bg-[#2a1c1a] px-3 py-1.5 text-[14px] font-bold text-[#f5ede7]"><Star size={14} fill="#e9b07a" strokeWidth={0} />{b.rating} · {b.marks} оценок</a>
          </div>
          <p className="mt-7 text-[13px] font-bold uppercase tracking-[0.16em] text-[#b4553f] md:text-[14px]">Массаж · лицо · спа</p>
          <h1 className={`${SERIF} mt-3 text-[clamp(54px,7.6vw,118px)] font-medium leading-[0.88] tracking-[-0.01em]`}>
            <SoftLine text="Отпустите" />
            <SoftLine text="напряжение" className="italic text-[#b4553f]" delay={0.25} />
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-6 max-w-[500px] text-[16px] md:text-[18px] leading-[1.55] text-[#2a1c1a]/75">
            Скульптурный и буккальный массаж лица, антицеллюлитный массаж, карбокситерапия. Мастера с медицинским образованием — так пишут в отзывах.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, ...SPR }} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#book" className="inline-flex h-14 items-center gap-2 rounded-full bg-[#b4553f] px-7 text-[17px] font-bold text-white transition-colors hover:bg-[#2a1c1a]">Записаться на сеанс <ArrowRight size={18} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-full border border-[#2a1c1a]/25 px-6 text-[17px] font-bold hover:border-[#2a1c1a]"><Phone size={18} />{b.phone}</a>
          </motion.div>
          <p className="mt-3 text-[15px] text-[#2a1c1a]/60">Telegram, Viber, WhatsApp или звонок · работаем до 22:00</p>
        </div>

        <div className="relative overflow-hidden rounded-[40px] bg-[#ead6cb]">
          <div className="absolute left-5 right-5 top-5 z-10 flex items-start justify-between gap-3 md:left-7 md:right-7 md:top-7">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#2a1c1a]/55">Напряжение снято</p>
              <p className={`${SERIF} text-[56px] font-medium leading-none tabular-nums`}>{lite ? '—' : pc + '%'}</p>
            </div>
            {!lite && <button type="button" onClick={() => setReset(r => r + 1)} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white/70 px-3.5 text-[14px] font-bold backdrop-blur hover:bg-white"><RefreshCw size={14} />Заново</button>}
          </div>
          <div ref={box} className="relative h-[400px] sm:h-[460px] lg:h-[580px]">
            {ready && !lite && <Suspense fallback={null}><div className="absolute inset-0 cursor-grab active:cursor-grabbing"><Scene active={inView} onProgress={setPc} reset={reset} /></div></Suspense>}
            {lite && <div className="absolute inset-0" style={{ background: 'radial-gradient(60% 40% at 30% 55%, #c8644e55, transparent), radial-gradient(50% 40% at 70% 45%, #c8644e44, transparent)' }} />}
          </div>
          <div className="absolute inset-x-5 bottom-5 z-10 md:inset-x-7 md:bottom-7">
            <AnimatePresence mode="wait">
              <motion.div key={done ? 'd' : 'n'} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="flex flex-wrap items-center justify-between gap-3 rounded-[22px] bg-white/75 p-4 backdrop-blur">
                <p className="text-[15px] font-semibold leading-snug">{done ? 'Вот так ощущается после сеанса. Остальное — руками мастера.' : lite ? 'Узелки напряжения разминает мастер — бережно и по времени.' : 'Тёплые бугорки — узелки напряжения. Разомните их: водите и нажимайте.'}</p>
                {done && <button type="button" onClick={() => pick('Массаж — подберём с мастером')} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#b4553f] px-4 text-[14px] font-bold text-white">Записаться <ArrowRight size={15} /></button>}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
const SV = [
  { t: 'Скульптурно-буккальный массаж лица', d: 'Работа снаружи и изнутри щеки — для чёткого овала и снятия зажимов. 90 минут.', p: '170 BYN' },
  { t: 'Глубокий скульптурный массаж лица с ШВЗ', d: 'Лицо плюс шейно-воротниковая зона: отпускает то, что «держит» лицо.', p: '160 BYN' },
  { t: 'Карбокситерапия', d: 'Уход для кожи лица с углекислым газом — о показаниях расскажет мастер.', p: '140 BYN' },
  { t: 'Антицеллюлитный массаж', d: 'По отзывам — мягко и эффективно. Курс и периодичность подскажет мастер.', p: '' },
  { t: 'Массаж спины и шейно-воротниковой зоны', d: 'Для тех, кто много сидит. Длительность и формат уточнит администратор.', p: '' },
  { t: 'Абонемент на курс', d: 'Несколько сеансов подряд — удобно закрепить за собой одного мастера.', p: '' },
]
function Services() {
  return (
    <section id="services" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-6 border-b border-[#2a1c1a]/15 pb-8 md:grid-cols-[1fr_420px] md:items-end">
          <h2 className={`${SERIF} text-[clamp(48px,6.4vw,96px)] font-medium leading-[0.9]`}>Услуги <span className="italic text-[#b4553f]">и цены</span></h2>
          <p className="text-[16px] leading-[1.55] text-[#2a1c1a]/65">Цены — с карточки салона на Яндекс Картах. Где цены нет, её назовёт администратор: она зависит от зоны и длительности.</p>
        </div>
        <ul>
          {SV.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.04} className="group grid items-center gap-4 border-b border-[#2a1c1a]/15 py-6 md:grid-cols-[60px_1fr_160px_170px] md:gap-6 md:py-7">
              <span className={`${SERIF} hidden text-[26px] italic text-[#2a1c1a]/40 md:block`}>0{i + 1}</span>
              <div>
                <h3 className={`${SERIF} text-[30px] font-semibold leading-[1.05] transition-colors group-hover:text-[#b4553f] md:text-[36px]`}>{s.t}</h3>
                <p className="mt-1.5 max-w-[620px] text-[16px] leading-[1.5] text-[#2a1c1a]/65">{s.d}</p>
              </div>
              <span className={s.p ? `${SERIF} text-[34px] font-semibold leading-none` : 'text-[15px] text-[#2a1c1a]/55'}>{s.p || 'цена — уточняйте'}</span>
              <button type="button" onClick={() => pick(s.t)} className="inline-flex h-12 w-fit items-center gap-2 rounded-full border border-[#2a1c1a]/25 px-5 text-[15px] font-bold transition-colors hover:border-[#b4553f] hover:bg-[#b4553f] hover:text-white md:justify-self-end">Записаться <ArrowRight size={16} /></button>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- zones: useful picker ---------------- */
const ZONES = [
  { id: 'face', t: 'Лицо', q: 'Отёки по утрам, «поплыл» овал, зажата челюсть', rec: ['Скульптурно-буккальный массаж лица', 'Глубокий скульптурный массаж лица с ШВЗ'] },
  { id: 'skin', t: 'Кожа лица', q: 'Тусклый, уставший цвет лица', rec: ['Карбокситерапия'] },
  { id: 'neck', t: 'Шея и плечи', q: 'Каменные плечи, голова тяжелеет к вечеру', rec: ['Глубокий скульптурный массаж лица с ШВЗ', 'Массаж спины и шейно-воротниковой зоны'] },
  { id: 'back', t: 'Спина', q: 'Сидячая работа, хочется «разогнуться»', rec: ['Массаж спины и шейно-воротниковой зоны'] },
  { id: 'legs', t: 'Бёдра и ягодицы', q: 'Хочется более гладкой кожи и лёгкости', rec: ['Антицеллюлитный массаж', 'Абонемент на курс'] },
]
const ZP = {
  face: <ellipse cx="100" cy="42" rx="22" ry="27" />,
  skin: <ellipse cx="100" cy="42" rx="14" ry="10" />,
  neck: <path d="M86 68h28l30 18H56z" />,
  back: <rect x="60" y="88" width="80" height="78" rx="18" />,
  legs: <path d="M62 172h76l-6 70H106l-6-30-6 30H68z" />,
}
function Zones() {
  const [sel, setSel] = useState(['face'])
  const toggle = id => setSel(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])
  const recs = [...new Set(ZONES.filter(z => sel.includes(z.id)).flatMap(z => z.rec))]
  return (
    <section id="zones" className="scroll-mt-20 bg-[#2a1c1a] px-4 py-20 text-[#f5ede7] md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[14px] font-bold uppercase tracking-[0.2em] text-[#e9b07a]">Подбор процедуры</p>
        <h2 className={`${SERIF} mt-3 max-w-[880px] text-[clamp(44px,6vw,90px)] font-medium leading-[0.92]`}>Где вы <span className="italic text-[#e9b07a]">держите</span> напряжение?</h2>
        <p className="mt-4 max-w-[560px] text-[17px] leading-[1.55] text-[#f5ede7]/70">Отметьте зоны — подскажем, с чего начать. Это ориентир, а не диагноз: окончательно процедуру подберёт мастер на консультации.</p>
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[300px_1fr_1fr]">
          <svg viewBox="0 0 200 250" className="mx-auto w-full max-w-[260px]" role="group" aria-label="Схема зон">
            {ZONES.map(z => (
              <g key={z.id} onClick={() => toggle(z.id)} className="cursor-pointer" role="button" tabIndex={-1} aria-label={z.t}>
                <motion.g animate={{ fill: sel.includes(z.id) ? '#c8644e' : 'rgba(245,237,231,.12)' }} stroke="rgba(245,237,231,.45)" strokeWidth="1.5">{ZP[z.id]}</motion.g>
              </g>
            ))}
          </svg>
          <fieldset>
            <legend className="sr-only">Зоны</legend>
            <div className="grid gap-2">
              {ZONES.map(z => {
                const on = sel.includes(z.id)
                return (
                  <button key={z.id} type="button" aria-pressed={on} onClick={() => toggle(z.id)} className={`flex min-h-[64px] items-center gap-4 rounded-[18px] border px-4 py-3 text-left transition-colors ${on ? 'border-[#e9b07a] bg-[#f5ede7]/[.08]' : 'border-[#f5ede7]/15 hover:border-[#f5ede7]/40'}`}>
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border ${on ? 'border-[#e9b07a] bg-[#e9b07a] text-[#2a1c1a]' : 'border-[#f5ede7]/40'}`}>{on && <Check size={15} strokeWidth={3} />}</span>
                    <span><span className="block text-[17px] font-bold">{z.t}</span><span className="block text-[15px] text-[#f5ede7]/60">{z.q}</span></span>
                  </button>
                )
              })}
            </div>
          </fieldset>
          <div className="rounded-[28px] bg-[#f5ede7] p-6 text-[#2a1c1a] md:p-8" aria-live="polite">
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#b4553f]">Можно начать с</p>
            {recs.length ? (
              <ul className="mt-4 space-y-3">
                <AnimatePresence initial={false}>
                  {recs.map(r => {
                    const s = SV.find(x => x.t === r)
                    return (
                      <motion.li key={r} layout initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="flex items-center justify-between gap-3 border-b border-[#2a1c1a]/10 pb-3">
                        <span><span className={`${SERIF} block text-[24px] font-semibold leading-tight`}>{r}</span><span className="text-[14px] text-[#2a1c1a]/55">{s?.p || 'цена — уточняйте'}</span></span>
                        <button type="button" onClick={() => pick(r)} aria-label={'Записаться: ' + r} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#b4553f] text-white"><ArrowRight size={18} /></button>
                      </motion.li>
                    )
                  })}
                </AnimatePresence>
              </ul>
            ) : <p className="mt-4 text-[16px] text-[#2a1c1a]/60">Отметьте хотя бы одну зону.</p>}
            <p className="mt-5 text-[14px] leading-[1.5] text-[#2a1c1a]/55">Есть противопоказания или беременность — скажите администратору при записи.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- masters ---------------- */
function Masters() {
  return (
    <section className="px-4 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <div>
            <p className="text-[14px] font-bold uppercase tracking-[0.2em] text-[#b4553f]">Кого называют в отзывах</p>
            <h2 className={`${SERIF} mt-3 text-[clamp(40px,5vw,72px)] font-medium leading-[0.95]`}>Свой мастер — <span className="italic">на весь курс</span></h2>
          </div>
          <p className="text-[17px] leading-[1.55] text-[#2a1c1a]/70">Гости просят ходить к одному и тому же специалисту по абонементу. В записи на сайте мастер закрепляется за вами — и бот предложит окна именно у него.</p>
        </div>
        <div className="mt-10 grid gap-3 md:grid-cols-2">
          {[['Ольга Мелконянц', 'Антицеллюлитный массаж — «мягко и эффективно, строго по времени»'], ['Мария', 'Хвалят индивидуальный подход и медицинское образование']].map(([n, d], i) => (
            <Reveal key={n} delay={i * 0.08} className="flex items-center gap-5 rounded-[28px] bg-[#ead6cb] p-6 md:p-7">
              <span className={`${SERIF} grid h-20 w-20 shrink-0 place-items-center rounded-full bg-[#f5ede7] text-[40px] italic text-[#b4553f]`}>{n[0]}</span>
              <span className="min-w-0 flex-1"><span className={`${SERIF} block text-[30px] font-semibold leading-tight`}>{n}</span><span className="mt-1 block text-[15px] leading-snug text-[#2a1c1a]/65">{d}</span></span>
              <button type="button" onClick={() => { window.dispatchEvent(new CustomEvent('ly-master', { detail: n })); go('#book') }} aria-label={'Записаться к мастеру ' + n} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#2a1c1a] text-white hover:bg-[#b4553f]"><ArrowRight size={18} /></button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- bot ---------------- */
const MSGS = [
  { me: false, t: 'Здравствуйте! Это Love yourself. Что запишем?', btn: ['Массаж лица', 'Антицеллюлитный', 'Карбокси'] },
  { me: true, t: 'Антицеллюлитный' },
  { me: false, t: 'Ваш мастер по абонементу — Ольга. Свободно:', btn: ['Чт 18:30', 'Сб 11:00'] },
  { me: true, t: 'Чт 18:30' },
  { me: false, t: 'Записала! Напомню за 2 часа.' },
]
function Bot() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  return (
    <section ref={ref} id="bot" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 rounded-[40px] bg-[#ead6cb] p-6 md:grid-cols-[1.1fr_1fr] md:p-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#2a1c1a] px-3 py-1.5 text-[14px] font-bold text-[#f5ede7]"><TG width={16} height={16} />Telegram</span>
          <h2 className={`${SERIF} mt-5 text-[clamp(42px,5.4vw,80px)] font-medium leading-[0.92]`}>Запись через <span className="italic text-[#b4553f]">Telegram-бот</span></h2>
          <p className="mt-4 max-w-[520px] text-[18px] leading-[1.55] text-[#2a1c1a]/75">Запись в 3 касания — и мастер по абонементу закреплён за вами. Бот напомнит за 2 часа, а салон сразу получит запись в Telegram.</p>
          <ul className="mt-6 grid gap-2 text-[16px] font-medium">
            {[[UserCheck, 'Тот же мастер на весь курс'], [Bell, 'Напоминание за 2 часа'], [Send, 'Запись сразу у администратора']].map(([I, t]) => <li key={t} className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#b4553f] text-white"><I size={16} /></span>{t}</li>)}
          </ul>
          <a href={BOT} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-[#2a1c1a] px-7 text-[17px] font-bold text-[#f5ede7] transition-colors hover:bg-[#b4553f]">Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="mx-auto w-full max-w-[360px] rounded-[36px] bg-[#2a1c1a] p-3">
          <div className="rounded-[28px] bg-[#fbf6f2] p-4">
            <div className="flex items-center gap-3 border-b border-[#2a1c1a]/10 pb-3">
              <span className={`${SERIF} grid h-10 w-10 place-items-center rounded-full bg-[#ead6cb] text-[20px] italic text-[#b4553f]`}>L</span>
              <span><span className="block text-[15px] font-bold">Love yourself · запись</span><span className="block text-[13px] text-[#2a1c1a]/50">бот</span></span>
            </div>
            <div className="mt-4 min-h-[290px] space-y-2.5">
              {MSGS.map((m, k) => (
                <motion.div key={k} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + k * 0.55, ...SPR }} className={m.me ? 'flex justify-end' : ''}>
                  <div className={`max-w-[85%] rounded-[18px] px-3.5 py-2 text-[15px] ${m.me ? 'rounded-br-[6px] bg-[#b4553f] text-white' : 'rounded-bl-[6px] bg-white shadow-sm'}`}>{m.t}</div>
                  {m.btn && <div className="mt-1.5 flex flex-wrap gap-1.5">{m.btn.map(x => <span key={x} className="rounded-[10px] border border-[#2a1c1a]/10 bg-white px-3 py-1.5 text-[14px] font-medium">{x}</span>)}</div>}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- how: breathing steps ---------------- */
const STEPS = [
  ['Запись', 'На сайте, в Telegram-боте, Viber, WhatsApp или по телефону.'],
  ['Консультация', 'Мастер уточнит запрос и противопоказания, подскажет процедуру.'],
  ['Сеанс', 'Строго по времени — без ожидания, это отмечают в отзывах.'],
  ['Курс', 'Если нужен курс — закрепим мастера и время за вами.'],
]
function StepItem({ i, t, d, prog }) {
  const s = i / STEPS.length
  const op = useTransform(prog, [s - 0.1, s + 0.12], [0.25, 1])
  const x = useTransform(prog, [s - 0.1, s + 0.12], [40, 0])
  return (
    <motion.li style={{ opacity: op, x }} className="grid gap-2 border-t border-[#2a1c1a]/15 py-7 md:grid-cols-[120px_1fr_1fr] md:items-baseline md:gap-8">
      <span className={`${SERIF} text-[22px] italic text-[#b4553f]`}>шаг {i + 1}</span>
      <h3 className={`${SERIF} text-[clamp(40px,5.4vw,78px)] font-medium leading-[0.95]`}>{t}</h3>
      <p className="text-[17px] leading-[1.55] text-[#2a1c1a]/70">{d}</p>
    </motion.li>
  )
}
function How() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] })
  return (
    <section id="how" ref={ref} className="scroll-mt-20 overflow-hidden px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[14px] font-bold uppercase tracking-[0.2em] text-[#b4553f]">Как проходит визит</p>
        <ol className="mt-6">{STEPS.map(([t, d], i) => <StepItem key={t} i={i} t={t} d={d} prog={scrollYProgress} />)}</ol>
      </div>
    </section>
  )
}

/* ---------------- reviews ---------------- */
function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-4 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="rounded-[36px] bg-[#b4553f] p-8 text-white md:p-10">
          <p className="text-[15px] font-bold text-white/80">Яндекс Карты</p>
          <p className={`${SERIF} mt-2 text-[clamp(110px,14vw,200px)] font-medium leading-[0.85]`}>{b.rating}</p>
          <div className="mt-2 flex gap-1">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={24} fill="#fff" strokeWidth={0} />)}</div>
          <p className="mt-5 text-[19px] font-bold">{b.marks} оценок · {b.rev} отзыва</p>
          <a href={`https://yandex.by/maps/org/love_yourself/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-bold text-[#b4553f]">Читать отзывы <ArrowUpRight size={16} /></a>
        </Reveal>
        <div className="grid gap-4">
          {[
            ['«Мягко и эффективно»', 'Об антицеллюлитном массаже у Ольги Мелконянц: чисто, приём строго по времени, без задержек.'],
            ['Медицинское образование', 'Гости отмечают подготовку мастеров и индивидуальный подход — по имени называют Ольгу и Марию.'],
            ['Что улучшаем', 'По абонементу было непросто попадать к одному мастеру. В записи на сайте и в боте мастер закрепляется за вами.'],
          ].map(([t, d], k) => (
            <Reveal key={t} delay={k * 0.06} className="rounded-[28px] border border-[#2a1c1a]/12 bg-white/50 p-6 md:p-7">
              <p className={`${SERIF} text-[30px] font-semibold leading-tight`}>{t}</p>
              <p className="mt-2 text-[16px] leading-[1.55] text-[#2a1c1a]/70">{d}</p>
            </Reveal>
          ))}
          <p className="text-[14px] text-[#2a1c1a]/50">Пересказ отзывов с Яндекс Карт.</p>
        </div>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
const FAQ = [
  ['Сколько длится массаж лица?', 'Скульптурно-буккальный — 90 минут. Длительность других процедур уточнит администратор при записи.'],
  ['Можно ли ходить к одному мастеру по абонементу?', 'Да — при записи выберите мастера и отметьте «закрепить за мной». Бот будет предлагать окна именно у него.'],
  ['Есть ли противопоказания?', 'У ряда процедур есть. Расскажите о беременности, хронических заболеваниях и приёме лекарств — мастер подскажет, что подходит.'],
  ['Как подготовиться к визиту?', 'Специальной подготовки обычно не нужно. На массаж лица лучше прийти без макияжа или с минимальным — уточните у мастера.'],
  ['Как оплатить?', 'Способы оплаты и условия абонемента уточните у администратора.'],
  ['Можно ли подарить сеанс?', 'Спросите администратора о подарочном формате — он подскажет варианты.'],
]
function FaqItem({ q, a, open, onClick, id }) {
  return (
    <div className="border-b border-[#2a1c1a]/15">
      <h3>
        <button type="button" onClick={onClick} aria-expanded={open} aria-controls={id} className="flex w-full items-center justify-between gap-4 py-5 text-left text-[18px] font-bold md:text-[19px]">
          {q}<motion.span animate={{ rotate: open ? 45 : 0 }} transition={SPR} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${open ? 'bg-[#b4553f] text-white' : 'bg-[#2a1c1a]/5'}`}><Plus size={18} /></motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden"><p className="max-w-[720px] pb-5 text-[16px] leading-[1.6] text-[#2a1c1a]/70">{a}</p></motion.div>}
      </AnimatePresence>
    </div>
  )
}
function Faq() {
  const [o, setO] = useState(0)
  return (
    <section id="faq" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-8 lg:grid-cols-[400px_1fr]">
        <div>
          <h2 className={`${SERIF} text-[clamp(48px,6vw,84px)] font-medium leading-[0.9]`}>Вопросы</h2>
          <p className="mt-4 text-[17px] text-[#2a1c1a]/70">Не нашли ответ? <a className="font-bold text-[#b4553f]" href={'tel:' + tel(b.phone)}>{b.phone}</a></p>
        </div>
        <div className="border-t border-[#2a1c1a]/15">{FAQ.map(([q, a], k) => <FaqItem key={q} id={'lyfaq' + k} q={q} a={a} open={o === k} onClick={() => setO(o === k ? -1 : k)} />)}</div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const QUICK = SV.map(s => s.t)
const WHO = ['Любой мастер', 'Ольга Мелконянц', 'Мария']
const TIME = ['Утро', 'День', 'Вечер, до 22:00']
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0)
  const [who, setWho] = useState('Любой мастер')
  const [keep, setKeep] = useState(true)
  const [time, setTime] = useState('')
  const [err, setErr] = useState('')
  const nameRef = useRef(null)
  useEffect(() => { if (step === 2) nameRef.current?.focus() }, [step])
  useEffect(() => {
    const h = e => { bk.upd('svc', e.detail); setStep(0); setErr('') }
    const m = e => { setWho(e.detail); setStep(s => s) }
    window.addEventListener('ly-pick', h); window.addEventListener('ly-master', m)
    return () => { window.removeEventListener('ly-pick', h); window.removeEventListener('ly-master', m) }
  }, [])
  const next = e => {
    e.preventDefault()
    if (step === 0) { if (!bk.s.svc) return setErr('Выберите процедуру'); setErr(''); return setStep(1) }
    if (step === 1) return setStep(2)
    bk.submit()
  }
  const chip = on => `min-h-[48px] rounded-full border px-4 py-2 text-left text-[16px] font-bold transition-colors ${on ? 'border-[#2a1c1a] bg-[#2a1c1a] text-white' : 'border-[#2a1c1a]/20 bg-white hover:border-[#2a1c1a]/50'}`
  return (
    <section id="book" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col rounded-[36px] bg-[#2a1c1a] p-7 text-[#f5ede7] md:p-10">
          <h2 className={`${SERIF} text-[clamp(54px,7vw,104px)] font-medium leading-[0.86]`}>Запись <span className="italic text-[#e9b07a]">на сеанс</span></h2>
          <p className="mt-4 max-w-[420px] text-[17px] leading-[1.55] text-[#f5ede7]/75">Три шага: процедура, мастер и время, контакты. Администратор перезвонит и подтвердит.</p>
          <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto">
            {SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-[52px] w-[52px] place-items-center rounded-full border border-[#f5ede7]/30 hover:bg-[#f5ede7]/10"><s.Icon width={20} height={20} /></a>)}
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-[52px] items-center gap-2 rounded-full bg-[#f5ede7] px-5 text-[16px] font-bold text-[#2a1c1a]"><Phone size={17} />{b.phone}</a>
          </div>
        </div>
        <div className="rounded-[36px] bg-white p-6 md:p-9">
          {bk.s.sent ? (
            <div role="status" className="flex min-h-[360px] flex-col items-start justify-center">
              <CheckDraw className="text-[#b4553f]" />
              <h3 className={`${SERIF} mt-5 text-[44px] font-semibold`}>Заявка принята</h3>
              <p className="mt-2 max-w-[440px] text-[17px] text-[#2a1c1a]/70">Администратор перезвонит и подтвердит время{who !== 'Любой мастер' ? ` у мастера ${who}` : ''}. В готовом сайте заявка сразу придёт в Telegram салона.</p>
              <button type="button" onClick={() => { bk.reset(); setWho('Любой мастер'); setTime(''); setStep(0) }} className="mt-6 text-[15px] font-bold text-[#b4553f] underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex items-center justify-between"><h3 className="text-[22px] font-bold">{['Какая процедура?', 'Мастер и время', 'Куда перезвонить?'][step]}</h3><span className="text-[15px] text-[#2a1c1a]/50">Шаг {step + 1} из 3</span></div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">{[0, 1, 2].map(k => <span key={k} className="h-1.5 overflow-hidden rounded-full bg-[#2a1c1a]/10"><motion.span className="block h-full bg-[#b4553f]" animate={{ width: step >= k ? '100%' : '0%' }} /></span>)}</div>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }} className="mt-6 min-h-[220px]">
                  {step === 0 && <fieldset><legend className="sr-only">Процедура</legend>
                    <div className="flex flex-wrap gap-2">{[...QUICK, 'Массаж — подберём с мастером'].map(q => <button key={q} type="button" aria-pressed={bk.s.svc === q} onClick={() => { bk.upd('svc', q); setErr('') }} className={chip(bk.s.svc === q)}>{q}</button>)}</div>
                  </fieldset>}
                  {step === 1 && <div className="space-y-5">
                    <fieldset><legend className="text-[15px] font-semibold text-[#2a1c1a]/60">Мастер</legend>
                      <div className="mt-2 grid gap-2 sm:grid-cols-3">{WHO.map(q => <button key={q} type="button" aria-pressed={who === q} onClick={() => setWho(q)} className={`flex min-h-[56px] items-center justify-between gap-2 rounded-[16px] border-2 px-4 text-left text-[16px] font-bold ${who === q ? 'border-[#b4553f] bg-[#b4553f]/10' : 'border-[#2a1c1a]/12'}`}>{q}{who === q && <Check size={18} className="shrink-0 text-[#b4553f]" />}</button>)}</div>
                    </fieldset>
                    {who !== 'Любой мастер' && <label className="flex cursor-pointer items-center gap-3 rounded-[16px] bg-[#f5ede7] p-4 text-[16px]"><input type="checkbox" checked={keep} onChange={e => setKeep(e.target.checked)} className="h-5 w-5 accent-[#b4553f]" />Закрепить мастера за мной на весь абонемент</label>}
                    <fieldset><legend className="text-[15px] font-semibold text-[#2a1c1a]/60">Удобное время</legend>
                      <div className="mt-2 flex flex-wrap gap-2">{TIME.map(q => <button key={q} type="button" aria-pressed={time === q} onClick={() => setTime(q)} className={chip(time === q)}>{q}</button>)}</div>
                    </fieldset>
                  </div>}
                  {step === 2 && <div className="space-y-4">
                    <label className="block"><span className="text-[15px] font-semibold">Имя</span>
                      <input ref={nameRef} value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className="mt-1.5 h-14 w-full rounded-[16px] border-2 border-[#2a1c1a]/15 px-4 text-[17px] outline-none focus:border-[#b4553f]" /></label>
                    <label className="block"><span className="text-[15px] font-semibold">Телефон *</span>
                      <input value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby="ly-perr"
                        className={`mt-1.5 h-14 w-full rounded-[16px] border-2 px-4 text-[17px] outline-none focus:border-[#b4553f] ${bk.s.err ? 'border-[#c0392b]' : 'border-[#2a1c1a]/15'}`} /></label>
                    {bk.s.err && <p id="ly-perr" className="text-[15px] font-semibold text-[#c0392b]">Проверьте номер: нужно 12 цифр с кодом +375.</p>}
                    <p className="text-[14px] text-[#2a1c1a]/55">{bk.s.svc} · {who}{who !== 'Любой мастер' && keep ? ' (закреплён)' : ''}{time ? ' · ' + time : ''}</p>
                  </div>}
                </motion.div>
              </AnimatePresence>
              {err && <p role="alert" className="text-[15px] font-semibold text-[#c0392b]">{err}</p>}
              <div className="mt-6 flex items-center justify-between gap-3">
                {step ? <button type="button" onClick={() => setStep(step - 1)} className="h-12 px-2 text-[15px] font-bold">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-14 items-center gap-2 rounded-full bg-[#b4553f] px-7 text-[17px] font-bold text-white disabled:opacity-60">{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Отправить'} <ArrowRight size={18} /></button>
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
        <div className="rounded-[32px] bg-[#ead6cb] p-7 md:p-9">
          <h2 className={`${SERIF} text-[clamp(44px,4.6vw,66px)] font-medium leading-[0.9]`}>Контакты</h2>
          <dl className="mt-7 space-y-5 text-[17px]">
            <div><dt className="text-[14px] font-semibold text-[#2a1c1a]/55">Адрес</dt><dd className="mt-1 font-bold">{b.city}, {b.addr}</dd><dd className="text-[15px] text-[#2a1c1a]/60">{b.near}</dd></div>
            <div><dt className="text-[14px] font-semibold text-[#2a1c1a]/55">Телефон</dt><dd className="mt-1"><a href={'tel:' + tel(b.phone)} className="text-[24px] font-extrabold text-[#b4553f]">{b.phone}</a></dd></div>
            <div><dt className="flex items-center gap-1.5 text-[14px] font-semibold text-[#2a1c1a]/55"><Clock size={14} />Часы работы</dt><dd className="mt-1">До 22:00 — точный график уточняйте</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">{SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-12 w-12 place-items-center rounded-full bg-[#2a1c1a] text-[#f5ede7] transition-colors hover:bg-[#b4553f]"><s.Icon width={20} height={20} /></a>)}</div>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href="#book" className="inline-flex h-12 items-center gap-1.5 rounded-full bg-[#b4553f] px-5 text-[15px] font-bold text-white">Записаться <ArrowRight size={16} /></a>
            <a href={`https://yandex.by/maps/?rtext=~${encodeURIComponent('Минск, ' + b.addr)}`} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-full border border-[#2a1c1a]/25 px-5 text-[15px] font-bold">Маршрут <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[32px] md:h-auto md:min-h-[480px]"><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

function App() {
  useSmooth()
  const active = useSpy(['services', 'zones', 'bot', 'how', 'reviews', 'faq', 'book', 'contact'])
  return (
    <MotionConfig reducedMotion="user">
      <div className={`relative overflow-x-clip ${SANS}`} style={{ background: CREAM, color: INK }}>
        <Ribbon name={b.name} bg={INK} fg={CREAM} />
        <Header active={active} />
        <main>
          <Hero />
          <Services />
          <Zones />
          <Masters />
          <Bot />
          <How />
          <Reviews />
          <Faq />
          <Book />
          <Contact />
        </main>
        <footer className="px-4 pb-10 md:px-8">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 border-t border-[#2a1c1a]/15 pt-6 text-[15px] text-[#2a1c1a]/65">
            <span>© 2026 «{b.name}» · Концепт сайта — Артём</span>
            <span>{b.city}, {b.addr} · <a href={'tel:' + tel(b.phone)}>{b.phone}</a></span>
          </div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#f5ede7]/95 backdrop-blur border-t border-[#2a1c1a]/10" callCls="rounded-full border border-[#2a1c1a]/40 text-[16px]" bookCls="rounded-full bg-[#b4553f] text-white text-[16px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
