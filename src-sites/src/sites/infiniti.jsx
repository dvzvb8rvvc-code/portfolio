import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useInView, AnimatePresence, MotionConfig } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, MapPin, Clock, Star, Plus, Minus, Scissors, Sparkles, Hand, Baby, UserPlus, X, Users, Send, Bell, MessageCircle, Heart, Smile, Wind } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, LineReveal, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, IG } from '../lib/kit'

const LoopScene = lazy(() => import('./infiniti3d'))

const b = {
  name: 'Инфинити', slug: 'infiniti', addr: 'просп. Рокоссовского, 113', room: 'помещение 5н', district: 'Шабаны', city: 'Минск',
  phone: '+375 33 366-40-45', ig: 'https://instagram.com/salon2723', igName: '@salon2723', rating: '4,8', marks: 142, rev: 40, oid: '1009233005',
}
const BG = '#fbf6ef', INK = '#2a1638', MUTED = 'rgba(42,22,56,.66)', LINE = 'rgba(42,22,56,.12)', LIL = '#a88bff', PEACH = '#ff9f7a', MINT = '#4fd1a5', PLUM = '#6b3fa0'
const DISP = "font-['Montserrat_Alternates',sans-serif]", BODY = "font-['Manrope',sans-serif]"
const YREV = `https://yandex.by/maps/org/infiniti/${b.oid}/reviews/`
const go = id => { const el = document.querySelector(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { offset: -72 }) : el.scrollIntoView({ behavior: 'smooth' }) }
const pick = svc => { window.dispatchEvent(new CustomEvent('in-pick', { detail: { svc } })); go('#book') }
const Eyebrow = ({ children, c = PLUM }) => <p className="text-[14px] font-bold uppercase tracking-[.18em]" style={{ color: c }}>{children}</p>
const H2 = ({ children, className = '' }) => <h2 className={`${DISP} text-[clamp(30px,4.4vw,60px)] font-bold leading-[1.04] tracking-[-0.03em] ${className}`}>{children}</h2>

/* ---------------- services data ---------------- */
const CATS = [
  { k: 'hair', t: 'Волосы', I: Scissors, c: PEACH, s: [
    ['Женская стрижка', 'Аккуратно и быстро — так пишут в отзывах.', '7–15 BYN по данным карточки'],
    ['Мужская стрижка', 'Классика и современные формы.', 'от 7 BYN по данным карточки'],
    ['Детская стрижка', 'Спокойно подстрижём даже неусидчивого ребёнка.', 'цена — уточняйте'],
    ['Окрашивание', 'Тон, оттенок, освежить цвет — обсудим с мастером.', 'цена — после консультации'],
    ['Кератин', 'Гладкость и блеск. Подходит ли вам — подскажет мастер.', 'цена — от длины волос'],
    ['Укладка', 'На праздник или на каждый день.', 'цена — уточняйте'],
  ] },
  { k: 'nails', t: 'Ногти', I: Hand, c: LIL, s: [
    ['Маникюр', 'Ухоженные руки и покрытие на выбор.', 'цена — уточняйте'],
    ['Педикюр', 'Уход за стопами и покрытие.', 'цена — уточняйте'],
    ['Наращивание ногтей', 'Нужная длина и форма.', 'цена — уточняйте'],
  ] },
  { k: 'care', t: 'Косметология', I: Sparkles, c: MINT, s: [
    ['Косметология', 'Уход за кожей лица. Какие процедуры доступны — расскажем по телефону.', 'цена — уточняйте'],
  ] },
]
const ALL = CATS.flatMap(c => c.s.map(s => s[0]))

/* ---------------- hero ---------------- */
const WORDS = ['стрижка', 'маникюр', 'окрашивание', 'педикюр', 'кератин', 'укладка']
function Rotator() {
  const [i, setI] = useState(0)
  useEffect(() => { const id = setInterval(() => setI(v => (v + 1) % WORDS.length), 2200); return () => clearInterval(id) }, [])
  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={WORDS[i]} initial={{ y: '100%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }} className="col-start-1 row-start-1 whitespace-nowrap" style={{ color: PLUM }}>{WORDS[i]}</motion.span>
      </AnimatePresence>
    </span>
  )
}
function LiteLoop() {
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
      <defs><linearGradient id="in-g" x1="0" x2="1"><stop offset="0" stopColor={PEACH} /><stop offset=".5" stopColor={LIL} /><stop offset="1" stopColor={MINT} /></linearGradient></defs>
      <path d="M200 110 C 150 30, 40 30, 40 110 S 150 190, 200 110 S 360 30, 360 110 S 250 190, 200 110Z" fill="none" stroke="url(#in-g)" strokeWidth="26" strokeLinecap="round" />
    </svg>
  )
}
function Hero({ lite }) {
  const ref = useRef(null), near = useInView(ref, { margin: '200px 0px' })
  return (
    <section ref={ref} id="top" className="relative overflow-hidden px-5 pb-16 pt-10 md:px-10 md:pb-24 md:pt-16">
      <div aria-hidden="true" className="absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full opacity-60 blur-[90px]" style={{ background: `radial-gradient(circle, ${LIL}66, transparent 65%)` }} />
      <div aria-hidden="true" className="absolute -bottom-40 left-[30%] h-[460px] w-[460px] rounded-full opacity-50 blur-[90px]" style={{ background: `radial-gradient(circle, ${PEACH}55, transparent 65%)` }} />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-8 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <p className="inline-flex flex-wrap items-center gap-2 rounded-full border bg-white/70 px-4 py-2 text-[15px] font-semibold backdrop-blur" style={{ borderColor: LINE }}>
            <MapPin size={16} style={{ color: PLUM }} />{b.district} · {b.addr} · ост. «Кинотеатр Салют»
          </p>
          <h1 className={`${DISP} mt-6 text-[clamp(38px,5.6vw,80px)] font-bold leading-[1.02] tracking-[-0.04em]`}>
            <LineReveal delay={0.05}>Салон красоты</LineReveal>
            <LineReveal delay={0.12}>на Шабанах</LineReveal>
          </h1>
          <p className={`${DISP} mt-4 text-[clamp(24px,2.6vw,36px)] font-semibold tracking-[-0.02em]`}>Сегодня — <Rotator /></p>
          <p className="mt-5 max-w-[520px] text-[19px] leading-relaxed" style={{ color: MUTED }}>Стрижки взрослым и детям, окрашивание, кератин, маникюр, педикюр и косметология — в одном месте, рядом с домом.</p>
          <a href={YREV} target="_blank" rel="noopener" className="mt-6 inline-flex flex-wrap items-center gap-2 text-[17px] font-bold hover:underline">
            <span className="flex gap-0.5" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={17} fill={PEACH} stroke={PEACH} />)}</span>{b.rating} · {b.marks} оценки · {b.rev} отзывов на Яндекс Картах
          </a>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#book" className="inline-flex h-16 items-center justify-center gap-2 rounded-full px-8 text-[19px] font-bold text-white shadow-[0_18px_40px_-18px_rgba(107,63,160,.9)] hover:brightness-110" style={{ background: INK }}>Записаться <ArrowRight size={20} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-16 items-center justify-center gap-3 rounded-full border bg-white/60 px-7 text-[19px] font-bold hover:bg-white" style={{ borderColor: 'rgba(42,22,56,.2)' }}><Phone size={20} />{b.phone}</a>
          </div>
          <a href="#family" className="mt-5 inline-flex items-center gap-2 text-[16px] font-bold underline decoration-2 underline-offset-4" style={{ textDecorationColor: LIL }}><Users size={18} />Записать всю семью одной заявкой</a>
        </div>
        <div className="relative h-[300px] sm:h-[400px] lg:h-[560px]">
          <div aria-hidden="true" className="absolute inset-[6%] rounded-[48px] border bg-white/50 backdrop-blur-sm" style={{ borderColor: LINE }} />
          <div className="absolute inset-0">{lite ? <div className="grid h-full place-items-center p-10"><LiteLoop /></div> : near && <Suspense fallback={<div className="grid h-full place-items-center p-10"><LiteLoop /></div>}><LoopScene active={near} /></Suspense>}</div>
          {CATS.map((c, i) => (
            <motion.span key={c.k} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 + i * 0.15, type: 'spring', stiffness: 260, damping: 18 }}
              className={`absolute flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[15px] font-bold shadow-[0_12px_30px_-14px_rgba(42,22,56,.4)] ${['left-[4%] top-[12%]', 'right-[4%] top-[42%]', 'bottom-[10%] left-[14%]'][i]}`} style={{ rotate: [-6, 5, -3][i] }}>
              <span className="h-3 w-3 rounded-full" style={{ background: c.c }} />{c.t}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
function Services() {
  const [i, setI] = useState(0)
  const cat = CATS[i]
  return (
    <section id="services" className="px-5 py-24 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Услуги</Eyebrow>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
          <H2>Что делаем</H2>
          <div role="tablist" aria-label="Категории" className="flex gap-1 rounded-full border bg-white p-1.5" style={{ borderColor: LINE }}>
            {CATS.map((c, k) => (
              <button key={c.k} type="button" role="tab" aria-selected={k === i} onClick={() => setI(k)} className={`relative flex h-12 items-center gap-2 rounded-full px-4 text-[16px] font-bold md:px-5 ${k === i ? 'text-white' : ''}`} style={k === i ? undefined : { color: MUTED }}>
                {k === i && <motion.span layoutId="in-tab" className="absolute inset-0 rounded-full" style={{ background: INK }} transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <c.I size={18} className="relative" /><span className="relative">{c.t}</span>
              </button>
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={cat.k} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }} className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cat.s.map(([t, d, p], n) => (
              <div key={t} className="group relative flex flex-col overflow-hidden rounded-[28px] border bg-white p-7 transition-transform hover:-translate-y-1" style={{ borderColor: LINE }}>
                <span aria-hidden="true" className="absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-30 transition-transform group-hover:scale-125" style={{ background: cat.c }} />
                <h3 className={`${DISP} relative text-[23px] font-bold tracking-[-0.02em]`}>{t}</h3>
                <p className="relative mt-2 flex-1 text-[17px] leading-relaxed" style={{ color: MUTED }}>{d}</p>
                <p className="relative mt-5 text-[15px] font-semibold" style={{ color: n < 2 && cat.k === 'hair' ? PLUM : MUTED }}>{p}</p>
                <button type="button" onClick={() => pick(t)} className="relative mt-5 inline-flex h-12 items-center justify-center gap-1.5 rounded-full border text-[16px] font-bold transition-colors hover:bg-[#2a1638] hover:text-white" style={{ borderColor: 'rgba(42,22,56,.22)' }}>Записаться</button>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
        <p className="mt-6 text-[15px]" style={{ color: MUTED }}>Цены указаны по данным карточки на Яндекс Картах и могут меняться — точную стоимость уточняйте при записи.</p>
      </div>
    </section>
  )
}

/* ---------------- family booking (value feature) ---------------- */
const WHO = [['Я', Heart], ['Ребёнок', Baby], ['Муж / партнёр', Smile], ['Мама / папа', Users], ['Подруга', Sparkles]]
const DEF = { 'Я': 'Женская стрижка', 'Ребёнок': 'Детская стрижка', 'Муж / партнёр': 'Мужская стрижка', 'Мама / папа': 'Окрашивание', 'Подруга': 'Маникюр' }
const COLORS = [PEACH, LIL, MINT, '#ffd166', '#7cc6ff']
function Person({ p, i, n, onChange, onRemove }) {
  return (
    <motion.li layout initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, x: -30 }} transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      className="rounded-[24px] border bg-white p-5" style={{ borderColor: LINE }}>
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-3 text-[17px] font-bold"><span className="grid h-9 w-9 place-items-center rounded-full text-[15px] font-bold" style={{ background: COLORS[i % 5] }}>{i + 1}</span>Гость {i + 1}</span>
        {n > 1 && <button type="button" onClick={onRemove} aria-label={`Убрать гостя ${i + 1}`} className="grid h-10 w-10 place-items-center rounded-full hover:bg-[#2a1638]/5"><X size={18} /></button>}
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Кто">
        {WHO.map(([w, I]) => (
          <button key={w} type="button" aria-pressed={p.who === w} onClick={() => onChange({ who: w, svc: DEF[w] })} className={`flex h-11 items-center gap-1.5 rounded-full border px-3.5 text-[15px] font-semibold ${p.who === w ? 'border-transparent text-white' : 'hover:border-[#2a1638]/40'}`} style={p.who === w ? { background: INK } : { borderColor: LINE }}><I size={15} />{w}</button>
        ))}
      </div>
      <label className="mt-4 block text-[15px] font-semibold" style={{ color: MUTED }} htmlFor={'in-s' + p.id}>Услуга</label>
      <select id={'in-s' + p.id} value={p.svc} onChange={e => onChange({ svc: e.target.value })} className="mt-1.5 h-12 w-full rounded-2xl border bg-[#fbf6ef] px-4 text-[17px] font-semibold outline-none focus:border-[#6b3fa0]" style={{ borderColor: LINE }}>
        {CATS.map(c => <optgroup key={c.k} label={c.t}>{c.s.map(s => <option key={s[0]}>{s[0]}</option>)}</optgroup>)}
      </select>
      {p.who === 'Ребёнок' && <p className="mt-3 rounded-2xl p-3 text-[15px] leading-snug" style={{ background: '#f1ebff' }}>В отзывах хвалят мастера Алёну — стрижёт и взрослых, и детей, даже самых неусидчивых.</p>}
    </motion.li>
  )
}
let pid = 2
function Family() {
  const [people, setPeople] = useState([{ id: 0, who: 'Я', svc: 'Женская стрижка' }, { id: 1, who: 'Ребёнок', svc: 'Детская стрижка' }])
  const [mode, setMode] = useState('Подряд')
  const upd = (id, v) => setPeople(ps => ps.map(p => (p.id === id ? { ...p, ...v } : p)))
  const add = () => setPeople(ps => (ps.length < 5 ? [...ps, { id: pid++, who: 'Муж / партнёр', svc: 'Мужская стрижка' }] : ps))
  const n = people.length
  const word = n === 1 ? 'человек' : n < 5 ? 'человека' : 'человек'
  const summary = `Семейная запись (${n} ${word}, ${mode.toLowerCase()}): ` + people.map(p => `${p.who} — ${p.svc.toLowerCase()}`).join('; ')
  return (
    <section id="family" className="px-5 py-24 md:px-10 md:py-28" style={{ background: '#f3ecff' }}>
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Удобно семьям</Eyebrow>
        <div className="mt-3 grid gap-6 md:grid-cols-[1.2fr_.8fr] md:items-end">
          <H2>Всей семьёй — <span style={{ color: PLUM }}>одной заявкой</span></H2>
          <p className="text-[18px] leading-relaxed" style={{ color: MUTED }}>Добавьте всех, кого хотите записать, и выберите услуги. Администратор подберёт время: подряд или параллельно к разным мастерам, если они свободны.</p>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.25fr_.75fr]">
          <div>
            <ul className="grid gap-3 md:grid-cols-2">
              <AnimatePresence initial={false}>
                {people.map((p, i) => <Person key={p.id} p={p} i={i} n={n} onChange={v => upd(p.id, v)} onRemove={() => setPeople(ps => ps.filter(x => x.id !== p.id))} />)}
              </AnimatePresence>
              {n < 5 && (
                <motion.li layout>
                  <button type="button" onClick={add} className="flex h-full min-h-[160px] w-full flex-col items-center justify-center gap-3 rounded-[24px] border-2 border-dashed text-[17px] font-bold transition-colors hover:bg-white" style={{ borderColor: 'rgba(107,63,160,.35)', color: PLUM }}>
                    <UserPlus size={28} />Добавить человека
                  </button>
                </motion.li>
              )}
            </ul>
          </div>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[28px] p-7 text-white" style={{ background: INK }}>
              <p className="text-[14px] font-bold uppercase tracking-[.18em] text-white/60">Ваша заявка</p>
              <p className={`${DISP} mt-3 text-[34px] font-bold leading-none`}>{n} {word}</p>
              <ul className="mt-5 space-y-2">
                {people.map((p, i) => <li key={p.id} className="flex items-start gap-3 text-[16px]"><span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: COLORS[i % 5] }} /><span><b>{p.who}</b> — {p.svc.toLowerCase()}</span></li>)}
              </ul>
              <p className="mt-6 text-[15px] font-semibold text-white/60">Как удобнее</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {['Подряд', 'В одно время'].map(m => <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={`h-12 rounded-full text-[15px] font-bold ${mode === m ? 'bg-white text-[#2a1638]' : 'border border-white/25 hover:border-white/60'}`}>{m}</button>)}
              </div>
              <button type="button" onClick={() => pick(summary)} className="mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full text-[17px] font-bold text-[#2a1638]" style={{ background: PEACH }}>Записать всех <ArrowRight size={18} /></button>
              <p className="mt-3 text-[14px] text-white/55">Время подтвердим звонком.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const HOW = [['Выберите услугу', 'Или сразу несколько — для себя и близких.'], ['Подтвердим время', 'Администратор перезвонит и предложит удобное окно.'], ['Приходите', `${b.addr}, ${b.district}. Рядом остановка «Кинотеатр Салют».`], ['Уходите довольными', 'Скажите мастеру, как хотите, — подскажем и по уходу дома.']]
function How() {
  return (
    <section id="how" className="px-5 py-24 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Как это работает</Eyebrow>
        <H2 className="mt-3">Четыре простых шага</H2>
        <ol className="mt-12 grid gap-3 md:grid-cols-4">
          {HOW.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.07} className="rounded-[28px] border bg-white p-7" style={{ borderColor: LINE }}>
              <span className={`${DISP} grid h-14 w-14 place-items-center rounded-full text-[22px] font-bold`} style={{ background: COLORS[i] }}>{i + 1}</span>
              <h3 className={`${DISP} mt-6 text-[21px] font-bold tracking-[-0.02em]`}>{t}</h3>
              <p className="mt-2 text-[17px] leading-relaxed" style={{ color: MUTED }}>{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- reviews ---------------- */
function Proof() {
  return (
    <section id="reviews" className="px-5 pb-24 md:px-10 md:pb-28">
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Отзывы</Eyebrow>
        <H2 className="mt-3">Что пишут гости</H2>
        <div className="mt-12 grid gap-3 md:grid-cols-3">
          <Reveal className="relative overflow-hidden rounded-[32px] p-8 md:row-span-2" style={{ background: `linear-gradient(150deg, ${LIL}, #c9b8ff 50%, ${PEACH})` }}>
            <p className="text-[16px] font-bold">Яндекс Карты</p>
            <p className={`${DISP} mt-4 text-[clamp(96px,10vw,150px)] font-bold leading-[.85] tracking-[-0.05em]`}>{b.rating}</p>
            <div className="mt-4 flex gap-1" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={22} fill={INK} stroke={INK} />)}</div>
            <p className="mt-4 text-[19px] font-semibold">{b.marks} оценки · {b.rev} отзывов</p>
            <a href={YREV} target="_blank" rel="noopener" className="mt-8 inline-flex h-14 items-center gap-2 rounded-full px-6 text-[17px] font-bold text-white" style={{ background: INK }}>Читать отзывы <ArrowUpRight size={18} /></a>
          </Reveal>
          <Reveal delay={0.05} className="rounded-[32px] border bg-white p-7 md:col-span-2" style={{ borderColor: LINE }}>
            <Baby size={28} style={{ color: PLUM }} /><h3 className={`${DISP} mt-5 text-[23px] font-bold`}>Мастер Алёна и детские стрижки</h3>
            <p className="mt-2 text-[17px] leading-relaxed" style={{ color: MUTED }}>Гости хвалят стрижки взрослым и детям — в том числе ребёнку, которому трудно усидеть на месте.</p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[32px] border bg-white p-7" style={{ borderColor: LINE }}>
            <Scissors size={28} style={{ color: PEACH }} /><h3 className={`${DISP} mt-5 text-[20px] font-bold`}>Аккуратно и быстро</h3>
            <p className="mt-2 text-[16px] leading-relaxed" style={{ color: MUTED }}>Так чаще всего описывают стрижку.</p>
          </Reveal>
          <Reveal delay={0.15} className="rounded-[32px] border bg-white p-7" style={{ borderColor: LINE }}>
            <Smile size={28} style={{ color: MINT }} /><h3 className={`${DISP} mt-5 text-[20px] font-bold`}>Персонал</h3>
            <p className="mt-2 text-[16px] leading-relaxed" style={{ color: MUTED }}>Подавляющее большинство отзывов о персонале — положительные.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- telegram bot ---------------- */
function Bot() {
  return (
    <section id="bot" className="px-5 pb-24 md:px-10 md:pb-28">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 overflow-hidden rounded-[36px] border bg-white p-7 md:grid-cols-[1.1fr_.9fr] md:p-14" style={{ borderColor: LINE }}>
        <div>
          <Eyebrow c="#1d8fc4">Запись через Telegram-бот</Eyebrow>
          <H2 className="mt-3 text-[clamp(28px,3.6vw,48px)]">Три касания — и вы записаны</H2>
          <p className="mt-5 max-w-[500px] text-[18px] leading-relaxed" style={{ color: MUTED }}>Услуга → день → время. Бот напомнит о визите за 2 часа, а салон сразу получит запись в Telegram — без переписки в директе.</p>
          <ul className="mt-6 space-y-2 text-[17px]">
            <li className="flex items-center gap-3"><Send size={18} className="text-[#1d8fc4]" />3 касания до записи</li>
            <li className="flex items-center gap-3"><Bell size={18} className="text-[#1d8fc4]" />Напоминание за 2 часа</li>
            <li className="flex items-center gap-3"><MessageCircle size={18} className="text-[#1d8fc4]" />Заявка сразу у администратора</li>
          </ul>
          <a href={`/portfolio/bot/?b=${b.slug}`} target="_blank" rel="noopener" className="mt-8 inline-flex h-14 items-center gap-2 rounded-full px-7 text-[17px] font-bold text-white hover:brightness-110" style={{ background: '#229ED9' }}>Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="relative mx-auto flex w-full max-w-[340px] flex-col gap-2 rounded-[32px] p-5" style={{ background: 'linear-gradient(160deg,#e9f4fb,#f3ecff)' }}>
          {[['Маникюр', 0], ['Завтра · 15:30', 1], ['Записали! Напомню за 2 часа', 2]].map(([t, k]) => (
            <Reveal key={t} delay={k * 0.15} className={`flex ${k === 1 ? 'justify-end' : ''}`}>
              <span className={`rounded-2xl px-4 py-2.5 text-[16px] font-semibold ${k === 1 ? 'bg-[#229ED9] text-white' : 'bg-white'}`}>{t}</span>
            </Reveal>
          ))}
          <div className="mt-2 grid grid-cols-3 gap-2">{['Стрижка', 'Маникюр', 'Окраш.'].map((t, i) => <span key={t} className={`grid h-11 place-items-center rounded-xl text-[14px] font-bold ${i === 1 ? 'bg-[#2a1638] text-white' : 'bg-white/80'}`}>{t}</span>)}</div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const DAYS = ['Сегодня', 'Завтра', 'На неделе']
const TIMES = ['Утро', 'День', 'Вечер, до 20:00']
function Chip({ on, onClick, children, className = '' }) {
  return <button type="button" aria-pressed={!!on} onClick={onClick} className={`min-h-[56px] rounded-2xl border px-4 py-3 text-left text-[17px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b3fa0] ${on ? 'border-[#2a1638] bg-[#2a1638] text-white' : 'border-[#2a1638]/15 bg-white hover:border-[#2a1638]/45'} ${className}`}>{children}</button>
}
const inputCls = 'mt-2 h-16 w-full rounded-2xl border bg-white px-5 text-[18px] outline-none placeholder:text-[#2a1638]/35 focus:border-[#6b3fa0]'
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0), [day, setDay] = useState(''), [time, setTime] = useState(''), [custom, setCustom] = useState(''), [err, setErr] = useState('')
  const head = useRef(null)
  useEffect(() => { if (step) head.current?.focus() }, [step])
  useEffect(() => {
    const h = e => { const s = e.detail.svc; if (!ALL.includes(s)) setCustom(s); bk.upd('svc', s); setStep(0); setErr('') }
    window.addEventListener('in-pick', h); return () => window.removeEventListener('in-pick', h)
  }, [])
  const next = e => {
    e.preventDefault()
    if (step === 0 && !bk.s.svc) return setErr('Выберите услугу')
    if (step === 1 && (!day || !time)) return setErr('Выберите день и время')
    setErr('')
    if (step < 2) setStep(step + 1); else bk.submit()
  }
  return (
    <section id="book" className="px-5 py-24 md:px-10 md:py-28" style={{ background: '#f6efe4' }}>
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Eyebrow>Запись</Eyebrow>
          <H2 className="mt-3">Запишитесь онлайн</H2>
          <p className="mt-6 max-w-[420px] text-[18px] leading-relaxed" style={{ color: MUTED }}>Три шага — администратор перезвонит и подтвердит время. Или позвоните сами:</p>
          <a href={'tel:' + tel(b.phone)} className="mt-8 flex items-center gap-5 rounded-[28px] border bg-white p-6 hover:shadow-lg" style={{ borderColor: LINE }}>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full text-white" style={{ background: INK }}><Phone size={24} /></span>
            <span><span className="block text-[15px] font-semibold" style={{ color: MUTED }}>Позвонить в салон</span><span className="block text-[24px] font-bold">{b.phone}</span></span>
          </a>
          <a href={b.ig} target="_blank" rel="noopener" className="mt-4 flex items-center gap-3 text-[17px] font-semibold hover:underline"><IG width="22" height="22" style={{ color: PLUM }} />Instagram {b.igName}</a>
        </div>
        <div className="rounded-[32px] border bg-[#fffdf9] p-6 md:p-10" style={{ borderColor: LINE }}>
          {bk.s.sent ? (
            <div className="py-10 text-center" role="status">
              <CheckDraw className="mx-auto text-[#6b3fa0]" size={84} />
              <p className={`${DISP} mt-6 text-[32px] font-bold`}>Заявка принята</p>
              <p className="mx-auto mt-3 max-w-[440px] text-[18px] leading-relaxed" style={{ color: MUTED }}>Перезвоним и подтвердим время. В готовом сайте заявка сразу придёт вам в Telegram.</p>
              <button type="button" onClick={() => { bk.reset(); setStep(0); setDay(''); setTime(''); setCustom('') }} className="mt-8 h-12 text-[17px] font-bold underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex gap-2" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} className="h-1.5 flex-1 rounded-full" style={{ background: i <= step ? COLORS[i] : 'rgba(42,22,56,.1)' }} />)}</div>
              <p className="mt-4 text-[15px] font-semibold" style={{ color: MUTED }}>Шаг {step + 1} из 3</p>
              <h3 ref={head} tabIndex={-1} className={`${DISP} mb-6 mt-1 text-[28px] font-bold outline-none`}>{['Какая услуга?', 'Когда удобно?', 'Как с вами связаться?'][step]}</h3>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.2 }}>
                  {step === 0 && <div className="grid gap-2 sm:grid-cols-2">
                    {custom && <Chip on={bk.s.svc === custom} onClick={() => bk.upd('svc', custom)} className="text-[16px] sm:col-span-2">{custom}</Chip>}
                    {ALL.map(s => <Chip key={s} on={bk.s.svc === s} onClick={() => { bk.upd('svc', s); setErr('') }}>{s}</Chip>)}
                  </div>}
                  {step === 1 && <>
                    <p className="text-[16px] font-bold">День</p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">{DAYS.map(d => <Chip key={d} on={day === d} onClick={() => { setDay(d); setErr('') }} className="text-center">{d}</Chip>)}</div>
                    <p className="mt-6 text-[16px] font-bold">Время</p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">{TIMES.map(t => <Chip key={t} on={time === t} onClick={() => { setTime(t); setErr('') }} className="text-center">{t}</Chip>)}</div>
                  </>}
                  {step === 2 && <div className="space-y-5">
                    <div><label htmlFor="in-name" className="text-[16px] font-bold">Как к вам обращаться</label>
                      <input id="in-name" value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className={inputCls + ' border-[#2a1638]/15'} /></div>
                    <div><label htmlFor="in-phone" className="text-[16px] font-bold">Телефон</label>
                      <input id="in-phone" value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby={bk.s.err ? 'in-perr' : undefined} className={inputCls + (bk.s.err ? ' border-[#c0392b]' : ' border-[#2a1638]/15')} /></div>
                    {bk.s.err && <p id="in-perr" className="text-[16px] font-semibold text-[#b03a2e]">Проверьте номер: нужно 12 цифр, начиная с +375.</p>}
                    <p className="rounded-2xl bg-[#f3ecff] p-4 text-[16px]">{bk.s.svc} · {day}, {time.toLowerCase()}</p>
                  </div>}
                </motion.div>
              </AnimatePresence>
              {err && <p className="mt-4 text-[16px] font-semibold text-[#b03a2e]" role="alert">{err}</p>}
              <div className="mt-8 flex items-center justify-between gap-4">
                {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="h-14 px-2 text-[17px] font-semibold" style={{ color: MUTED }}>← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-16 items-center gap-2 rounded-full px-8 text-[18px] font-bold text-white hover:brightness-110 disabled:opacity-60" style={{ background: INK }}>{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Записаться'} <ArrowRight size={19} /></button>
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
  ['Можно прийти с ребёнком?', 'Да, стрижём и детей. В отзывах отмечают, что мастер находит подход даже к неусидчивым малышам. Предупредите о возрасте ребёнка при записи.'],
  ['Можно записать несколько человек сразу?', 'Да — воспользуйтесь блоком «Всей семьёй — одной заявкой» или скажите по телефону. Подберём время подряд или параллельно, если мастера свободны.'],
  ['Сколько стоит стрижка?', 'По данным карточки на Яндекс Картах: женская — 7–15 BYN, мужская — от 7 BYN. Цены могут меняться, точную стоимость назовём при записи.'],
  ['Как сделать, чтобы укладка держалась дольше?', 'Расскажите мастеру о планах и погоде и попросите термозащиту и средство для фиксации — так укладка продержится дольше.'],
  ['До скольки работаете?', 'До 20:00. Полный график уточняйте по телефону или в Instagram.'],
  ['Как оплатить?', 'Способы оплаты уточняйте при записи.'],
]
function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="px-5 py-24 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-10 md:grid-cols-[.8fr_1.2fr]">
        <div><Eyebrow>Вопросы</Eyebrow><H2 className="mt-3">Частые вопросы</H2>
          <p className="mt-5 text-[18px]" style={{ color: MUTED }}>Не нашли ответ? <a href={'tel:' + tel(b.phone)} className="font-bold underline underline-offset-4" style={{ color: INK }}>{b.phone}</a></p></div>
        <div className="space-y-2">
          {FAQ.map(([q, a], i) => (
            <div key={q} className="rounded-[24px] border bg-white px-5" style={{ borderColor: LINE }}>
              <h3><button type="button" aria-expanded={open === i} aria-controls={'if-' + i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-[68px] w-full items-center justify-between gap-4 py-3 text-left text-[18px] font-bold">
                {q}<span className="grid h-10 w-10 shrink-0 place-items-center rounded-full" style={{ background: open === i ? INK : '#f3ecff', color: open === i ? '#fff' : INK }}>{open === i ? <Minus size={18} /> : <Plus size={18} />}</span>
              </button></h3>
              <AnimatePresence initial={false}>{open === i && <motion.div id={'if-' + i} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><p className="pb-5 text-[17px] leading-relaxed" style={{ color: MUTED }}>{a}</p></motion.div>}</AnimatePresence>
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
    <section id="contact" className="px-5 py-24 md:px-10 md:py-28" style={{ background: INK, color: '#fbf6ef' }}>
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Eyebrow c={PEACH}>Контакты</Eyebrow>
          <H2 className="mt-3">Рокоссовского, 113</H2>
          <ul className="mt-8 space-y-5 text-[18px]">
            <li className="flex items-start gap-3"><MapPin className="mt-1 shrink-0" size={22} style={{ color: PEACH }} /><span>{b.addr}, {b.room}<br /><span className="text-white/60">{b.district}, ост. «Кинотеатр Салют»</span></span></li>
            <li className="flex items-start gap-3"><Clock className="mt-1 shrink-0" size={22} style={{ color: PEACH }} /><span>Работаем до 20:00<br /><span className="text-white/60">полный график — по телефону</span></span></li>
            <li><a href={'tel:' + tel(b.phone)} className="flex items-center gap-3 text-[26px] font-bold"><Phone size={22} style={{ color: PEACH }} />{b.phone}</a></li>
            <li><a href={b.ig} target="_blank" rel="noopener" className="flex items-center gap-3 font-semibold hover:underline"><IG width="22" height="22" style={{ color: PEACH }} />Instagram {b.igName}</a></li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-full px-7 text-[17px] font-bold text-[#2a1638]" style={{ background: PEACH }}><Phone size={19} />Позвонить</a>
            <a href={`https://yandex.by/maps/org/infiniti/${b.oid}/`} target="_blank" rel="noopener" className="inline-flex h-14 items-center gap-2 rounded-full border border-white/30 px-6 text-[17px] font-semibold hover:bg-white hover:text-[#2a1638]">Маршрут <ArrowUpRight size={18} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[32px] md:h-[480px]"><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

/* ---------------- header ---------------- */
const NAV = [['#services', 'Услуги'], ['#family', 'Для семьи'], ['#how', 'Как это работает'], ['#reviews', 'Отзывы'], ['#contact', 'Контакты']]
function useActive() {
  const [a, setA] = useState('')
  useEffect(() => {
    const els = ['#services', '#family', '#how', '#reviews', '#bot', '#book', '#faq', '#contact'].map(h => document.querySelector(h)).filter(Boolean)
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setA('#' + e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [])
  return { '#bot': '#reviews', '#book': '#reviews', '#faq': '#contact' }[a] || a
}
function Header() {
  const active = useActive()
  return (
    <header className="sticky top-0 z-50 border-b bg-[#fbf6ef]/85 backdrop-blur-xl" style={{ borderColor: LINE }}>
      <div className="mx-auto flex h-[64px] max-w-[1320px] items-center justify-between gap-4 px-4 md:h-[72px] md:px-10">
        <a href="#top" className="flex min-w-0 items-center gap-3 leading-none" aria-label="Инфинити — наверх">
          <svg viewBox="0 0 48 24" width="40" height="20" aria-hidden="true"><path d="M24 12C20 4 6 4 6 12s14 8 18 0 18-8 18 0-14 8-18 0Z" fill="none" stroke={PLUM} strokeWidth="4" strokeLinecap="round" /></svg>
          <span className="min-w-0"><span className={`${DISP} block text-[19px] font-bold tracking-[-0.03em]`}>Инфинити</span><span className="mt-1 block truncate text-[13px] font-semibold" style={{ color: MUTED }}>салон красоты · Шабаны</span></span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([h, t]) => <a key={h} href={h} aria-current={active === h ? 'true' : undefined} className="relative rounded-full px-4 py-2 text-[16px] font-semibold" style={{ color: active === h ? INK : MUTED }}>{active === h && <motion.span layoutId="in-nav" className="absolute inset-0 rounded-full" style={{ background: '#ece2ff' }} />}<span className="relative">{t}</span></a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <a href={'tel:' + tel(b.phone)} className="hidden text-[17px] font-bold xl:inline">{b.phone}</a>
          <a href={'tel:' + tel(b.phone)} className="grid h-11 w-11 place-items-center rounded-full border sm:hidden" style={{ borderColor: 'rgba(42,22,56,.2)' }} aria-label="Позвонить"><Phone size={18} /></a>
          <a href="#book" className="hidden h-11 items-center rounded-full px-5 text-[16px] font-bold text-white sm:inline-flex" style={{ background: INK }}>Записаться</a>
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
      <div className={`${BODY} text-[18px]`} style={{ background: BG, color: INK, '--sel': LIL, '--selc': INK }}>
        <Ribbon name={b.name} bg={INK} fg="#fbf6ef" />
        <Header />
        <main>
          <Hero lite={lite} />
          <Services />
          <Family />
          <How />
          <Proof />
          <Bot />
          <Book />
          <Faq />
          <Contact />
        </main>
        <footer className="px-5 py-10 text-[16px] md:px-10" style={{ background: INK, color: 'rgba(251,246,239,.6)', borderTop: '1px solid rgba(255,255,255,.1)' }}>
          <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4"><span>© 2026 {b.name} · Концепт сайта — Артём</span><span>{b.addr}, {b.city}</span></div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#fbf6ef]/95 backdrop-blur border-t border-black/10" callCls="rounded-full border border-[#2a1638]/25 text-[#2a1638] text-[18px]" bookCls="rounded-full bg-[#2a1638] text-white text-[18px]" />
        <div className="h-[76px] sm:hidden" style={{ background: INK }} />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
