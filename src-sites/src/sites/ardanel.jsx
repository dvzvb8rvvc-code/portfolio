import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useScroll, useSpring, useMotionValue, useMotionValueEvent, useInView, AnimatePresence, MotionConfig, animate } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, MapPin, Clock, Star, Plus, Minus, Check, Send, Bell, MessageCircle } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, LineReveal, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, useIsMobile, IG, WA } from '../lib/kit'

const Scene = lazy(() => import('./ardanel3d'))

const b = {
  name: 'Ardanel', addr: 'ул. Притыцкого, 158', district: 'Каменная Горка', metro: 'м. Каменная Горка, 450 м', city: 'Минск',
  phone: '+375 29 154-85-48', wa: 'https://wa.me/375291548548', ig: 'https://instagram.com/ardanel.bb', igName: '@ardanel.bb',
  rating: '5,0', ratings: 197, reviews: 130, oid: '210455633410', slug: 'ardanel',
}
const CREAM = '#f4eee6', PAPER = '#fbf8f3', INK = '#1d1a17', PLUM = '#6b2e3a', LINE = 'rgba(29,26,23,.14)', MUTED = 'rgba(29,26,23,.66)'
const SERIF = "font-['Cormorant_Garamond',serif]"
const go = id => { const el = document.querySelector(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { offset: -72 }) : el.scrollIntoView({ behavior: 'smooth' }) }
const pick = (svc, master = '', note = '') => { window.dispatchEvent(new CustomEvent('ar-pick', { detail: { svc, master, note } })); go('#book') }
const Eyebrow = ({ children }) => <p className="text-[14px] font-semibold uppercase tracking-[.2em]" style={{ color: PLUM }}>{children}</p>

/* ---------------- hero ---------------- */
function LiteCurls({ curl }) {
  const [c, setC] = useState(0.5)
  useMotionValueEvent(curl, 'change', setC)
  const cols = ['#3a2620', '#a8613a', '#d8b48a', '#5a2a3a', '#cbbfa8', '#7b4a2e', '#e3cfb2']
  return (
    <svg viewBox="0 0 400 420" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {cols.map((col, i) => {
        let d = ''
        for (let k = 0; k <= 60; k++) { const t = k / 60, x = 50 + i * 50 + Math.sin(t * (2 + c * 18) + i) * (4 + c * 22) * (0.5 + t), y = 20 + t * 380; d += (k ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1) }
        return <path key={i} d={d} fill="none" stroke={col} strokeWidth="9" strokeLinecap="round" />
      })}
    </svg>
  )
}
function CurlControl({ curl, target }) {
  const [v, setV] = useState(55)
  useEffect(() => { const u = target.on('change', x => setV(Math.round(x * 100))); return u }, [target])
  const label = v < 25 ? 'Гладкие прямые' : v < 55 ? 'Лёгкая волна' : v < 80 ? 'Мягкие локоны' : 'Упругие локоны'
  return (
    <div className="rounded-2xl border bg-white/70 p-4 backdrop-blur md:p-5" style={{ borderColor: LINE }}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor="ar-curl" className="text-[15px] font-semibold">Потяните: от прямых к локонам</label>
        <span className={`${SERIF} text-[22px] italic`} style={{ color: PLUM }}>{label}</span>
      </div>
      <input id="ar-curl" type="range" min="0" max="100" value={v} onChange={e => { const n = +e.target.value; setV(n); target.set(n / 100) }}
        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full accent-[#6b2e3a]" style={{ background: `linear-gradient(90deg, ${PLUM} ${v}%, rgba(29,26,23,.15) ${v}%)` }} />
      <p className="mt-2 text-[14px]" style={{ color: MUTED }}>Так выглядит идея биозавивки. Какой завиток подойдёт вам — подскажет мастер.</p>
    </div>
  )
}
function Hero({ lite }) {
  const ref = useRef(null)
  const mob = useIsMobile()
  const near = useInView(ref, { margin: '200px 0px' })
  const target = useMotionValue(0.15)
  const curl = useSpring(target, { stiffness: 40, damping: 14 })
  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) { target.set(0.55); return } const c = animate(target, 0.55, { duration: 2.4, delay: 0.6, ease: [0.2, 0, 0, 1] }); return () => c.stop() }, [])
  return (
    <section ref={ref} id="top" className="relative overflow-hidden px-5 pb-14 pt-10 md:px-10 md:pb-20 md:pt-14" style={{ background: CREAM }}>
      <div aria-hidden="true" className="absolute right-[-10%] top-[-20%] h-[70vw] w-[70vw] rounded-full opacity-60 blur-3xl md:h-[44vw] md:w-[44vw]" style={{ background: 'radial-gradient(circle, #ead8c6 0%, transparent 65%)' }} />
      <div className="relative mx-auto grid max-w-[1320px] items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-semibold" style={{ color: MUTED }}>
            <span style={{ color: PLUM }}>Салон красоты</span><span aria-hidden="true">·</span><span>{b.addr}</span><span aria-hidden="true">·</span><span>{b.metro}</span>
          </p>
          <h1 className={`${SERIF} mt-5 text-[clamp(46px,6.6vw,104px)] font-medium leading-[0.92] tracking-[-0.02em]`}>
            <LineReveal delay={0.05}>Стрижка,</LineReveal>
            <LineReveal delay={0.13}>окрашивание <span className="italic" style={{ color: PLUM }}>и</span></LineReveal>
            <LineReveal delay={0.21}><span className="italic" style={{ color: PLUM }}>биозавивка</span></LineReveal>
          </h1>
          <p className="mt-6 max-w-[520px] text-[18px] leading-relaxed md:text-[19px]" style={{ color: MUTED }}>Парикмахерская на Каменной Горке: стрижки и укладки, сложное окрашивание, реконструкция BIONIKA и локоны, которые держатся.</p>
          <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-6 inline-flex flex-wrap items-center gap-2 text-[17px] font-semibold hover:underline">
            <span className="flex" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={18} fill={PLUM} stroke={PLUM} />)}</span>
            {b.rating} · {b.ratings} оценок · {b.reviews} отзывов на Яндекс Картах
          </a>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#book" className="inline-flex h-16 items-center justify-center gap-2 rounded-full px-8 text-[18px] font-semibold text-white transition hover:brightness-110" style={{ background: PLUM }}>Записаться <ArrowRight size={19} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-16 items-center justify-center gap-3 rounded-full border px-7 text-[18px] font-semibold transition hover:bg-[#1d1a17] hover:text-white" style={{ borderColor: INK }}><Phone size={19} />{b.phone}</a>
          </div>
          <p className="mt-4 text-[15px]" style={{ color: MUTED }}>Работаем до 21:00 · удобнее всего записаться заранее: вечером многолюдно</p>
        </div>
        <div>
          <div className="relative h-[360px] md:h-[520px]">
            {lite ? <LiteCurls curl={curl} /> : near && <Suspense fallback={<LiteCurls curl={curl} />}><Scene curl={curl} active={near} scale={mob ? 0.82 : 1} /></Suspense>}
          </div>
          <CurlControl curl={curl} target={target} />
        </div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
const SVC = [
  { t: 'Стрижка', d: 'С мытьём и укладкой. Подберём форму под ваши волосы и привычки.', p: '60–85 BYN', who: 'Ольга' },
  { t: 'Укладка', d: 'На каждый день или к событию — мастер подскажет, как повторить дома.', p: 'уточняйте' },
  { t: 'Сложное окрашивание', d: 'Растяжки, мелирование, сложные переходы. Цена зависит от длины и техники.', p: '200–600 BYN' },
  { t: 'Реконструкция BIONIKA', d: 'Уход-восстановление для сухих и ослабленных волос.', p: '80–110 BYN' },
  { t: 'Биозавивка', d: 'Локоны или прикорневой объём. В отзывах пишут: держится долго, волосы здоровые.', p: '200–316 BYN', who: 'Наталья' },
]
function Services() {
  return (
    <section id="services" className="px-5 py-24 md:px-10 md:py-32" style={{ background: PAPER }}>
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Услуги</Eyebrow>
        <div className="mt-3 grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <h2 className={`${SERIF} text-[clamp(38px,5vw,72px)] font-medium leading-[0.98] tracking-[-0.02em]`}>Что делаем <span className="italic" style={{ color: PLUM }}>в салоне</span></h2>
          <p className="text-[17px] leading-relaxed" style={{ color: MUTED }}>Цены — из прайса на Яндекс Картах, он давно не обновлялся. Точную стоимость мастер назовёт после консультации.</p>
        </div>
        <ul className="mt-12 border-t" style={{ borderColor: LINE }}>
          {SVC.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.04} className="group grid gap-3 border-b py-7 md:grid-cols-[64px_1.1fr_1.3fr_auto_auto] md:items-center md:gap-8" style={{ borderColor: LINE }}>
              <span className={`${SERIF} hidden text-[26px] italic md:block`} style={{ color: PLUM }}>0{i + 1}</span>
              <h3 className={`${SERIF} text-[32px] font-medium leading-tight md:text-[38px]`}>{s.t}</h3>
              <p className="text-[17px] leading-relaxed" style={{ color: MUTED }}>{s.d}{s.who && <span className="mt-1 block text-[15px]" style={{ color: PLUM }}>В отзывах благодарят мастера {s.who === 'Ольга' ? 'Ольгу' : 'Наталью'}</span>}</p>
              <div className="flex items-center justify-between gap-4 md:contents"><span className="text-[18px] font-semibold tabular-nums">{s.p}</span>
              <button type="button" onClick={() => pick(s.t)} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border px-6 text-[16px] font-semibold transition group-hover:border-[#6b2e3a] group-hover:bg-[#6b2e3a] group-hover:text-white" style={{ borderColor: INK }}>Записаться <ArrowRight size={16} /></button></div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- hair advisor (useful feature) ---------------- */
const Q = [
  { k: 'goal', t: 'Чего хочется?', o: ['Освежить форму', 'Обновить или сменить цвет', 'Восстановить волосы', 'Объём и локоны'] },
  { k: 'len', t: 'Какая длина?', o: ['Короткие', 'До плеч', 'Ниже плеч'] },
  { k: 'state', t: 'Какие сейчас волосы?', o: ['В порядке', 'Сухие, после окрашиваний', 'Тонкие, ломаются'] },
]
function advise(a) {
  const long = a.len === 'Ниже плеч'
  const weak = a.state && a.state !== 'В порядке'
  let svc, why, master = '', extra = []
  if (a.goal === 'Освежить форму') { svc = 'Стрижка'; why = 'Стрижка с мытьём и укладкой — форму подберут под тип волос.'; master = 'Ольга' }
  else if (a.goal === 'Обновить или сменить цвет') { svc = 'Сложное окрашивание'; why = 'Сначала консультация: мастер оценит базу и предложит технику.' }
  else if (a.goal === 'Восстановить волосы') { svc = 'Реконструкция BIONIKA'; why = 'Восстанавливающий уход — для сухих и ослабленных волос.' }
  else { svc = 'Биозавивка'; why = 'Локоны или прикорневой объём — завиток подберут под длину.'; master = 'Наталья' }
  if (weak && svc !== 'Реконструкция BIONIKA') extra.push('Волосы ослаблены — спросите мастера про реконструкцию BIONIKA до или после процедуры.')
  if (long) extra.push('Длинные волосы — процедура займёт больше времени, а цена может быть ближе к верхней границе.')
  if (svc === 'Сложное окрашивание') extra.push('Возьмите фото желаемого цвета — так проще договориться о результате.')
  return { svc, why, master, extra }
}
function Opt({ on, children, onClick }) {
  return <button type="button" aria-pressed={on} onClick={onClick} className={`min-h-[52px] rounded-full border px-5 text-[16px] font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b2e3a] ${on ? 'border-[#6b2e3a] bg-[#6b2e3a] text-white' : 'border-[#1d1a17]/20 bg-white hover:border-[#1d1a17]'}`}>{children}</button>
}
function Advisor() {
  const [a, setA] = useState({})
  const done = Q.every(q => a[q.k])
  const r = done ? advise(a) : null
  return (
    <section id="advisor" className="px-5 py-24 md:px-10 md:py-32" style={{ background: CREAM }}>
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <Eyebrow>Подбор за 20 секунд</Eyebrow>
          <h2 className={`${SERIF} mt-3 text-[clamp(38px,5vw,72px)] font-medium leading-[0.98] tracking-[-0.02em]`}>Не знаете, <span className="italic" style={{ color: PLUM }}>на что записаться?</span></h2>
          <p className="mt-5 max-w-[460px] text-[17px] leading-relaxed" style={{ color: MUTED }}>Три вопроса — и вы увидите, с какой услуги начать. Ответы попадут в запись, мастер прочитает их заранее.</p>
          <div className="mt-10 space-y-8">
            {Q.map((q, qi) => (
              <div key={q.k} role="group" aria-label={q.t}>
                <p className="text-[17px] font-semibold"><span className={`${SERIF} mr-2 text-[22px] italic`} style={{ color: PLUM }}>{qi + 1}.</span>{q.t}</p>
                <div className="mt-3 flex flex-wrap gap-2">{q.o.map(o => <Opt key={o} on={a[q.k] === o} onClick={() => setA(p => ({ ...p, [q.k]: o }))}>{o}</Opt>)}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:pt-24">
          <div className="sticky top-28 min-h-[360px] rounded-[28px] border p-7 md:p-10" style={{ borderColor: LINE, background: PAPER }} aria-live="polite">
            <AnimatePresence mode="wait">
              {r ? (
                <motion.div key={r.svc + (a.len || '') + (a.state || '')} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
                  <p className="text-[14px] font-semibold uppercase tracking-[.2em]" style={{ color: MUTED }}>Начните с</p>
                  <p className={`${SERIF} mt-2 text-[clamp(40px,4.4vw,60px)] font-medium italic leading-none`} style={{ color: PLUM }}>{r.svc}</p>
                  <p className="mt-5 text-[18px] leading-relaxed">{r.why}</p>
                  {r.master && <p className="mt-3 text-[16px]" style={{ color: MUTED }}>За эту услугу в отзывах благодарят мастера {r.master === 'Ольга' ? 'Ольгу' : 'Наталью'} — можно записаться к ней.</p>}
                  <ul className="mt-6 space-y-3">{r.extra.map(x => <li key={x} className="flex gap-3 text-[16px] leading-relaxed"><Check size={18} className="mt-1 shrink-0" style={{ color: PLUM }} />{x}</li>)}</ul>
                  <button type="button" onClick={() => pick(r.svc, r.master, `${a.goal}; ${a.len}; ${a.state}`)} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full px-7 text-[17px] font-semibold text-white hover:brightness-110" style={{ background: PLUM }}>Записаться на это <ArrowRight size={18} /></button>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-full min-h-[300px] flex-col justify-center">
                  <p className={`${SERIF} text-[34px] italic leading-tight`} style={{ color: MUTED }}>Ответьте на {Q.length - Object.keys(a).length === 1 ? 'последний вопрос' : 'вопросы слева'} —<br />рекомендация появится здесь.</p>
                  <div className="mt-8 flex gap-2" aria-hidden="true">{Q.map(q => <span key={q.k} className="h-1.5 flex-1 rounded-full" style={{ background: a[q.k] ? PLUM : 'rgba(29,26,23,.12)' }} />)}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- kinetic: words on a curling line ---------------- */
const PHRASE = 'советуют без навязывания продуктов · чисто и спокойно · рядом торговый центр · «дороже, но того стоит» · дали слот в тот же день · '
function CurlLine() {
  const ref = useRef(null), path = useRef(null), txt = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const draw = v => {
    if (!path.current) return
    const amp = Math.sin(Math.min(1, Math.max(0, v)) * Math.PI) * 70
    let d = ''
    for (let x = -100; x <= 1700; x += 20) { const y = 160 + amp * Math.sin(x / 1600 * Math.PI * 2 * 2.2 + v * 5); d += (x === -100 ? 'M' : 'L') + x + ',' + y.toFixed(1) }
    path.current.setAttribute('d', d)
    txt.current?.setAttribute('startOffset', (-v * 40).toFixed(2) + '%')
  }
  useMotionValueEvent(scrollYProgress, 'change', draw)
  useEffect(() => draw(0.3), [])
  return (
    <section id="reviews" ref={ref} className="overflow-hidden py-24 md:py-32" style={{ background: INK, color: CREAM }}>
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <p className="text-[14px] font-semibold uppercase tracking-[.2em] text-[#e9c9a8]">Отзывы</p>
        <div className="mt-4 grid gap-8 md:grid-cols-[auto_1fr] md:items-end">
          <p className={`${SERIF} text-[clamp(80px,12vw,180px)] font-medium leading-[0.8]`}>{b.rating}</p>
          <p className="max-w-[520px] text-[18px] leading-relaxed text-white/75">{b.ratings} оценок и {b.reviews} отзывов на Яндекс Картах. Вот что пишут чаще всего:</p>
        </div>
      </div>
      <svg viewBox="0 0 1600 320" className="mt-6 block h-[180px] w-[220%] max-w-none md:h-[300px] md:w-full" aria-hidden="true">
        <path ref={path} id="ar-curl-path" fill="none" stroke="rgba(233,201,168,.25)" strokeWidth="1" d="M0,160 L1600,160" />
        <text className={SERIF} fill="#f4eee6" fontSize="58" fontStyle="italic"><textPath ref={txt} href="#ar-curl-path">{PHRASE + PHRASE}</textPath></text>
      </svg>
      <p className="sr-only">{PHRASE}</p>
      <div className="mx-auto mt-8 grid max-w-[1240px] gap-4 px-5 md:grid-cols-3 md:px-10">
        {[
          ['Ольга', 'Стрижка и укладка — клиенты пишут, что возвращаются именно к ней.'],
          ['Наталья', 'Биозавивка: держится долго, волосы остаются здоровыми.'],
          ['Оксана и Анна', 'Оксану хвалят за работу, Анна курирует мастеров и качество.'],
        ].map(([n, t]) => (
          <Reveal key={n} className="rounded-3xl border border-white/15 p-7">
            <p className={`${SERIF} text-[30px] italic text-[#e9c9a8]`}>{n}</p>
            <p className="mt-3 text-[17px] leading-relaxed text-white/75">{t}</p>
          </Reveal>
        ))}
      </div>
      <div className="mx-auto mt-10 max-w-[1240px] px-5 md:px-10">
        <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-[17px] font-semibold underline decoration-[#e9c9a8] underline-offset-4">Читать все отзывы на Яндекс Картах <ArrowUpRight size={18} /></a>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const HOW = [
  ['Запись', 'Через сайт, звонок или WhatsApp. Можно к конкретному мастеру или к тому, кто свободен.'],
  ['Консультация', 'Мастер смотрит волосы, обсуждает результат и называет точную цену до начала работы.'],
  ['Процедура', 'Спокойно, без спешки. Если что-то меняется по ходу — мастер скажет заранее.'],
  ['Советы по уходу', 'Подскажем, как ухаживать дома. Без навязывания продуктов — об этом пишут в отзывах.'],
]
function How() {
  return (
    <section id="how" className="px-5 py-24 md:px-10 md:py-32" style={{ background: PAPER }}>
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Как проходит визит</Eyebrow>
        <h2 className={`${SERIF} mt-3 max-w-[760px] text-[clamp(38px,5vw,72px)] font-medium leading-[0.98] tracking-[-0.02em]`}>Четыре шага — <span className="italic" style={{ color: PLUM }}>от записи до зеркала</span></h2>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-[28px] border md:grid-cols-4" style={{ borderColor: LINE, background: LINE }}>
          {HOW.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.06} className="p-7 md:p-8" style={{ background: PAPER }}>
              <span className={`${SERIF} text-[56px] italic leading-none`} style={{ color: PLUM }}>{i + 1}</span>
              <h3 className="mt-6 text-[20px] font-bold">{t}</h3>
              <p className="mt-2 text-[16px] leading-relaxed" style={{ color: MUTED }}>{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- telegram bot ---------------- */
function Bot() {
  return (
    <section id="bot" className="px-5 py-20 md:px-10" style={{ background: CREAM }}>
      <div className="mx-auto grid max-w-[1240px] items-center gap-8 rounded-[32px] p-8 md:grid-cols-[1.2fr_0.8fr] md:p-12" style={{ background: PLUM, color: '#fff' }}>
        <div>
          <p className="text-[14px] font-semibold uppercase tracking-[.2em] text-white/70">Новое</p>
          <h2 className={`${SERIF} mt-2 text-[clamp(36px,4.4vw,60px)] font-medium leading-[1]`}>Запись через Telegram-бот</h2>
          <p className="mt-4 max-w-[560px] text-[18px] leading-relaxed text-white/85">Запишитесь в три касания — бот напомнит о визите за 2 часа, а салон сразу получит запись в Telegram.</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[16px] text-white/85">
            <li className="flex items-center gap-2"><Send size={17} />3 касания</li>
            <li className="flex items-center gap-2"><Bell size={17} />напоминание за 2 часа</li>
            <li className="flex items-center gap-2"><MessageCircle size={17} />запись сразу у салона</li>
          </ul>
        </div>
        <div className="md:text-right">
          <a href={`/portfolio/bot/?b=${b.slug}`} target="_blank" rel="noopener" className="inline-flex h-16 items-center gap-3 rounded-full bg-white px-8 text-[18px] font-semibold transition hover:bg-[#f4eee6]" style={{ color: PLUM }}>Посмотреть бота <ArrowUpRight size={19} /></a>
        </div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const MASTERS = ['Любой свободный', 'Ольга', 'Наталья', 'Оксана']
const DAY = ['Сегодня', 'Завтра', 'На этой неделе', 'Позже']
const PART = ['Утро', 'День', 'Вечер']
const inputCls = 'mt-2 h-16 w-full rounded-2xl border bg-white px-5 text-[18px] outline-none focus:border-[#6b2e3a] focus:ring-2 focus:ring-[#6b2e3a]/20'
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0), [master, setMaster] = useState('Любой свободный'), [day, setDay] = useState(''), [part, setPart] = useState(''), [note, setNote] = useState(''), [err, setErr] = useState('')
  const head = useRef(null)
  useEffect(() => { if (step) head.current?.focus() }, [step])
  useEffect(() => {
    const h = e => { bk.upd('svc', e.detail.svc); if (e.detail.master) setMaster(e.detail.master); if (e.detail.note) setNote(e.detail.note); setStep(0); setErr('') }
    window.addEventListener('ar-pick', h); return () => window.removeEventListener('ar-pick', h)
  }, [])
  const next = e => {
    e.preventDefault()
    if (step === 0 && !bk.s.svc) return setErr('Выберите услугу')
    if (step === 1 && (!day || !part)) return setErr('Выберите день и время суток')
    setErr('')
    if (step < 2) setStep(step + 1); else bk.submit()
  }
  const titles = ['Услуга и мастер', 'Когда удобно?', 'Ваши контакты']
  return (
    <section id="book" className="px-5 py-24 md:px-10 md:py-32" style={{ background: PAPER }}>
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Запись</Eyebrow>
          <h2 className={`${SERIF} mt-3 text-[clamp(38px,5vw,72px)] font-medium leading-[0.98] tracking-[-0.02em]`}>Записаться <span className="italic" style={{ color: PLUM }}>в Ardanel</span></h2>
          <p className="mt-5 max-w-[420px] text-[17px] leading-relaxed" style={{ color: MUTED }}>Три шага — администратор перезвонит и подтвердит время. Бывает, что слот находится в тот же день.</p>
          <div className="mt-8 space-y-3">
            <a href={'tel:' + tel(b.phone)} className="flex items-center gap-4 rounded-2xl border bg-white p-5 transition hover:border-[#6b2e3a]" style={{ borderColor: LINE }}><span className="grid h-12 w-12 place-items-center rounded-full text-white" style={{ background: PLUM }}><Phone size={20} /></span><span><span className="block text-[14px]" style={{ color: MUTED }}>Позвонить</span><span className="block text-[22px] font-bold">{b.phone}</span></span></a>
            <a href={b.wa} target="_blank" rel="noopener" className="flex items-center gap-4 rounded-2xl border bg-white p-5 transition hover:border-[#6b2e3a]" style={{ borderColor: LINE }}><span className="grid h-12 w-12 place-items-center rounded-full bg-[#1d1a17] text-white"><WA width="20" height="20" /></span><span><span className="block text-[14px]" style={{ color: MUTED }}>Написать</span><span className="block text-[20px] font-bold">WhatsApp</span></span></a>
          </div>
        </div>
        <div className="rounded-[28px] border bg-white p-6 md:p-10" style={{ borderColor: LINE }}>
          {bk.s.sent ? (
            <div className="py-10 text-center" role="status">
              <CheckDraw className="mx-auto text-[#6b2e3a]" size={84} />
              <p className={`${SERIF} mt-6 text-[40px] italic`}>Заявка отправлена</p>
              <p className="mx-auto mt-3 max-w-[420px] text-[17px] leading-relaxed" style={{ color: MUTED }}>Администратор перезвонит и подтвердит время. В готовом сайте заявка сразу придёт салону в Telegram.</p>
              <button type="button" onClick={() => { bk.reset(); setStep(0); setDay(''); setPart(''); setNote(''); setMaster('Любой свободный') }} className="mt-8 h-12 text-[17px] font-semibold underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex gap-2" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} className="h-1.5 flex-1 rounded-full" style={{ background: i <= step ? PLUM : 'rgba(29,26,23,.1)' }} />)}</div>
              <p className="mt-4 text-[15px] font-semibold" style={{ color: MUTED }}>Шаг {step + 1} из 3</p>
              <h3 ref={head} tabIndex={-1} className={`${SERIF} mb-6 mt-1 text-[34px] font-medium italic outline-none`}>{titles[step]}</h3>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.2 }}>
                  {step === 0 && (<>
                    <p className="text-[16px] font-bold">Услуга</p>
                    <div className="mt-3 flex flex-wrap gap-2">{SVC.map(s => <Opt key={s.t} on={bk.s.svc === s.t} onClick={() => { bk.upd('svc', s.t); setErr('') }}>{s.t}</Opt>)}<Opt on={bk.s.svc === 'Нужна консультация'} onClick={() => bk.upd('svc', 'Нужна консультация')}>Нужна консультация</Opt></div>
                    <p className="mt-7 text-[16px] font-bold">Мастер</p>
                    <div className="mt-3 flex flex-wrap gap-2">{MASTERS.map(m => <Opt key={m} on={master === m} onClick={() => setMaster(m)}>{m}</Opt>)}</div>
                  </>)}
                  {step === 1 && (<>
                    <p className="text-[16px] font-bold">День</p>
                    <div className="mt-3 flex flex-wrap gap-2">{DAY.map(d => <Opt key={d} on={day === d} onClick={() => { setDay(d); setErr('') }}>{d}</Opt>)}</div>
                    <p className="mt-7 text-[16px] font-bold">Время суток</p>
                    <div className="mt-3 flex flex-wrap gap-2">{PART.map(d => <Opt key={d} on={part === d} onClick={() => { setPart(d); setErr('') }}>{d}</Opt>)}</div>
                    {part === 'Вечер' && <p className="mt-4 text-[15px]" style={{ color: MUTED }}>Около 18:00 в салоне больше всего гостей — лучше записаться заранее.</p>}
                  </>)}
                  {step === 2 && (<div className="space-y-5">
                    <div><label htmlFor="ar-name" className="text-[16px] font-bold">Имя</label><input id="ar-name" value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className={inputCls} style={{ borderColor: LINE }} /></div>
                    <div><label htmlFor="ar-phone" className="text-[16px] font-bold">Телефон</label>
                      <input id="ar-phone" value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby={bk.s.err ? 'ar-perr' : undefined} className={inputCls} style={{ borderColor: bk.s.err ? '#c0392b' : LINE }} /></div>
                    {bk.s.err && <p id="ar-perr" className="text-[16px] font-semibold text-[#b3261e]">Проверьте номер: нужно 12 цифр, начиная с +375.</p>}
                    <div><label htmlFor="ar-note" className="text-[16px] font-bold">Пожелания <span className="font-normal" style={{ color: MUTED }}>(необязательно)</span></label><input id="ar-note" value={note} onChange={e => setNote(e.target.value)} placeholder="Например: хочу сохранить длину" className={inputCls} style={{ borderColor: LINE }} /></div>
                    <p className="rounded-2xl p-4 text-[16px]" style={{ background: CREAM }}>{bk.s.svc} · {master} · {day}, {part ? part.toLowerCase() : ''}</p>
                  </div>)}
                </motion.div>
              </AnimatePresence>
              {err && <p className="mt-4 text-[16px] font-semibold text-[#b3261e]" role="alert">{err}</p>}
              <div className="mt-8 flex items-center justify-between gap-4">
                {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="h-14 px-2 text-[17px] font-semibold" style={{ color: MUTED }}>← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-16 items-center gap-2 rounded-full px-8 text-[18px] font-semibold text-white hover:brightness-110 disabled:opacity-60" style={{ background: PLUM }}>{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Записаться'} <ArrowRight size={19} /></button>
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
  ['Сколько длится визит?', 'Зависит от услуги и длины: окрашивание и биозавивка обычно дольше стрижки, особенно на длинных волосах. Точное время скажет администратор при записи.'],
  ['Можно записаться к конкретному мастеру?', 'Да. Выберите мастера в форме или скажите при звонке. Если не важно — запишем к тому, кто свободен.'],
  ['Почему цена — диапазон?', 'Стоимость зависит от длины, густоты и техники. Мастер назовёт точную цену на консультации, до начала работы.'],
  ['Будут ли навязывать уходовые средства?', 'Мастер подскажет, что подойдёт вашим волосам, но покупать ничего не обязательно — клиенты отмечают это в отзывах.'],
  ['Как добраться?', 'Притыцкого, 158 — около 450 метров от метро «Каменная Горка», рядом торговый центр.'],
  ['Как оплатить?', 'Способы оплаты уточняйте по телефону или в WhatsApp.'],
]
function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="px-5 py-24 md:px-10 md:py-28" style={{ background: CREAM }}>
      <div className="mx-auto grid max-w-[1240px] gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Вопросы</Eyebrow>
          <h2 className={`${SERIF} mt-3 text-[clamp(38px,4.6vw,64px)] font-medium leading-[0.98]`}>Частые <span className="italic" style={{ color: PLUM }}>вопросы</span></h2>
          <p className="mt-5 text-[17px]" style={{ color: MUTED }}>Не нашли ответ? <a href={'tel:' + tel(b.phone)} className="font-bold underline underline-offset-4" style={{ color: INK }}>{b.phone}</a></p>
        </div>
        <div className="border-t" style={{ borderColor: LINE }}>
          {FAQ.map(([q, a], i) => (
            <div key={q} className="border-b" style={{ borderColor: LINE }}>
              <h3><button type="button" aria-expanded={open === i} aria-controls={'af-' + i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-[72px] w-full items-center justify-between gap-4 py-4 text-left text-[19px] font-semibold">
                {q}<span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border" style={{ borderColor: LINE, background: open === i ? PLUM : 'transparent', color: open === i ? '#fff' : INK }}>{open === i ? <Minus size={18} /> : <Plus size={18} />}</span>
              </button></h3>
              <AnimatePresence initial={false}>{open === i && <motion.div id={'af-' + i} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><p className="pb-6 text-[17px] leading-relaxed" style={{ color: MUTED }}>{a}</p></motion.div>}</AnimatePresence>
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
    <section id="contact" className="px-5 py-24 md:px-10 md:py-28" style={{ background: PAPER }}>
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Контакты</Eyebrow>
          <h2 className={`${SERIF} mt-3 text-[clamp(38px,4.6vw,64px)] font-medium leading-[0.98]`}>Притыцкого, 158 <span className="block italic" style={{ color: PLUM }}>Каменная Горка</span></h2>
          <ul className="mt-8 space-y-5 text-[18px]">
            <li className="flex items-start gap-3"><MapPin className="mt-1 shrink-0" size={21} style={{ color: PLUM }} /><span>{b.addr}, {b.city}<br /><span style={{ color: MUTED }}>{b.metro}, рядом ТЦ</span></span></li>
            <li className="flex items-start gap-3"><Clock className="mt-1 shrink-0" size={21} style={{ color: PLUM }} /><span>До 21:00<br /><span style={{ color: MUTED }}>полный график уточняйте по телефону</span></span></li>
            <li><a href={'tel:' + tel(b.phone)} className="flex items-center gap-3 text-[26px] font-bold"><Phone size={21} style={{ color: PLUM }} />{b.phone}</a></li>
            <li className="flex flex-wrap gap-x-6 gap-y-3">
              <a href={b.wa} target="_blank" rel="noopener" className="flex items-center gap-2 font-semibold hover:underline"><WA width="20" height="20" style={{ color: PLUM }} />WhatsApp</a>
              <a href={b.ig} target="_blank" rel="noopener" className="flex items-center gap-2 font-semibold hover:underline"><IG width="20" height="20" style={{ color: PLUM }} />{b.igName}</a>
            </li>
          </ul>
          <a href={`https://yandex.by/maps/org/${b.oid}/`} target="_blank" rel="noopener" className="mt-8 inline-flex h-14 items-center gap-2 rounded-full border px-7 text-[17px] font-semibold hover:bg-[#1d1a17] hover:text-white" style={{ borderColor: INK }}>Построить маршрут <ArrowUpRight size={18} /></a>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[28px] border md:h-[480px]" style={{ borderColor: LINE }}><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

/* ---------------- header ---------------- */
const NAV = [['#services', 'Услуги'], ['#advisor', 'Подбор'], ['#reviews', 'Отзывы'], ['#how', 'Как проходит'], ['#contact', 'Контакты']]
function useActive() {
  const [a, setA] = useState('')
  useEffect(() => {
    const els = ['#services', '#advisor', '#reviews', '#how', '#bot', '#book', '#faq', '#contact'].map(h => document.querySelector(h)).filter(Boolean)
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setA('#' + e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [])
  return a === '#bot' || a === '#book' ? '#how' : a === '#faq' ? '#contact' : a
}
function Header() {
  const active = useActive()
  return (
    <header className="sticky top-0 z-50 border-b backdrop-blur-md" style={{ borderColor: LINE, background: 'rgba(244,238,230,.88)' }}>
      <div className="mx-auto flex h-[64px] max-w-[1320px] items-center justify-between gap-4 px-4 md:h-[72px] md:px-10">
        <a href="#top" className="min-w-0 leading-none" aria-label="Ardanel — наверх">
          <span className={`${SERIF} block text-[28px] font-semibold italic leading-none md:text-[32px]`}>Ardanel</span>
          <span className="mt-0.5 block text-[12px] font-semibold uppercase tracking-[.16em]" style={{ color: MUTED }}>салон · Каменная Горка</span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([h, t]) => <a key={h} href={h} aria-current={active === h ? 'true' : undefined} className="relative rounded-full px-4 py-2 text-[16px] font-semibold transition-colors" style={{ color: active === h ? INK : MUTED }}>{t}{active === h && <motion.span layoutId="ar-nav" className="absolute inset-0 -z-10 rounded-full bg-white" />}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <a href={'tel:' + tel(b.phone)} className="hidden text-[17px] font-bold xl:inline">{b.phone}</a>
          <a href={'tel:' + tel(b.phone)} className="grid h-11 w-11 place-items-center rounded-full border sm:hidden" style={{ borderColor: INK }} aria-label="Позвонить"><Phone size={18} /></a>
          <a href="#book" className="hidden h-11 items-center rounded-full px-6 text-[16px] font-semibold text-white sm:inline-flex hover:brightness-110" style={{ background: PLUM }}>Записаться</a>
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
      <div className="font-['Manrope',sans-serif] text-[18px]" style={{ background: CREAM, color: INK, '--sel': PLUM, '--selc': '#fff' }}>
        <Ribbon name={b.name} bg={INK} fg={CREAM} />
        <Header />
        <main>
          <Hero lite={lite} />
          <Services />
          <Advisor />
          <CurlLine />
          <How />
          <Bot />
          <Book />
          <Faq />
          <Contact />
        </main>
        <footer className="border-t px-5 py-10 text-[16px] md:px-10" style={{ borderColor: LINE, color: MUTED, background: PAPER }}>
          <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4"><span>© 2026 {b.name} · Концепт сайта — Артём</span><span>{b.addr}, {b.city}</span></div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#f4eee6]/95 backdrop-blur border-t border-black/10" callCls="rounded-full border border-[#1d1a17] text-[#1d1a17] text-[18px]" bookCls="rounded-full bg-[#6b2e3a] text-white text-[18px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
