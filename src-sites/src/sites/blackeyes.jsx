import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useScroll, useInView, AnimatePresence, MotionConfig, useTransform, useMotionTemplate } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, Check, Plus, Star, MapPin, Clock, Send, Bell, Eye, Dog, GraduationCap, Sparkles } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, IG, TG, PORTFOLIO } from '../lib/kit'

const EyeScene = lazy(() => import('./blackeyes3d'))

const b = {
  slug: 'blackeyes', name: 'Black Eyes', addr: 'ул. Петра Румянцева, 1', floor: 'цокольный этаж', city: 'Минск', metro: 'м. Площадь Победы, ~300 м',
  phone: '+375 25 977-71-31', phone2: '+375 25 995-29-26',
  rating: '5,0', marks: 79, rev: 52, oid: '103496052425',
  ig: 'https://instagram.com/black.eyes.minsk', tg: 'https://t.me/black.eyesss', viber: 'https://viber.click/375259952926', vk: 'https://vk.ru/black.eyess',
}
const INK = '#0d0b0b', BONE = '#f3ece4', ROSE = '#e7b3a3'
const SERIF = "font-['Bodoni_Moda',serif]"
const SANS = "font-['Manrope',sans-serif]"
const SPR = { type: 'spring', stiffness: 340, damping: 30 }
const BOT = PORTFOLIO + 'bot/?b=' + b.slug
const VB = p => (<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...p}><path d="M12 2.2c-5 0-9 3.3-9 8.3 0 2.8 1.3 4.8 3.4 6.1V21l3.4-2.4c.7.1 1.4.2 2.2.2 5 0 9-3.3 9-8.3S17 2.2 12 2.2Zm4.6 11.9-.8.8c-.5.4-1.3.2-2.6-.5a12 12 0 0 1-4.9-5.1c-.3-.8-.3-1.4.1-1.8l.7-.7c.3-.3.8-.2 1 .1l1 1.5c.2.3.1.7-.1.9l-.4.4c.5 1.2 1.5 2.2 2.8 2.8l.4-.4c.3-.2.6-.3.9-.1l1.5 1c.4.3.5.8.4 1.1Z" /></svg>)
const VK = p => (<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...p}><path d="M12.8 17.5c-5.6 0-8.8-3.9-8.9-10.3h2.8c.1 4.7 2.2 6.7 3.8 7.1V7.2h2.7v4c1.6-.2 3.2-2 3.8-4h2.6a7.8 7.8 0 0 1-3.6 5.1 8.2 8.2 0 0 1 4.2 5.2h-2.9a5.1 5.1 0 0 0-4.1-3.7v3.7h-.4Z" /></svg>)
const SOC = [
  { k: 'Telegram', href: b.tg, Icon: TG }, { k: 'Instagram', href: b.ig, Icon: IG }, { k: 'Viber', href: b.viber, Icon: VB }, { k: 'ВКонтакте', href: b.vk, Icon: VK },
]

function useSpy(ids) {
  const [a, setA] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setA(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return a
}

/* ---------------- kinetic type: blink + eyelid reveal ---------------- */
function Blink({ children, className = '', delay = 0 }) {
  return (
    <motion.span className={'inline-block origin-center ' + className}
      initial={{ scaleY: 0.04, opacity: 0 }} animate={{ scaleY: [0.04, 1, 1, 0.06, 1], opacity: [0, 1, 1, 1, 1] }}
      transition={{ duration: 5.2, times: [0, 0.12, 0.95, 0.975, 1], delay, repeat: Infinity, repeatDelay: 0.6, ease: 'easeInOut' }}>{children}</motion.span>
  )
}
function Lid({ children, className = '', as = 'h2' }) {
  const C = motion[as]
  const ref = useRef(null)
  const on = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  return (
    <div ref={ref}>
      <C className={className} initial={{ clipPath: 'inset(50% 0% 50% 0%)', opacity: 0.2 }} animate={on ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, transitionEnd: { clipPath: 'none' } } : undefined}
        transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}>{children}</C>
    </div>
  )
}

/* ---------------- header ---------------- */
const NAV = [['services', 'Услуги'], ['match', 'Подбор'], ['school', 'Обучение'], ['reviews', 'Отзывы'], ['contact', 'Контакты']]
function Mark({ size = 30 }) {
  return <svg viewBox="0 0 40 24" width={size * 1.4} height={size * 0.84} aria-hidden="true"><path d="M2 12C8 3 32 3 38 12C32 21 8 21 2 12Z" fill="none" stroke={BONE} strokeWidth="2" /><circle cx="20" cy="12" r="6" fill={BONE} /><circle cx="20" cy="12" r="2.6" fill={INK} />{[6, 11, 16, 20, 24, 29, 34].map((x, i) => <path key={x} d={`M${x} ${6.2 - Math.sin(i / 6 * Math.PI) * 1.6}l${(x - 20) * 0.06} -3.6`} stroke={BONE} strokeWidth="1.6" strokeLinecap="round" />)}</svg>
}
function Header({ active }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0d0b0b]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 md:px-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Black Eyes — наверх"><Mark /><span className={`${SERIF} text-[24px] italic leading-none`}>Black Eyes</span></a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([id, t]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined} className={`rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors ${active === id ? 'bg-[#f3ece4] text-[#0d0b0b]' : 'text-[#f3ece4]/80 hover:text-[#f3ece4]'}`}>{t}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={'tel:' + tel(b.phone)} className="hidden items-center gap-2 px-2 text-[15px] font-bold md:flex"><Phone size={16} />{b.phone}</a>
          <a href="#book" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#e7b3a3] px-4 text-[15px] font-extrabold text-[#0d0b0b]">Записаться</a>
        </div>
      </div>
    </header>
  )
}

/* ---------------- hero with live 3D eye ---------------- */
const EFF = [['nat', 'Свои'], ['lam', 'Ламинирование'], ['1d', '1D классика'], ['2d', '2D объём']]
const EFF_SVC = { nat: 'Консультация мастера', lam: 'Ламинирование ресниц', '1d': 'Наращивание «Топ 1D» (классика)', '2d': 'Наращивание 2D' }
function LiteEye() {
  return (
    <svg viewBox="0 0 200 120" className="h-auto w-[78%]" aria-hidden="true">
      <path d="M10 64C50 14 150 14 190 64C150 110 50 110 10 64Z" fill="#f1e8e2" />
      <circle cx="100" cy="62" r="28" fill="#7a4a22" /><circle cx="100" cy="62" r="12" fill="#050404" /><circle cx="92" cy="54" r="4" fill="#fff" opacity=".8" />
      <path d="M10 64C50 14 150 14 190 64" fill="none" stroke="#0d0b0b" strokeWidth="5" />
      {Array.from({ length: 15 }, (_, i) => { const t = i / 14, x = 22 + t * 156, y = 64 - Math.sin(t * Math.PI) * 38; return <path key={i} d={`M${x} ${y}q${(t - 0.5) * 14} -14 ${(t - 0.5) * 22 + 4} -22`} stroke="#0d0b0b" strokeWidth="2.4" fill="none" strokeLinecap="round" /> })}
    </svg>
  )
}
function Seg({ items, value, onChange, label, small }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1 rounded-full bg-white/10 p-1">
      {items.map(([k, t]) => <button key={k} type="button" aria-pressed={value === k} onClick={() => onChange(k)} className={`${small ? 'h-9 px-3 text-[14px]' : 'h-10 px-3.5 text-[15px]'} rounded-full font-bold transition-colors ${value === k ? 'bg-[#f3ece4] text-[#0d0b0b]' : 'text-[#f3ece4]/75 hover:text-[#f3ece4]'}`}>{t}</button>)}
    </div>
  )
}
function Hero({ eff, setEff }) {
  const lite = useLite()
  const box = useRef(null)
  const inView = useInView(box, { margin: '100px' })
  const [ready, setReady] = useState(false)
  const [curl, setCurl] = useState('C')
  const [mm, setMm] = useState(10)
  const [blink, setBlink] = useState(0)
  useEffect(() => { const t = setTimeout(() => setReady(true), 200); return () => clearTimeout(t) }, [])
  const ext = eff === '1d' || eff === '2d'
  const svc = EFF_SVC[eff] + (ext ? ` · изгиб ${curl}, ${mm} мм` : '')
  return (
    <section id="top" className="relative px-4 pb-14 pt-8 md:px-8 md:pb-20 md:pt-12">
      <div aria-hidden="true" className="pointer-events-none absolute right-[-10%] top-[-10%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(231,179,163,.18),transparent)]" />
      <div className="relative mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <div className="flex flex-wrap gap-2">
            <a href="#contact" className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[14px] font-semibold"><MapPin size={15} className="text-[#e7b3a3]" />Пл. Победы · {b.addr}</a>
            <a href="#reviews" className="inline-flex items-center gap-1.5 rounded-full bg-[#f3ece4] px-3 py-1.5 text-[14px] font-bold text-[#0d0b0b]"><Star size={14} fill="#0d0b0b" strokeWidth={0} />{b.rating} · {b.marks} оценок</a>
          </div>
          <h1 className={`${SERIF} mt-7 leading-[0.86] tracking-[-0.02em]`}>
            <Blink className="text-[clamp(64px,9vw,148px)] font-[500]">Ресницы</Blink>
            <span className="block text-[clamp(40px,5.4vw,88px)] font-[400] italic text-[#e7b3a3]">и брови</span>
            <span className="mt-2 block text-[clamp(22px,2.4vw,34px)] font-[500]">у Площади Победы</span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-6 max-w-[520px] text-[18px] leading-[1.55] text-[#f3ece4]/75">
            Наращивание 1D и 2D, ламинирование, долговременная укладка бровей и курсы наращивания. {b.addr}, {b.floor}.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...SPR }} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#book" className="inline-flex h-14 items-center gap-2 rounded-full bg-[#e7b3a3] px-7 text-[17px] font-extrabold text-[#0d0b0b] transition-transform hover:-translate-y-0.5">Записаться <ArrowRight size={18} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-full border border-white/25 px-6 text-[17px] font-bold transition-colors hover:bg-white/10"><Phone size={18} />{b.phone}</a>
          </motion.div>
          <p className="mt-3 text-[15px] text-[#f3ece4]/55">До 21:00 · запись с предоплатой · Telegram, Viber</p>
        </div>

        <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[radial-gradient(120%_90%_at_50%_40%,#2a201d,#0d0b0b)]">
          <div className="absolute left-4 right-4 top-4 z-10 md:left-6 md:right-6 md:top-6">
            <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.16em] text-[#e7b3a3]">Примерьте эффект</p>
            <Seg items={EFF} value={eff} onChange={setEff} label="Эффект" />
          </div>
          <div ref={box} className="relative h-[420px] touch-pan-y sm:h-[480px] lg:h-[580px]" onClick={() => setBlink(x => x + 1)}>
            {ready && !lite && <Suspense fallback={null}><div className="absolute inset-0 cursor-pointer"><EyeScene active={inView} effect={eff} curl={curl} mm={mm} blinkReq={blink} /></div></Suspense>}
            {lite && <div className="grid h-full place-items-center"><LiteEye /></div>}
          </div>
          <div className="absolute bottom-4 left-4 right-4 z-10 md:bottom-6 md:left-6 md:right-6">
            <AnimatePresence initial={false} mode="wait">
              {ext ? (
                <motion.div key="ext" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="flex flex-wrap items-center gap-2 rounded-[22px] bg-black/50 p-2 backdrop-blur">
                  <Seg small items={[['C', 'C'], ['D', 'D'], ['L', 'L']]} value={curl} onChange={setCurl} label="Изгиб" />
                  <label className="flex min-w-[170px] flex-1 items-center gap-3 px-2 text-[14px] font-bold">
                    <span className="shrink-0 tabular-nums">{mm} мм</span>
                    <input type="range" min="8" max="13" step="1" value={mm} onChange={e => setMm(+e.target.value)} aria-label="Длина ресниц, мм" className="w-full accent-[#e7b3a3]" />
                  </label>
                </motion.div>
              ) : (
                <motion.p key="tip" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[15px] text-[#f3ece4]/70">{eff === 'lam' ? 'Ламинирование: свои ресницы, но с изгибом и тоном.' : 'Так выглядят свои ресницы. Нажмите на глаз — он моргнёт.'}</motion.p>
              )}
            </AnimatePresence>
            <div className="mt-2 flex items-center justify-between gap-2">
              <p className="text-[13px] text-[#f3ece4]/45">Схема, а не фото: итог подбирает мастер</p>
              <a href="#book" data-svc={svc} className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#f3ece4] px-4 text-[14px] font-extrabold text-[#0d0b0b]">Хочу так <ArrowRight size={15} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- scroll-opened statement ---------------- */
function Opening() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90%', 'center 45%'] })
  const inset = useTransform(scrollYProgress, [0, 1], [48, 0])
  const clip = useMotionTemplate`inset(${inset}% 0 ${inset}% 0)`
  const sp = useTransform(scrollYProgress, [0, 1], [-0.06, 0])
  const ls = useMotionTemplate`${sp}em`
  return (
    <section ref={ref} aria-label="О салоне" className="overflow-hidden px-4 py-16 md:px-8 md:py-24">
      <motion.p style={{ clipPath: clip, letterSpacing: ls }} className={`${SERIF} mx-auto max-w-[1320px] text-center text-[clamp(44px,8.4vw,150px)] font-[500] leading-[0.92]`}>
        Открытый взгляд <span className="italic text-[#e7b3a3]">без туши</span> по утрам
      </motion.p>
      <p className="mx-auto mt-6 max-w-[560px] text-center text-[17px] text-[#f3ece4]/60">Салон бровей и ресниц в цоколе на Румянцева, 1 — в нескольких минутах от метро.</p>
    </section>
  )
}

/* ---------------- services ---------------- */
const SV = [
  { t: 'Ламинирование ресниц', d: 'Свои ресницы получают изгиб и тон — без наращивания.', p: '70 BYN', eff: 'lam' },
  { t: 'Наращивание «Топ 1D» (классика)', d: 'Одна ресница на одну свою — естественный, аккуратный результат.', p: '90 BYN', eff: '1d' },
  { t: 'Наращивание 2D', d: 'Две ресницы на одну свою — плотнее и выразительнее.', p: '', eff: '2d' },
  { t: 'Долговременная укладка бровей', d: 'Волоски фиксируются в нужном направлении — брови аккуратные каждый день.', p: '60 BYN' },
  { t: 'Коррекция и окрашивание бровей', d: 'Форма и цвет под ваше лицо.', p: '' },
  { t: 'Курсы наращивания ресниц', d: 'Обучение с теорией и практикой — подробности в разделе «Обучение».', p: '' },
]
function Services({ setEff }) {
  return (
    <section id="services" className="scroll-mt-20 bg-[#f3ece4] px-4 py-20 text-[#0d0b0b] md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Lid className={`${SERIF} text-[clamp(56px,8vw,128px)] font-[500] leading-[0.85]`}>Услуги</Lid>
          <p className="max-w-[420px] text-[16px] text-[#0d0b0b]/60">Цены — с карточки салона на Яндекс Картах. Актуальный прайс уточняйте у администратора.</p>
        </div>
        <ul className="mt-10 border-t border-[#0d0b0b]/15">
          {SV.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.03} className="group grid items-center gap-3 border-b border-[#0d0b0b]/15 py-6 md:grid-cols-[60px_1fr_160px_auto] md:gap-6">
              <span className="text-[15px] font-bold text-[#0d0b0b]/40">0{i + 1}</span>
              <div>
                <h3 className={`${SERIF} text-[28px] font-[500] leading-[1.05] md:text-[36px]`}>{s.t}</h3>
                <p className="mt-1.5 text-[16px] leading-[1.5] text-[#0d0b0b]/65">{s.d}</p>
                {s.eff && <button type="button" onClick={() => { setEff(s.eff); document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' }) }} className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#a35e4b] underline underline-offset-4"><Eye size={15} />Показать на 3D-глазу</button>}
              </div>
              <span className={`${s.p ? `${SERIF} text-[30px] font-[600]` : 'text-[15px] text-[#0d0b0b]/50'} tabular-nums`}>{s.p || 'цена — уточняйте'}</span>
              <a href="#book" data-svc={s.t} className="inline-flex h-12 w-fit items-center gap-1.5 rounded-full bg-[#0d0b0b] px-5 text-[15px] font-bold text-[#f3ece4] transition-colors group-hover:bg-[#a35e4b]">Записаться <ArrowRight size={16} /></a>
            </Reveal>
          ))}
        </ul>
        <div className="mt-10 grid gap-3 md:grid-cols-2">
          {[['Анастасия', 'Наращивание ресниц'], ['Полина', 'Коррекция и окрашивание бровей']].map(([n, r], i) => (
            <Reveal key={n} delay={i * 0.06} className="flex items-center gap-4 rounded-[26px] bg-white p-5">
              <span className={`${SERIF} grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#0d0b0b] text-[30px] italic text-[#e7b3a3]`}>{n[0]}</span>
              <span className="min-w-0 flex-1"><span className="block text-[13px] font-bold uppercase tracking-[0.12em] text-[#0d0b0b]/45">Называют в отзывах</span><span className={`${SERIF} block text-[26px] font-[500] leading-tight`}>{n}</span><span className="block text-[15px] text-[#0d0b0b]/60">{r}</span></span>
              <a href="#book" data-svc={r + ' · мастер ' + n} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0d0b0b] text-white" aria-label={'Записаться к мастеру ' + n}><ArrowRight size={18} /></a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- useful: lamination or extension? ---------------- */
const QS = [
  { q: 'Какой результат хочется?', a: [['Свои ресницы, только ухоженнее', { lam: 2 }], ['Заметно, но естественно', { '1d': 2 }], ['Выразительно и плотнее', { '2d': 2 }]] },
  { q: 'Какие у вас свои ресницы?', a: [['Длинные, но прямые', { lam: 1 }], ['Короткие или редкие', { '1d': 1, '2d': 1 }], ['Не знаю — пусть посмотрит мастер', {}]] },
  { q: 'Как часто готовы приходить?', a: [['Пореже, раз в несколько недель', { lam: 1 }], ['Готова к регулярным коррекциям', { '1d': 1, '2d': 1 }]] },
]
const RES = {
  lam: { t: 'Ламинирование ресниц', d: 'Подходит, если свои ресницы есть и хочется изгиба и тона без наращивания. Ничего лишнего на ресницах.' },
  '1d': { t: 'Наращивание «Топ 1D»', d: 'Классика: одна ресница на одну свою. Глаза заметнее, но выглядит естественно — хороший первый опыт.' },
  '2d': { t: 'Наращивание 2D', d: 'Две ресницы на одну свою — больше плотности и выразительности. Гостьи в отзывах после 2D возвращаются снова.' },
}
function Match({ setEff }) {
  const [ans, setAns] = useState([])
  const score = { lam: 0, '1d': 0, '2d': 0 }
  ans.forEach((a, i) => { if (a != null) Object.entries(QS[i].a[a][1]).forEach(([k, v]) => { score[k] += v }) })
  const done = ans.filter(a => a != null).length === QS.length
  const best = Object.entries(score).sort((x, y) => y[1] - x[1])[0][0]
  const r = RES[best]
  return (
    <section id="match" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[14px] font-bold uppercase tracking-[0.16em] text-[#e7b3a3]">Полезное · 3 вопроса</p>
        <Lid className={`${SERIF} mt-3 max-w-[960px] text-[clamp(44px,6.4vw,104px)] font-[500] leading-[0.9]`}>Ламинирование <span className="italic text-[#e7b3a3]">или</span> наращивание?</Lid>
        <p className="mt-5 max-w-[620px] text-[17px] leading-[1.55] text-[#f3ece4]/70">Ответьте на три вопроса — подскажем, с чего начать, и покажем эффект на 3D-глазу. Окончательно процедуру подберёт мастер.</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <div className="space-y-3">
            {QS.map((q, i) => (
              <fieldset key={q.q} className="rounded-[28px] border border-white/10 bg-white/[.03] p-5 md:p-6">
                <legend className="sr-only">{q.q}</legend>
                <p className="flex items-center gap-3 text-[19px] font-bold"><span className={`${SERIF} grid h-9 w-9 place-items-center rounded-full bg-[#e7b3a3] text-[18px] text-[#0d0b0b]`}>{i + 1}</span>{q.q}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {q.a.map(([t], k) => <button key={t} type="button" aria-pressed={ans[i] === k} onClick={() => setAns(p => { const n = [...p]; n[i] = k; return n })} className={`min-h-[48px] rounded-full border px-4 py-2 text-left text-[16px] font-semibold transition-colors ${ans[i] === k ? 'border-[#f3ece4] bg-[#f3ece4] text-[#0d0b0b]' : 'border-white/20 hover:border-white/50'}`}>{t}</button>)}
                </div>
              </fieldset>
            ))}
          </div>
          <div className="flex flex-col rounded-[32px] bg-[#e7b3a3] p-7 text-[#0d0b0b] md:p-9 lg:sticky lg:top-24 lg:self-start">
            <p className="text-[14px] font-bold uppercase tracking-[0.14em] text-[#0d0b0b]/60">{done ? 'Начните с' : `Ответов: ${ans.filter(a => a != null).length} из 3`}</p>
            <AnimatePresence mode="wait">
              <motion.div key={done ? best : 'wait'} initial={{ clipPath: 'inset(50% 0 50% 0)' }} animate={{ clipPath: 'inset(0% 0 0% 0)' }} exit={{ clipPath: 'inset(50% 0 50% 0)' }} transition={{ duration: 0.45, ease: [0.7, 0, 0.2, 1] }}>
                <h3 className={`${SERIF} mt-3 text-[clamp(36px,3.8vw,56px)] font-[500] leading-[0.95]`}>{done ? r.t : 'Ваш эффект'}</h3>
                <p className="mt-4 text-[17px] leading-[1.55] text-[#0d0b0b]/75">{done ? r.d : 'Выберите ответы слева — результат появится здесь.'}</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 grid gap-2 sm:grid-cols-2">
              <button type="button" disabled={!done} onClick={() => { setEff(best); document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' }) }} className="flex h-14 items-center justify-center gap-2 rounded-full border-2 border-[#0d0b0b] text-[16px] font-bold disabled:opacity-40"><Eye size={18} />На 3D-глазу</button>
              <a href="#book" data-svc={done ? RES[best].t : undefined} aria-disabled={!done} className={`flex h-14 items-center justify-center gap-2 rounded-full bg-[#0d0b0b] text-[16px] font-bold text-[#f3ece4] ${done ? '' : 'pointer-events-none opacity-40'}`}>Записаться <ArrowRight size={18} /></a>
            </div>
            {done && <button type="button" onClick={() => setAns([])} className="mt-4 w-fit text-[14px] font-bold underline underline-offset-4">Пройти заново</button>}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- school ---------------- */
function School() {
  return (
    <section id="school" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-5 overflow-hidden rounded-[40px] bg-[#1b1514] p-7 md:grid-cols-[1.2fr_1fr] md:p-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-[14px] font-bold"><GraduationCap size={16} className="text-[#e7b3a3]" />Обучение</span>
          <Lid className={`${SERIF} mt-5 text-[clamp(44px,5.6vw,92px)] font-[500] leading-[0.9]`}>Научиться <span className="italic text-[#e7b3a3]">наращивать</span></Lid>
          <p className="mt-5 max-w-[540px] text-[17px] leading-[1.55] text-[#f3ece4]/70">В Black Eyes проходят курсы наращивания ресниц. Программу, даты и формат расскажет администратор — оставьте заявку, и вам перезвонят.</p>
          <a href="#book" data-svc="Курс наращивания ресниц" className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-[#f3ece4] px-7 text-[17px] font-extrabold text-[#0d0b0b]">Записаться на курс <ArrowRight size={18} /></a>
        </div>
        <Reveal className="flex flex-col justify-between rounded-[28px] border border-white/10 p-6 md:p-8">
          <p className="text-[14px] font-bold uppercase tracking-[0.14em] text-[#f3ece4]/50">Из отзыва ученицы · 01.2025</p>
          <p className={`${SERIF} mt-4 text-[clamp(28px,2.6vw,40px)] font-[500] italic leading-[1.1]`}>Курс «классика + 2D»: понятная теория и насыщенная практика.</p>
          <p className="mt-6 text-[15px] text-[#f3ece4]/50">Пересказ отзыва на Яндекс Картах</p>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const STEPS = [
  ['Выбираете', 'Процедуру и удобное время — на сайте, в Telegram, Viber или по телефону.'],
  ['Подтверждаете', 'По правилам салона запись — с предоплатой. Детали подскажет администратор.'],
  ['Приходите', `${b.addr}, ${b.floor} — ${b.metro}.`],
  ['Смотрите', 'Мастер покажет результат и расскажет, как ухаживать и когда прийти снова.'],
]
function How() {
  return (
    <section id="how" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[14px] font-bold uppercase tracking-[0.16em] text-[#e7b3a3]">Как это работает</p>
        <ol className="mt-6 grid gap-3 md:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.08} className="rounded-[28px] border border-white/10 p-6">
              <span className={`${SERIF} text-[54px] italic leading-none text-[#e7b3a3]`}>{i + 1}</span>
              <h3 className={`${SERIF} mt-4 text-[30px] font-[500]`}>{t}</h3>
              <p className="mt-2 text-[16px] leading-[1.5] text-[#f3ece4]/65">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- telegram bot ---------------- */
const MSGS = [
  { me: false, t: 'Здравствуйте! Это Black Eyes. Что записать?', btn: ['Ресницы', 'Брови', 'Курс'] },
  { me: true, t: 'Ресницы · 2D' },
  { me: false, t: 'Свободно в четверг:', btn: ['12:00', '17:30'] },
  { me: true, t: '17:30' },
  { me: false, t: 'Записала! Напомню за 2 часа.' },
]
function Bot() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  return (
    <section ref={ref} id="bot" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 rounded-[40px] bg-[#f3ece4] p-7 text-[#0d0b0b] md:grid-cols-[1.1fr_1fr] md:p-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0d0b0b] px-3 py-1.5 text-[14px] font-bold text-[#f3ece4]"><TG width={16} height={16} />Telegram</span>
          <h2 className={`${SERIF} mt-5 text-[clamp(40px,5vw,80px)] font-[500] leading-[0.92]`}>Запись через <span className="italic">Telegram-бот</span></h2>
          <p className="mt-4 max-w-[520px] text-[18px] leading-[1.55] text-[#0d0b0b]/75">Запись в 3 касания: процедура, день, время. Бот напомнит за 2 часа, а салон сразу получит запись в Telegram.</p>
          <ul className="mt-6 grid gap-2 text-[16px] font-medium">
            {[[Check, 'Без звонков и ожидания ответа'], [Bell, 'Напоминание за 2 часа до визита'], [Send, 'Запись сразу у владельца в Telegram']].map(([I, t]) => <li key={t} className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#0d0b0b] text-[#e7b3a3]"><I size={16} /></span>{t}</li>)}
          </ul>
          <a href={BOT} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-[#0d0b0b] px-7 text-[17px] font-bold text-[#f3ece4] transition-colors hover:bg-[#a35e4b]">Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="mx-auto w-full max-w-[360px] rounded-[36px] bg-[#0d0b0b] p-3">
          <div className="rounded-[28px] bg-[#1b1514] p-4 text-[#f3ece4]">
            <div className="flex items-center gap-3 border-b border-white/10 pb-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0d0b0b]"><Mark size={18} /></span>
              <span><span className="block text-[15px] font-bold">Black Eyes · запись</span><span className="block text-[13px] text-white/45">бот</span></span>
            </div>
            <div className="mt-4 min-h-[290px] space-y-2.5">
              {MSGS.map((m, k) => (
                <motion.div key={k} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + k * 0.55, ...SPR }} className={m.me ? 'flex justify-end' : ''}>
                  <div className={`max-w-[85%] rounded-[18px] px-3.5 py-2 text-[15px] ${m.me ? 'rounded-br-[6px] bg-[#e7b3a3] text-[#0d0b0b]' : 'rounded-bl-[6px] bg-white/10'}`}>{m.t}</div>
                  {m.btn && <div className="mt-1.5 flex flex-wrap gap-1.5">{m.btn.map(x => <span key={x} className="rounded-[10px] border border-white/15 px-3 py-1.5 text-[14px] font-medium">{x}</span>)}</div>}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- reviews ---------------- */
function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-4 md:grid-cols-[1.1fr_1fr_1fr]">
        <Reveal className="rounded-[32px] bg-[#e7b3a3] p-7 text-[#0d0b0b] md:row-span-2 md:p-9">
          <p className="text-[16px] font-bold text-[#0d0b0b]/65">Яндекс Карты</p>
          <p className={`${SERIF} mt-3 text-[clamp(110px,14vw,200px)] font-[500] leading-[0.8]`}>{b.rating}</p>
          <div className="mt-4 flex gap-1">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={26} fill="#0d0b0b" strokeWidth={0} />)}</div>
          <p className="mt-6 text-[20px] font-bold">{b.marks} оценок · {b.rev} отзыва</p>
          <a href={`https://yandex.by/maps/org/black_eyes/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-[#0d0b0b] px-5 text-[15px] font-bold text-[#f3ece4]">Читать отзывы <ArrowUpRight size={16} /></a>
        </Reveal>
        {[
          ['«Буду ходить только в Black Eyes»', 'После первого визита на наращивание 2D · 05.2025'],
          ['Мастеров называют по имени', 'Анастасия — наращивание ресниц, Полина — коррекция и окрашивание бровей'],
          ['Курс «классика + 2D»', 'Понятная теория и насыщенная практика · 01.2025'],
          ['Можно с собакой', 'В салон пускают с собаками до 35 см — удобно, если не с кем оставить'],
        ].map(([t, d], k) => (
          <Reveal key={t} delay={k * 0.05} className="rounded-[32px] border border-white/10 p-6 md:p-7">
            <p className={`${SERIF} text-[clamp(26px,2.4vw,34px)] font-[500] leading-[1.08]`}>{t}</p>
            <p className="mt-3 text-[16px] leading-[1.5] text-[#f3ece4]/65">{d}</p>
          </Reveal>
        ))}
      </div>
      <p className="mx-auto mt-4 max-w-[1320px] text-[14px] text-[#f3ece4]/45">Пересказ отзывов и данных карточки на Яндекс Картах.</p>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
const FAQ = [
  ['Нужна ли предоплата?', 'Да, по правилам салона запись подтверждается предоплатой. Сумму и способ оплаты подскажет администратор при записи.'],
  ['Можно прийти с собакой?', 'Да, в салон можно с собакой ростом до 35 см.'],
  ['Как подготовиться к наращиванию или ламинированию?', 'Приходите без туши на ресницах. Если носите контактные линзы — возьмите футляр, перед процедурой их лучше снять.'],
  ['Что выбрать: ламинирование или наращивание?', 'Пройдите подбор из трёх вопросов на этой странице — а окончательно процедуру подберёт мастер, посмотрев на ваши ресницы.'],
  ['Сколько держится результат?', 'Зависит от ваших ресниц, процедуры и ухода. Мастер подскажет, когда прийти на коррекцию или повторную процедуру.'],
  ['Как попасть на курсы?', 'Оставьте заявку с пометкой «курс» или напишите в Telegram — администратор расскажет программу, даты и формат.'],
]
function FaqItem({ q, a, open, onClick, id }) {
  return (
    <div className={`rounded-[22px] border transition-colors ${open ? 'border-[#0d0b0b]/20 bg-white' : 'border-[#0d0b0b]/10'}`}>
      <h3>
        <button type="button" onClick={onClick} aria-expanded={open} aria-controls={id} className="flex w-full items-center justify-between gap-4 p-5 text-left text-[18px] font-bold md:px-6">
          {q}<motion.span animate={{ rotate: open ? 45 : 0 }} transition={SPR} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${open ? 'bg-[#0d0b0b] text-[#e7b3a3]' : 'bg-[#0d0b0b]/5'}`}><Plus size={18} /></motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden"><p className="px-5 pb-5 text-[16px] leading-[1.55] text-[#0d0b0b]/70 md:px-6">{a}</p></motion.div>}
      </AnimatePresence>
    </div>
  )
}
function Faq() {
  const [o, setO] = useState(0)
  return (
    <section id="faq" className="scroll-mt-20 bg-[#f3ece4] px-4 py-20 text-[#0d0b0b] md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-8 lg:grid-cols-[400px_1fr]">
        <div>
          <Lid className={`${SERIF} text-[clamp(52px,6vw,88px)] font-[500] leading-[0.9]`}>Вопросы</Lid>
          <p className="mt-4 text-[17px] text-[#0d0b0b]/70">Не нашли ответ? <a className="font-bold text-[#a35e4b]" href={'tel:' + tel(b.phone)}>{b.phone}</a></p>
        </div>
        <div className="space-y-2">{FAQ.map(([q, a], k) => <FaqItem key={q} id={'bfaq' + k} q={q} a={a} open={o === k} onClick={() => setO(o === k ? -1 : k)} />)}</div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const QUICK = ['Ламинирование ресниц', 'Наращивание «Топ 1D» (классика)', 'Наращивание 2D', 'Долговременная укладка бровей', 'Коррекция и окрашивание бровей', 'Курс наращивания ресниц']
const PARTS = ['Утро', 'День', 'Вечер']
const DAYN = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
function days() { const out = [], d = new Date(); for (let i = 0; i < 7; i++) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i); out.push({ k: x.toDateString(), top: i === 0 ? 'Сегодня' : i === 1 ? 'Завтра' : DAYN[x.getDay()], num: x.getDate() + '.' + String(x.getMonth() + 1).padStart(2, '0') }) } return out }
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0)
  const [day, setDay] = useState('')
  const [part, setPart] = useState('')
  const [err, setErr] = useState('')
  const nameRef = useRef(null)
  const D = useRef(days()).current
  useEffect(() => { if (step === 2) nameRef.current?.focus() }, [step])
  useEffect(() => { if (bk.s.svc && !bk.s.sent) setStep(0) }, [bk.s.svc])
  const next = e => {
    e.preventDefault()
    if (step === 0) { if (!bk.s.svc) return setErr('Выберите процедуру'); setErr(''); return setStep(1) }
    if (step === 1) { if (!day || !part) return setErr('Выберите день и время суток'); setErr(''); return setStep(2) }
    bk.submit()
  }
  const chip = on => `min-h-[48px] rounded-full border px-4 py-2 text-left text-[16px] font-bold transition-colors ${on ? 'border-[#0d0b0b] bg-[#0d0b0b] text-[#f3ece4]' : 'border-[#0d0b0b]/15 hover:border-[#0d0b0b]/40'}`
  const dLabel = D.find(x => x.k === day)
  return (
    <section id="book" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col">
          <Lid className={`${SERIF} text-[clamp(56px,7vw,112px)] font-[500] leading-[0.86]`}>Запись</Lid>
          <p className="mt-5 max-w-[440px] text-[17px] leading-[1.55] text-[#f3ece4]/70">Три шага — и администратор свяжется, чтобы подтвердить время и предоплату. Или напишите в мессенджер.</p>
          <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto">
            <a href={'tel:' + tel(b.phone)} className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-white/25 px-5 text-[16px] font-bold"><Phone size={17} />{b.phone}</a>
            {SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-[52px] w-[52px] place-items-center rounded-full border border-white/25 hover:bg-white/10"><s.Icon width={20} height={20} /></a>)}
          </div>
        </div>
        <div className="rounded-[36px] bg-[#f3ece4] p-6 text-[#0d0b0b] md:p-9">
          {bk.s.sent ? (
            <div role="status" className="flex min-h-[360px] flex-col items-start justify-center">
              <CheckDraw className="text-[#a35e4b]" />
              <h3 className={`${SERIF} mt-5 text-[44px] font-[500]`}>Заявка принята</h3>
              <p className="mt-3 max-w-[440px] text-[17px] text-[#0d0b0b]/70">Администратор свяжется, подтвердит время и предоплату. В готовом сайте заявка сразу придёт в Telegram салона.</p>
              <button type="button" onClick={() => { bk.reset(); setDay(''); setPart(''); setStep(0) }} className="mt-6 text-[15px] font-bold text-[#a35e4b] underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex items-center justify-between"><h3 className="text-[22px] font-extrabold">{['Что делаем?', 'Когда удобно?', 'Как с вами связаться?'][step]}</h3><span className="text-[15px] text-[#0d0b0b]/50">Шаг {step + 1} из 3</span></div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">{[0, 1, 2].map(k => <span key={k} className="h-1.5 overflow-hidden rounded-full bg-[#0d0b0b]/10"><motion.span className="block h-full bg-[#a35e4b]" animate={{ width: step >= k ? '100%' : '0%' }} /></span>)}</div>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }} className="mt-6 min-h-[210px]">
                  {step === 0 && <fieldset><legend className="sr-only">Процедура</legend>
                    <div className="flex flex-wrap gap-2">{QUICK.map(q => <button key={q} type="button" aria-pressed={bk.s.svc === q} onClick={() => { bk.upd('svc', q); setErr('') }} className={chip(bk.s.svc === q)}>{q}</button>)}</div>
                    {bk.s.svc && !QUICK.includes(bk.s.svc) && <p className="mt-4 rounded-[14px] bg-white p-3 text-[15px]"><b>Выбрано:</b> {bk.s.svc}</p>}
                  </fieldset>}
                  {step === 1 && <div className="space-y-5">
                    <fieldset><legend className="text-[15px] font-semibold text-[#0d0b0b]/60">День</legend>
                      <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-7">{D.map(x => <button key={x.k} type="button" aria-pressed={day === x.k} onClick={() => { setDay(x.k); setErr('') }} className={`flex h-16 flex-col items-center justify-center rounded-[16px] border text-[14px] font-bold ${day === x.k ? 'border-[#0d0b0b] bg-[#0d0b0b] text-[#f3ece4]' : 'border-[#0d0b0b]/15'}`}><span>{x.top}</span><span className="text-[13px] opacity-60">{x.num}</span></button>)}</div>
                    </fieldset>
                    <fieldset><legend className="text-[15px] font-semibold text-[#0d0b0b]/60">Время суток</legend>
                      <div className="mt-2 flex flex-wrap gap-2">{PARTS.map(p => <button key={p} type="button" aria-pressed={part === p} onClick={() => { setPart(p); setErr('') }} className={chip(part === p)}>{p}</button>)}</div>
                    </fieldset>
                  </div>}
                  {step === 2 && <div className="space-y-4">
                    <label className="block"><span className="text-[15px] font-semibold">Имя</span>
                      <input ref={nameRef} value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className="mt-1.5 h-14 w-full rounded-[16px] border-2 border-[#0d0b0b]/15 bg-white px-4 text-[17px] outline-none focus:border-[#a35e4b]" /></label>
                    <label className="block"><span className="text-[15px] font-semibold">Телефон *</span>
                      <input value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby="b-perr"
                        className={`mt-1.5 h-14 w-full rounded-[16px] border-2 bg-white px-4 text-[17px] outline-none focus:border-[#a35e4b] ${bk.s.err ? 'border-[#c0392b]' : 'border-[#0d0b0b]/15'}`} /></label>
                    {bk.s.err && <p id="b-perr" className="text-[15px] font-semibold text-[#c0392b]">Проверьте номер: нужно 12 цифр с кодом +375.</p>}
                    <p className="text-[14px] text-[#0d0b0b]/55">{bk.s.svc} · {dLabel ? `${dLabel.top} ${dLabel.num}` : ''}, {part.toLowerCase()}</p>
                  </div>}
                </motion.div>
              </AnimatePresence>
              {err && <p role="alert" className="text-[15px] font-semibold text-[#c0392b]">{err}</p>}
              <div className="mt-6 flex items-center justify-between gap-3">
                {step ? <button type="button" onClick={() => setStep(step - 1)} className="h-12 px-2 text-[15px] font-bold">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-14 items-center gap-2 rounded-full bg-[#0d0b0b] px-6 text-[17px] font-bold text-[#f3ece4] disabled:opacity-60">{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Отправить'} <ArrowRight size={18} /></button>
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
      <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-[440px_1fr]">
        <div className="rounded-[32px] border border-white/10 bg-[#1b1514] p-7 md:p-9">
          <h2 className={`${SERIF} text-[clamp(44px,4.6vw,68px)] font-[500] leading-[0.9]`}>Контакты</h2>
          <dl className="mt-7 space-y-5 text-[17px]">
            <div><dt className="text-[14px] font-semibold text-[#f3ece4]/50">Адрес</dt><dd className="mt-1 font-bold">{b.city}, {b.addr}, {b.floor}</dd><dd className="text-[15px] text-[#f3ece4]/60">{b.metro}</dd></div>
            <div><dt className="text-[14px] font-semibold text-[#f3ece4]/50">Телефоны</dt>
              <dd className="mt-1"><a href={'tel:' + tel(b.phone)} className="text-[24px] font-extrabold text-[#e7b3a3]">{b.phone}</a></dd>
              <dd className="mt-1"><a href={'tel:' + tel(b.phone2)} className="text-[18px] font-bold">{b.phone2}</a> <span className="text-[15px] text-[#f3ece4]/55">· Viber</span></dd></div>
            <div><dt className="flex items-center gap-1.5 text-[14px] font-semibold text-[#f3ece4]/50"><Clock size={14} />Часы работы</dt><dd className="mt-1">До 21:00 — точный график уточняйте</dd></div>
            <div><dt className="flex items-center gap-1.5 text-[14px] font-semibold text-[#f3ece4]/50"><Dog size={14} />С питомцем</dt><dd className="mt-1">Можно с собакой до 35 см</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">{SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-12 w-12 place-items-center rounded-full bg-[#f3ece4] text-[#0d0b0b] transition-colors hover:bg-[#e7b3a3]"><s.Icon width={20} height={20} /></a>)}</div>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href="#book" className="inline-flex h-12 items-center gap-1.5 rounded-full bg-[#e7b3a3] px-5 text-[15px] font-extrabold text-[#0d0b0b]">Записаться <ArrowRight size={16} /></a>
            <a href={`https://yandex.by/maps/?rtext=~${encodeURIComponent('Минск, ' + b.addr)}`} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-full border border-white/20 px-5 text-[15px] font-bold">Маршрут <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[32px] md:h-auto md:min-h-[500px]"><MapFrame oid={b.oid} dark /></div>
      </div>
    </section>
  )
}

function App() {
  useSmooth()
  const [eff, setEff] = useState('1d')
  const active = useSpy(['services', 'match', 'school', 'how', 'bot', 'reviews', 'faq', 'book', 'contact'])
  return (
    <MotionConfig reducedMotion="user">
      <div className={`relative overflow-x-clip ${SANS}`} style={{ background: INK, color: BONE }}>
        <Ribbon name={b.name} bg={ROSE} fg={INK} />
        <Header active={active} />
        <main>
          <Hero eff={eff} setEff={setEff} />
          <Opening />
          <Services setEff={setEff} />
          <Match setEff={setEff} />
          <School />
          <How />
          <Bot />
          <Reviews />
          <Faq />
          <Book />
          <Contact />
        </main>
        <footer className="px-4 pb-10 md:px-8">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-[15px] text-[#f3ece4]/60">
            <span>© 2026 Black Eyes · Концепт сайта — Артём</span>
            <span>{b.city}, {b.addr} · <a href={'tel:' + tel(b.phone)}>{b.phone}</a></span>
          </div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#0d0b0b]/95 backdrop-blur border-t border-white/10" callCls="rounded-full border border-white/30 text-[16px] text-[#f3ece4]" bookCls="rounded-full bg-[#e7b3a3] text-[#0d0b0b] text-[16px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
