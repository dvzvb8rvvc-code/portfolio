import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useInView, AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, MapPin, Clock, Star, Plus, Minus, Check, Send, Bell, MessageCircle, RotateCcw } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, useIsMobile, IG } from '../lib/kit'

const Scene = lazy(() => import('./chizhshina3d'))

const b = {
  name: 'Шиномонтаж на Чижовке', short: 'Шиномонтаж · Чижовка', addr: 'ул. Уборевича, у ост. «Чижовка-2»', city: 'Минск',
  phone: '+375 29 657-81-21', ig: 'https://instagram.com/globaltreydsystem', igName: '@globaltreydsystem',
  rating: '5,0', ratings: 176, reviews: 66, oid: '15662304063', slug: 'chizhshina',
}
const BG = '#111214', PANEL = '#1a1b1e', LINE = 'rgba(255,255,255,.1)', Y = '#ffd21f'
const DISP = "font-['Oswald',sans-serif]", MONO = "font-['JetBrains_Mono',monospace]"
const go = id => { const el = document.querySelector(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { offset: -72 }) : el.scrollIntoView({ behavior: 'smooth' }) }
const pick = list => { window.dispatchEvent(new CustomEvent('cz-pick', { detail: list })); go('#book') }
const Eyebrow = ({ children }) => <p className={`${MONO} text-[14px] font-semibold uppercase tracking-[.16em]`} style={{ color: Y }}>{children}</p>
const H2 = ({ children, className = '' }) => <h2 className={`${DISP} text-[clamp(36px,5vw,72px)] font-semibold uppercase leading-[0.98] tracking-[-0.01em] ${className}`}>{children}</h2>

/* ---------------- split-flap board ---------------- */
const ABC = ' АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЫЬЭЮЯ0123456789-,.:~«»'
function Cell({ ch }) {
  const reduce = useReducedMotion()
  const [cur, setCur] = useState(' ')
  const left = useRef(0)
  useEffect(() => {
    if (reduce) { setCur(ch); return }
    left.current = 3 + Math.floor(Math.random() * 6)
    let id
    const tick = () => {
      left.current--
      if (left.current <= 0) { setCur(ch); return }
      setCur(ABC[1 + Math.floor(Math.random() * (ABC.length - 1))])
      id = setTimeout(tick, 55)
    }
    id = setTimeout(tick, Math.random() * 160)
    return () => clearTimeout(id)
  }, [ch, reduce])
  return (
    <span className="relative grid aspect-[3/4] place-items-center overflow-hidden rounded-[3px] bg-[#1d1e22] shadow-[inset_0_-2px_0_rgba(0,0,0,.5)] [perspective:200px]">
      <motion.span key={cur} initial={{ rotateX: 80, opacity: 0.5 }} animate={{ rotateX: 0, opacity: 1 }} transition={{ duration: 0.09 }} className="block origin-bottom leading-none">{cur === ' ' ? ' ' : cur}</motion.span>
      <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-black/70" />
    </span>
  )
}
const W = 20
const BOARD = [
  ['ПЕРЕОБУВКА 4 КОЛЁС', '58,5 BYN ПО ПРАЙСУ'],
  ['РЕМОНТ ПРОКОЛА', '26 BYN ПО ПРАЙСУ'],
  ['БАЛАНСИРОВКА', '32,5 BYN ПО ПРАЙСУ'],
  ['ПРАВКА ДИСКА', '50 BYN ПО ПРАЙСУ'],
  ['ЧИЖОВКА-2', 'РАБОТАЕМ ДО 20:00'],
]
const pad = s => (s + ' '.repeat(W)).slice(0, W)
function Board() {
  const ref = useRef(null)
  const seen = useInView(ref)
  const [i, setI] = useState(0)
  useEffect(() => { if (!seen) return; const t = setInterval(() => setI(v => (v + 1) % BOARD.length), 4200); return () => clearInterval(t) }, [seen])
  return (
    <div ref={ref} className="rounded-xl border p-3 md:p-4" style={{ borderColor: LINE, background: '#0b0c0d' }} aria-label={BOARD.map(r => r.join(' — ')).join('; ')} role="img">
      <div className="mb-2 flex items-center justify-between px-1">
        <span className={`${MONO} text-[12px] uppercase tracking-[.2em] text-white/50`}>Табло<span className="hidden sm:inline"> · цены по прайсу на Яндекс Картах</span></span>
        <span className="flex gap-1.5" aria-hidden="true">{BOARD.map((_, k) => <span key={k} className="h-1.5 w-1.5 rounded-full" style={{ background: k === i ? Y : 'rgba(255,255,255,.2)' }} />)}</span>
      </div>
      {BOARD[i].map((row, r) => (
        <div key={r} className={`${MONO} mt-1.5 grid gap-[3px] text-[clamp(13px,1.9vw,24px)] font-bold`} style={{ gridTemplateColumns: `repeat(${W}, minmax(0,1fr))`, color: r === 1 ? Y : '#f2f2f2' }}>
          {[...pad(row)].map((c, k) => <Cell key={k} ch={c} />)}
        </div>
      ))}
    </div>
  )
}

/* ---------------- hero + balancing toy ---------------- */
function LiteTread({ mm }) {
  const h = mm * 9
  return (
    <svg viewBox="0 0 320 220" className="absolute inset-0 m-auto h-full w-full max-w-[420px]" aria-hidden="true">
      <rect x="20" y="150" width="280" height="40" fill="#141517" />
      {[30, 95, 160, 225].map((x, i) => <rect key={i} x={x} y={150 - h} width="50" height={h} fill="#1b1c1f" />)}
      {[80, 145, 210].map(x => <rect key={x} x={x + 3} y={150 - 14} width="9" height="14" fill="#2a2b2f" />)}
      <rect x="152" y={20} width="6" height={130 - 20} fill="#d8dde3" /><rect x="110" y={150 - h - 8} width="90" height="8" fill="#d8dde3" />
      <circle cx="155" cy="30" r="24" fill={Y} />
    </svg>
  )
}
function treadAdvice(mm, winter) {
  if (mm <= 1.6) return { c: '#ff7a6b', t: 'Пора менять', d: 'Протектор стёрт до индикаторов износа — 1,6 мм и меньше. По ПДД ездить на таких шинах нельзя.' }
  if (winter && mm < 4) return { c: '#ff7a6b', t: 'Для зимы мало', d: 'Производители зимних шин обычно советуют не меньше 4 мм — иначе резина хуже держит на снегу и в каше.' }
  if (mm < 3) return { c: Y, t: 'Скоро замена', d: 'Протектора осталось немного: на мокрой дороге сцепление заметно хуже. Покажите шины мастеру.' }
  if (mm < 6) return { c: Y, t: 'Пока можно ездить', d: 'Но шины уже поработали. Проверяйте износ каждый сезон — и смотрите, равномерно ли он идёт.' }
  return { c: '#6ee7a0', t: 'Протектор в порядке', d: 'Глубины достаточно. Неравномерный износ — повод проверить давление и балансировку.' }
}
function TreadGauge({ lite, mob }) {
  const ref = useRef(null)
  const near = useInView(ref, { margin: '150px 0px' })
  const [mm, setMm] = useState(7)
  const [winter, setWinter] = useState(true)
  const depth = useRef(7)
  const a = treadAdvice(mm, winter)
  const set = v => { setMm(v); depth.current = v }
  return (
    <div ref={ref} className="rounded-2xl border p-4 md:p-5" style={{ borderColor: LINE, background: PANEL }}>
      <div className="relative h-[250px] md:h-[330px]">
        {lite ? <LiteTread mm={mm} /> : near && <Suspense fallback={<LiteTread mm={mm} />}><Scene depth={depth} active={near} scale={mob ? 0.8 : 1} /></Suspense>}
        <span className={`${MONO} absolute left-1 top-1 rounded bg-black/60 px-2 py-1 text-[12px] uppercase tracking-[.14em] text-white/70`}>Глубиномер протектора</span>
        <span className={`${DISP} absolute right-2 top-1 text-[44px] font-bold leading-none tabular-nums`} style={{ color: a.c }} aria-hidden="true">{mm.toFixed(1).replace('.', ',')}<span className="ml-1 text-[18px] text-white/60">мм</span></span>
      </div>
      <div className="mt-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor="cz-mm" className="text-[16px] font-semibold">Сколько осталось протектора?</label>
          <div className="flex rounded-md border border-white/15 p-0.5" role="group" aria-label="Тип шин">
            {[['Зимние', true], ['Летние', false]].map(([t, w]) => <button key={t} type="button" aria-pressed={winter === w} onClick={() => setWinter(w)} className={`h-9 rounded px-3 text-[14px] font-bold ${winter === w ? 'bg-[#ffd21f] text-black' : 'text-white/70 hover:text-white'}`}>{t}</button>)}
          </div>
        </div>
        <input id="cz-mm" type="range" min="1" max="9" step="0.1" value={mm} onChange={e => set(+e.target.value)} aria-valuetext={mm.toFixed(1) + ' мм'} className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full accent-[#ffd21f]" style={{ background: 'linear-gradient(90deg, #ff7a6b 0 8%, #ffd21f 8% 62%, #6ee7a0 62%)' }} />
        <div className={`${MONO} relative mt-1 h-4 text-[12px] text-white/45`} aria-hidden="true"><span className="absolute left-0">1 мм</span><span className="absolute left-[7.5%] -translate-x-1/2 pl-6">1,6</span><span className="absolute left-[37.5%] -translate-x-1/2">4</span><span className="absolute left-[62.5%] -translate-x-1/2">6</span><span className="absolute right-0">9</span></div>
        <div className="mt-3 rounded-lg border p-4" style={{ borderColor: a.c + '66' }} aria-live="polite">
          <p className="text-[17px] font-bold" style={{ color: a.c }}>{a.t}</p>
          <p className="mt-1 text-[15px] leading-relaxed text-white/70">{a.d}</p>
          <button type="button" onClick={() => pick(['Не знаю — посмотрите на месте'])} className="mt-3 inline-flex h-10 items-center gap-1.5 text-[15px] font-bold underline decoration-[#ffd21f] underline-offset-4">Записаться на осмотр шин <ArrowRight size={15} /></button>
        </div>
        <p className="mt-2 text-[13px] text-white/45">Нет глубиномера? Сравните протектор с индикаторами износа в канавках — или покажите шины мастеру.</p>
      </div>
    </div>
  )
}
function Hero({ lite }) {
  const mob = useIsMobile()
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-16 pt-8 md:px-10 md:pb-24 md:pt-12" style={{ background: BG }}>
      <div aria-hidden="true" className="absolute inset-0 opacity-[.5]" style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent 0 120px, rgba(255,210,31,.05) 120px 122px)' }} />
      <div className="relative mx-auto max-w-[1320px]">
        <Board />
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className={`${MONO} flex flex-wrap gap-x-3 text-[14px] uppercase tracking-[.12em] text-white/60`}><span style={{ color: Y }}>Шиномонтаж</span><span>/</span><span>{b.addr}</span></p>
            <h1 className={`${DISP} mt-4 text-[clamp(48px,7.4vw,112px)] font-bold uppercase leading-[0.9] tracking-[-0.015em]`}>
              <motion.span className="block" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease: [0.2, 0, 0, 1] }}>Шиномонтаж</motion.span>
              <motion.span className="block" style={{ color: Y }} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: [0.2, 0, 0, 1] }}>на Чижовке</motion.span>
            </h1>
            <p className="mt-6 max-w-[540px] text-[18px] leading-relaxed text-white/75 md:text-[19px]">Переобувка, балансировка, ремонт проколов и правка дисков, горячая вулканизация, хранение шин. В отзывах пишут: ремонт и переобувка — около 30 минут.</p>
            <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-6 inline-flex flex-wrap items-center gap-2 text-[17px] font-semibold hover:underline"><Star size={19} fill={Y} stroke={Y} />{b.rating} · {b.ratings} оценок · {b.reviews} отзывов на Яндекс Картах</a>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#book" className="inline-flex h-16 items-center justify-center gap-2 rounded-md px-8 text-[18px] font-bold text-black hover:brightness-110" style={{ background: Y }}>Записаться на время <ArrowRight size={19} /></a>
              <a href={'tel:' + tel(b.phone)} className="inline-flex h-16 items-center justify-center gap-3 rounded-md border border-white/25 px-7 text-[18px] font-bold hover:bg-white hover:text-black"><Phone size={19} />{b.phone}</a>
            </div>
            <p className="mt-4 text-[15px] text-white/55">Работаем до 20:00 · можно и без записи, но по записи — без очереди</p>
          </div>
          <TreadGauge lite={lite} mob={mob} />
        </div>
      </div>
    </section>
  )
}

/* ---------------- calculator (useful feature) ---------------- */
const PRICE = [
  { k: 'swap', t: 'Комплексная переобувка 4 колёс', p: 58.5, unit: 'комплект', d: 'Снять-поставить, шиномонтаж, балансировка в комплексе — состав уточнит мастер.' },
  { k: 'bal', t: 'Балансировка', p: 32.5, unit: 'услуга', d: 'Если колёса уже на дисках и бьёт руль на скорости.' },
  { k: 'fix', t: 'Ремонт прокола', p: 26, unit: 'прокол', q: true, d: 'Найдём место утечки — бывает, что их несколько.' },
  { k: 'hot', t: 'Горячая вулканизация', p: 82.5, unit: 'ремонт', q: true, d: 'Для боковых порезов и серьёзных повреждений.' },
  { k: 'rim', t: 'Правка диска', p: 50, unit: 'диск', q: true, d: 'После ямы или удара о бордюр.' },
  { k: 'store', t: 'Хранение шин', p: 80, unit: 'по прайсу', d: 'Сдайте сезонный комплект — условия и срок уточните.' },
]
const fmt = n => n.toFixed(1).replace('.0', '').replace('.', ',')
function Stepper({ v, set, label }) {
  return (
    <span className="inline-flex items-center rounded-md border border-white/15">
      <button type="button" aria-label={'Меньше: ' + label} onClick={() => set(Math.max(1, v - 1))} className="grid h-11 w-11 place-items-center hover:bg-white/10"><Minus size={16} /></button>
      <span className={`${MONO} w-8 text-center text-[17px] font-bold`} aria-live="polite">{v}</span>
      <button type="button" aria-label={'Больше: ' + label} onClick={() => set(Math.min(4, v + 1))} className="grid h-11 w-11 place-items-center hover:bg-white/10"><Plus size={16} /></button>
    </span>
  )
}
function PriceRow({ it, on, qty, toggle, setQty }) {
  return (
    <li className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 border-b px-5 py-5 sm:grid-cols-[auto_1fr_auto_auto_auto] md:px-7" style={{ borderColor: LINE }}>
      <button type="button" role="checkbox" aria-checked={on} aria-label={it.t} onClick={toggle} className="grid h-8 w-8 place-items-center rounded-md border-2 transition" style={{ borderColor: on ? Y : 'rgba(255,255,255,.3)', background: on ? Y : 'transparent' }}>{on && <Check size={18} color="#000" strokeWidth={3} />}</button>
      <button type="button" onClick={toggle} className="text-left"><span className="block text-[18px] font-bold">{it.t}</span><span className="mt-0.5 block text-[15px] leading-snug text-white/60">{it.d}</span></button>
      <span className={it.q && on ? 'col-start-2 sm:col-start-auto' : 'hidden sm:block'}>{it.q && on ? <Stepper v={qty} set={setQty} label={it.t} /> : null}</span>
      <div className="col-start-2 flex items-center justify-between gap-3 sm:contents">
      <span className={`${MONO} text-[19px] font-bold sm:text-right`}>{fmt(it.p)} <span className="text-[14px] text-white/50">BYN<span className="hidden sm:inline"> / {it.unit}</span></span></span>
      <button type="button" onClick={() => pick([it.t])} className="inline-flex h-11 w-fit items-center gap-1.5 rounded-md border border-white/20 px-4 text-[15px] font-semibold hover:border-[#ffd21f] hover:bg-[#ffd21f] hover:text-black">Записаться <ArrowRight size={15} /></button></div>
    </li>
  )
}
function Calc() {
  const [sel, setSel] = useState({ swap: true })
  const [qty, setQty] = useState({ fix: 1, hot: 1, rim: 1 })
  const chosen = PRICE.filter(p => sel[p.k])
  const total = chosen.reduce((s, p) => s + p.p * (p.q ? qty[p.k] : 1), 0)
  return (
    <section id="price" className="px-5 py-24 md:px-10 md:py-32" style={{ background: BG }}>
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Цены и расчёт</Eyebrow>
        <div className="mt-3 grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <H2>Посчитайте <span style={{ color: Y }}>до приезда</span></H2>
          <p className="text-[17px] leading-relaxed text-white/65">Цены — из прайса на Яндекс Картах. Итог зависит от радиуса и состояния колёс, точную сумму назовёт мастер.</p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <ul className="overflow-hidden rounded-xl border" style={{ borderColor: LINE, background: PANEL }}>
            {PRICE.map(it => <PriceRow key={it.k} it={it} on={!!sel[it.k]} qty={qty[it.k]} toggle={() => setSel(s => ({ ...s, [it.k]: !s[it.k] }))} setQty={v => setQty(q => ({ ...q, [it.k]: v }))} />)}
          </ul>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-xl p-7" style={{ background: Y, color: '#000' }}>
              <p className={`${MONO} text-[13px] font-bold uppercase tracking-[.16em]`}>Ориентир по прайсу</p>
              <p className={`${DISP} mt-2 text-[72px] font-bold leading-none tabular-nums`}>{fmt(total)}<span className="ml-2 text-[28px]">BYN</span></p>
              <ul className="mt-4 space-y-1 text-[15px] font-medium">{chosen.length ? chosen.map(p => <li key={p.k}>· {p.t}{p.q ? ` × ${qty[p.k]}` : ''}</li>) : <li>Отметьте услуги слева</li>}</ul>
              <button type="button" disabled={!chosen.length} onClick={() => pick(chosen.map(p => p.t + (p.q && qty[p.k] > 1 ? ` ×${qty[p.k]}` : '')))} className="mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-md bg-black text-[17px] font-bold text-white hover:bg-[#222] disabled:opacity-40">Записаться с этим набором <ArrowRight size={18} /></button>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-white/55">Не знаете, что нужно? Выберите «Не знаю» в записи — мастер посмотрит на месте.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const HOW = [
  ['01', 'Запись', 'Выберите день и время — или просто приезжайте, но по записи без очереди.'],
  ['02', 'Приезд', 'Улица Уборевича, у остановки «Чижовка-2». Точка — на карте ниже.'],
  ['03', 'Работа', 'Переобувка и ремонт прокола, по отзывам, — около 30 минут.'],
  ['04', 'Проверка', 'Балансировка и затяжка колёс. Если на дороге что-то беспокоит — позвоните мастеру.'],
]
function How() {
  return (
    <section id="how" className="border-t px-5 py-24 md:px-10 md:py-32" style={{ background: '#0d0e10', borderColor: LINE }}>
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Как это работает</Eyebrow>
        <H2 className="mt-3">От записи <span style={{ color: Y }}>до дороги</span></H2>
        <ol className="mt-14 grid gap-4 md:grid-cols-4">
          {HOW.map(([n, t, d], i) => (
            <Reveal as="li" key={n} delay={i * 0.06} className="relative rounded-xl border p-7" style={{ borderColor: LINE, background: PANEL }}>
              <span className={`${MONO} text-[15px] font-bold`} style={{ color: Y }}>{n}</span>
              <h3 className={`${DISP} mt-6 text-[28px] font-semibold uppercase`}>{t}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-white/65">{d}</p>
              {i < 3 && <span aria-hidden="true" className="absolute -right-3 top-1/2 hidden h-px w-6 md:block" style={{ background: Y }} />}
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
    <section id="reviews" className="px-5 py-24 md:px-10 md:py-32" style={{ background: BG }}>
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Отзывы</Eyebrow>
        <div className="mt-6 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-xl p-8" style={{ background: Y, color: '#000' }}>
            <p className={`${DISP} text-[120px] font-bold leading-[0.85]`}>{b.rating}</p>
            <p className="mt-4 flex gap-1" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={22} fill="#000" stroke="#000" />)}</p>
            <p className="mt-4 text-[18px] font-semibold">{b.ratings} оценок и {b.reviews} отзывов на Яндекс Картах</p>
            <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 text-[16px] font-bold underline underline-offset-4">Читать отзывы <ArrowUpRight size={17} /></a>
          </div>
          <div className="grid gap-4">
            {[
              ['Быстро и по делу', 'Ремонт и переобувка — около получаса, цена устраивает.'],
              ['Нашли вторую утечку', 'При ремонте прокола мастер обнаружил и устранил ещё одно место, где уходил воздух.'],
              ['Гарантия на ремонт', 'В отзывах упоминают гарантию на месяц — условия уточните у мастера.'],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.06} className="rounded-xl border p-6 md:p-7" style={{ borderColor: LINE, background: PANEL }}>
                <p className={`${DISP} text-[24px] font-semibold uppercase`}>{t}</p>
                <p className="mt-2 text-[17px] leading-relaxed text-white/70">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- telegram bot ---------------- */
function Bot() {
  return (
    <section id="bot" className="px-5 pb-24 md:px-10" style={{ background: BG }}>
      <div className="mx-auto grid max-w-[1240px] items-center gap-8 rounded-xl border p-8 md:grid-cols-[auto_1fr_auto] md:p-10" style={{ borderColor: 'rgba(255,210,31,.4)', background: 'linear-gradient(120deg, #1a1b1e, #23210f)' }}>
        <span className="grid h-16 w-16 place-items-center rounded-xl" style={{ background: Y, color: '#000' }}><Send size={28} /></span>
        <div>
          <h2 className={`${DISP} text-[clamp(30px,3.6vw,48px)] font-semibold uppercase leading-none`}>Запись через Telegram-бот</h2>
          <p className="mt-3 max-w-[620px] text-[17px] leading-relaxed text-white/75">Три касания — и вы записаны. Бот напомнит за 2 часа до визита, а мастер сразу получит запись в Telegram.</p>
          <p className={`${MONO} mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] uppercase tracking-[.12em] text-white/55`}><span className="inline-flex items-center gap-1.5"><Send size={14} />3 касания</span><span className="inline-flex items-center gap-1.5"><Bell size={14} />напомнит за 2 ч</span><span className="inline-flex items-center gap-1.5"><MessageCircle size={14} />заявка у мастера</span></p>
        </div>
        <a href={`/portfolio/bot/?b=${b.slug}`} target="_blank" rel="noopener" className="inline-flex h-14 items-center justify-center gap-2 rounded-md px-7 text-[17px] font-bold text-black hover:brightness-110" style={{ background: Y }}>Посмотреть бота <ArrowUpRight size={18} /></a>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const SVC_LIST = [...PRICE.map(p => p.t), 'Не знаю — посмотрите на месте']
const RAD = ['R13–R14', 'R15', 'R16', 'R17', 'R18', 'R19+']
const PART = ['Утро', 'День', 'Вечер, до 20:00']
const DAYN = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб']
function days() { const out = []; const d = new Date(); for (let i = 0; i < 6; i++) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i); out.push({ k: x.toDateString(), top: i === 0 ? 'Сегодня' : i === 1 ? 'Завтра' : DAYN[x.getDay()], num: x.getDate() + '.' + String(x.getMonth() + 1).padStart(2, '0') }) } return out }
function Chip({ on, onClick, children, className = '' }) {
  return <button type="button" aria-pressed={!!on} onClick={onClick} className={`min-h-[52px] rounded-md border px-4 py-2.5 text-left text-[16px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd21f] ${on ? 'border-[#ffd21f] bg-[#ffd21f] text-black' : 'border-white/15 bg-white/[.03] hover:border-white/50'} ${className}`}>{children}</button>
}
const inputCls = 'mt-2 h-16 w-full rounded-md border bg-white/[.04] px-5 text-[18px] text-white outline-none placeholder:text-white/35 focus:border-[#ffd21f]'
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0), [svcs, setSvcs] = useState([]), [rad, setRad] = useState(''), [day, setDay] = useState(''), [part, setPart] = useState(''), [err, setErr] = useState('')
  const [D] = useState(days)
  const head = useRef(null)
  useEffect(() => { if (step) head.current?.focus() }, [step])
  useEffect(() => { const h = e => { setSvcs(e.detail); setStep(0); setErr('') }; window.addEventListener('cz-pick', h); return () => window.removeEventListener('cz-pick', h) }, [])
  const toggle = s => { setErr(''); setSvcs(l => l.some(x => x.startsWith(s)) ? l.filter(x => !x.startsWith(s)) : [...l, s]) }
  const next = e => {
    e.preventDefault()
    if (step === 0 && !svcs.length) return setErr('Отметьте хотя бы одну услугу')
    if (step === 1 && (!day || !part)) return setErr('Выберите день и время')
    setErr(''); if (step < 2) setStep(step + 1); else bk.submit()
  }
  const dayLabel = D.find(x => x.k === day)
  const titles = ['Что сделать', 'Когда приехать', 'Куда перезвонить']
  return (
    <section id="book" className="border-t px-5 py-24 md:px-10 md:py-32" style={{ background: '#0d0e10', borderColor: LINE }}>
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <Eyebrow>Запись</Eyebrow>
          <H2 className="mt-3">Запись <span style={{ color: Y }}>на шиномонтаж</span></H2>
          <p className="mt-6 max-w-[400px] text-[17px] leading-relaxed text-white/70">Три шага. Мастер перезвонит и подтвердит время — приедете без очереди и без спешки.</p>
          <a href={'tel:' + tel(b.phone)} className="mt-8 flex items-center gap-5 rounded-xl border p-6 hover:border-[#ffd21f]" style={{ borderColor: LINE, background: PANEL }}>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-md text-black" style={{ background: Y }}><Phone size={24} /></span>
            <span><span className="block text-[15px] text-white/60">Или позвоните</span><span className="block text-[21px] font-bold sm:text-[24px]">{b.phone}</span></span>
          </a>
        </div>
        <div className="rounded-xl border p-6 md:p-10" style={{ borderColor: LINE, background: PANEL }}>
          {bk.s.sent ? (
            <div className="py-10 text-center" role="status">
              <CheckDraw className="mx-auto text-[#ffd21f]" size={84} />
              <p className={`${DISP} mt-6 text-[36px] font-semibold uppercase`}>Заявка принята</p>
              <p className="mx-auto mt-3 max-w-[440px] text-[17px] leading-relaxed text-white/75">Мастер перезвонит и подтвердит время. В готовом сайте заявка сразу придёт вам в Telegram.</p>
              <button type="button" onClick={() => { bk.reset(); setStep(0); setSvcs([]); setRad(''); setDay(''); setPart('') }} className="mt-8 inline-flex h-12 items-center gap-2 text-[17px] font-bold underline underline-offset-4"><RotateCcw size={16} />Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex gap-2" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} className="h-1 flex-1" style={{ background: i <= step ? Y : 'rgba(255,255,255,.12)' }} />)}</div>
              <p className={`${MONO} mt-4 text-[14px] text-white/55`}>ШАГ {step + 1} / 3</p>
              <h3 ref={head} tabIndex={-1} className={`${DISP} mb-6 mt-1 text-[30px] font-semibold uppercase outline-none`}>{titles[step]}</h3>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.2 }}>
                  {step === 0 && (<>
                    <div className="grid gap-2 sm:grid-cols-2">{SVC_LIST.map(s => <Chip key={s} on={svcs.some(x => x.startsWith(s))} onClick={() => toggle(s)}>{s}</Chip>)}</div>
                    <p className="mt-6 text-[16px] font-bold">Радиус колёс <span className="font-normal text-white/50">(если знаете)</span></p>
                    <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">{RAD.map(r => <Chip key={r} on={rad === r} onClick={() => setRad(rad === r ? '' : r)} className="text-center">{r}</Chip>)}</div>
                  </>)}
                  {step === 1 && (<>
                    <p className="text-[16px] font-bold">День</p>
                    <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">{D.map(d => <Chip key={d.k} on={day === d.k} onClick={() => { setDay(d.k); setErr('') }} className="text-center"><span className="block text-[14px] font-medium opacity-75">{d.top}</span><span className={`${MONO} block text-[17px]`}>{d.num}</span></Chip>)}</div>
                    <p className="mt-6 text-[16px] font-bold">Время</p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">{PART.map(p => <Chip key={p} on={part === p} onClick={() => { setPart(p); setErr('') }}>{p}</Chip>)}</div>
                    <p className="mt-4 text-[15px] text-white/55">Точное время мастер подтвердит по телефону.</p>
                  </>)}
                  {step === 2 && (<div className="space-y-5">
                    <div><label htmlFor="cz-name" className="text-[16px] font-bold">Имя</label><input id="cz-name" value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className={inputCls + ' border-white/15'} /></div>
                    <div><label htmlFor="cz-phone" className="text-[16px] font-bold">Телефон</label>
                      <input id="cz-phone" value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby={bk.s.err ? 'cz-perr' : undefined} className={inputCls + (bk.s.err ? ' border-[#ff7a6b]' : ' border-white/15')} /></div>
                    {bk.s.err && <p id="cz-perr" className="text-[16px] font-semibold text-[#ff9a8f]">Проверьте номер: нужно 12 цифр, начиная с +375.</p>}
                    <p className="rounded-md bg-white/[.05] p-4 text-[16px] text-white/85">{svcs.join(', ')}{rad ? ' · ' + rad : ''} · {dayLabel ? dayLabel.top + ' ' + dayLabel.num : ''}, {part.toLowerCase()}</p>
                  </div>)}
                </motion.div>
              </AnimatePresence>
              {err && <p className="mt-4 text-[16px] font-semibold text-[#ff9a8f]" role="alert">{err}</p>}
              <div className="mt-8 flex items-center justify-between gap-4">
                {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="h-14 px-2 text-[17px] font-semibold text-white/70 hover:text-white">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-16 items-center gap-2 rounded-md px-8 text-[18px] font-bold text-black hover:brightness-110 disabled:opacity-60" style={{ background: Y }}>{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Записаться'} <ArrowRight size={19} /></button>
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
  ['Можно приехать без записи?', 'Да. Но по записи вы приедете к своему времени и не будете ждать, особенно в сезон переобувки.'],
  ['Сколько это займёт?', 'По отзывам клиентов, переобувка и ремонт прокола — около 30 минут. Точнее скажет мастер.'],
  ['Почему цена может отличаться от прайса?', 'Прайс — ориентир. Итог зависит от радиуса, типа дисков и состояния колёс; мастер назовёт сумму до начала работы.'],
  ['После переобувки бьёт руль — что делать?', 'Позвоните мастеру: чаще всего помогает повторная балансировка или проверка затяжки.'],
  ['Можно оставить шины на хранение?', 'Да, хранение есть в прайсе. Условия и срок уточняйте по телефону.'],
  ['Где точно находитесь и как оплатить?', 'Улица Уборевича, у остановки «Чижовка-2» — точка на карте ниже. Способы оплаты уточняйте по телефону.'],
]
function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="px-5 py-24 md:px-10 md:py-28" style={{ background: BG }}>
      <div className="mx-auto grid max-w-[1240px] gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Вопросы</Eyebrow>
          <H2 className="mt-3">Частые вопросы</H2>
          <p className="mt-5 text-[17px] text-white/65">Не нашли ответ? <a href={'tel:' + tel(b.phone)} className="font-bold text-white underline decoration-[#ffd21f] underline-offset-4">{b.phone}</a></p>
        </div>
        <div className="border-t" style={{ borderColor: LINE }}>
          {FAQ.map(([q, a], i) => (
            <div key={q} className="border-b" style={{ borderColor: LINE }}>
              <h3><button type="button" aria-expanded={open === i} aria-controls={'cf-' + i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-[72px] w-full items-center justify-between gap-4 py-4 text-left text-[19px] font-bold">
                {q}<span className="grid h-10 w-10 shrink-0 place-items-center rounded-md" style={{ background: open === i ? Y : 'rgba(255,255,255,.07)', color: open === i ? '#000' : '#fff' }}>{open === i ? <Minus size={18} /> : <Plus size={18} />}</span>
              </button></h3>
              <AnimatePresence initial={false}>{open === i && <motion.div id={'cf-' + i} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><p className="pb-6 text-[17px] leading-relaxed text-white/70">{a}</p></motion.div>}</AnimatePresence>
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
    <section id="contact" className="border-t px-5 py-24 md:px-10 md:py-28" style={{ background: '#0d0e10', borderColor: LINE }}>
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Контакты</Eyebrow>
          <H2 className="mt-3">Уборевича, <span style={{ color: Y }}>Чижовка-2</span></H2>
          <ul className="mt-8 space-y-5 text-[18px]">
            <li className="flex items-start gap-3"><MapPin className="mt-1 shrink-0" size={21} style={{ color: Y }} /><span>{b.addr}, {b.city}<br /><span className="text-white/55">номер дома на карточке не указан — ориентируйтесь по карте</span></span></li>
            <li className="flex items-start gap-3"><Clock className="mt-1 shrink-0" size={21} style={{ color: Y }} /><span>До 20:00<br /><span className="text-white/55">полный график уточняйте по телефону</span></span></li>
            <li><a href={'tel:' + tel(b.phone)} className="flex items-center gap-3 text-[26px] font-bold"><Phone size={21} style={{ color: Y }} />{b.phone}</a></li>
            <li><a href={b.ig} target="_blank" rel="noopener" className="flex items-center gap-3 font-semibold hover:underline"><IG width="21" height="21" style={{ color: Y }} />Instagram {b.igName}</a></li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-md px-7 text-[17px] font-bold text-black" style={{ background: Y }}><Phone size={19} />Позвонить</a>
            <a href={`https://yandex.by/maps/org/${b.oid}/`} target="_blank" rel="noopener" className="inline-flex h-14 items-center gap-2 rounded-md border border-white/25 px-6 text-[17px] font-semibold hover:bg-white hover:text-black">Маршрут <ArrowUpRight size={18} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-xl border md:h-[480px]" style={{ borderColor: LINE }}><MapFrame oid={b.oid} dark /></div>
      </div>
    </section>
  )
}

/* ---------------- header ---------------- */
const NAV = [['#price', 'Цены'], ['#how', 'Как это работает'], ['#reviews', 'Отзывы'], ['#book', 'Запись'], ['#contact', 'Контакты']]
function useActive() {
  const [a, setA] = useState('')
  useEffect(() => {
    const els = ['#price', '#how', '#reviews', '#bot', '#book', '#faq', '#contact'].map(h => document.querySelector(h)).filter(Boolean)
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setA('#' + e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [])
  return a === '#bot' ? '#reviews' : a === '#faq' ? '#contact' : a
}
function Header() {
  const active = useActive()
  return (
    <header className="sticky top-0 z-50 border-b bg-[#111214]/90 backdrop-blur" style={{ borderColor: LINE }}>
      <div className="mx-auto flex h-[64px] max-w-[1320px] items-center justify-between gap-4 px-4 md:h-[72px] md:px-10">
        <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="Шиномонтаж на Чижовке — наверх">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-[5px] border-[#ffd21f]"><span className="h-2 w-2 rounded-full bg-[#ffd21f]" /></span>
          <span className="min-w-0 leading-none"><span className={`${DISP} block truncate text-[19px] font-semibold uppercase`}>Шиномонтаж</span><span className={`${MONO} mt-1 block text-[12px] uppercase tracking-[.14em] text-white/55`}>Чижовка-2 · до 20:00</span></span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([h, t]) => <a key={h} href={h} aria-current={active === h ? 'true' : undefined} className={`relative rounded-md px-3.5 py-2 text-[16px] font-semibold ${active === h ? 'text-white' : 'text-white/60 hover:text-white'}`}>{t}{active === h && <motion.span layoutId="cz-nav" className="absolute inset-x-3 -bottom-[3px] h-[3px]" style={{ background: Y }} />}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <a href={'tel:' + tel(b.phone)} className="hidden text-[17px] font-bold xl:inline">{b.phone}</a>
          <a href={'tel:' + tel(b.phone)} className="grid h-11 w-11 place-items-center rounded-md border border-white/20 sm:hidden" aria-label="Позвонить"><Phone size={18} /></a>
          <a href="#book" className="hidden h-11 items-center rounded-md px-5 text-[16px] font-bold text-black sm:inline-flex hover:brightness-110" style={{ background: Y }}>Записаться</a>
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
      <div className="font-['Onest',sans-serif] text-[18px] text-white" style={{ background: BG, '--sel': Y, '--selc': '#000' }}>
        <Ribbon name={b.name} bg={Y} fg="#000" />
        <Header />
        <main>
          <Hero lite={lite} />
          <Calc />
          <How />
          <Reviews />
          <Bot />
          <Book />
          <Faq />
          <Contact />
        </main>
        <footer className="border-t px-5 py-10 text-[16px] text-white/55 md:px-10" style={{ borderColor: LINE }}>
          <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4"><span>© 2026 {b.name} · Концепт сайта — Артём</span><span>{b.addr}, {b.city}</span></div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#111214]/95 backdrop-blur border-t border-white/10" callCls="rounded-md border border-white/25 text-white text-[18px]" bookCls="rounded-md bg-[#ffd21f] text-black text-[18px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
