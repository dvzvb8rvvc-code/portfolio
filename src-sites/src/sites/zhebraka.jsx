import React, { useRef, useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, AnimatePresence, MotionConfig, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, MapPin, Clock, Star, Plus, Minus, CircleDot, Flame, Snowflake, Eye, DoorOpen, ShieldCheck, Send, Bell, MessageCircle, Moon } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, LineReveal, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel } from '../lib/kit'

const b = {
  name: 'Шиномонтаж на Жебрака', slug: 'zhebraka', addr: 'ул. Академика Жебрака, 26А', box: 'бокс 3', district: 'Красный Бор', city: 'Минск',
  phone: '+375 29 387-77-73', rating: '4,7', marks: 278, rev: 104, oid: '156616555710',
}
const BG = '#0b0b0c', PANEL = '#141416', LINE = 'rgba(255,255,255,.1)', HOT = '#ff6a1a', ICE = '#8fe3ff'
const DISP = "font-['Dela_Gothic_One',sans-serif]", BODY = "font-['Onest',sans-serif]"
const CLOSE = 22 * 60
const YREV = `https://yandex.by/maps/org/shinomontazh/${b.oid}/reviews/`
const go = id => { const el = document.querySelector(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { offset: -72 }) : el.scrollIntoView({ behavior: 'smooth' }) }
const pick = svc => { window.dispatchEvent(new CustomEvent('zh-pick', { detail: { svc } })); go('#book') }
const hm = m => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
const dur = m => (m >= 60 ? `${Math.floor(m / 60)} ч ${m % 60 ? (m % 60) + ' мин' : ''}` : `${m} мин`).trim()
const Eyebrow = ({ children, c = HOT }) => <p className="text-[14px] font-semibold uppercase tracking-[.2em]" style={{ color: c }}>{children}</p>
const H2 = ({ children, className = '' }) => <h2 className={`${DISP} text-[clamp(30px,4.4vw,62px)] uppercase leading-[1.02] tracking-[-0.01em] ${className}`}>{children}</h2>

function useMinskNow() {
  const get = () => { const p = new Intl.DateTimeFormat('ru-RU', { timeZone: 'Europe/Minsk', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()); return +p.find(x => x.type === 'hour').value * 60 + +p.find(x => x.type === 'minute').value }
  const [m, set] = useState(get)
  useEffect(() => { const id = setInterval(() => set(get()), 20000); return () => clearInterval(id) }, [])
  return m
}

/* ---------------- welding sparks canvas ---------------- */
function Sparks({ className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 1.5), raf = 0, vis = true, t = 0
    const P = [], MAX = 520
    const em = { x: 0, y: 0, tx: 0, ty: 0, user: false, idle: 0 }
    const size = () => { const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); if (!em.x) { em.x = em.tx = W * 0.72; em.y = em.ty = H * (W < 768 ? 0.13 : 0.62) } }
    size()
    const ro = new ResizeObserver(size); ro.observe(cv)
    const emit = (n, burst) => {
      for (let i = 0; i < n && P.length < MAX; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * (burst ? Math.PI * 1.9 : Math.PI * 1.3)
        const s = (burst ? 4 : 2) + Math.random() * (burst ? 10 : 7)
        P.push({ x: em.x, y: em.y, px: em.x, py: em.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 0, L: 35 + Math.random() * 55, b: 0 })
      }
    }
    const floor = () => H * 0.9
    const step = () => {
      t++
      if (!em.user || ++em.idle > 180) { em.user = false; const m = W < 768; em.tx = W * (m ? 0.72 + 0.12 * Math.sin(t * 0.006) : 0.55 + 0.3 * Math.sin(t * 0.004)); em.ty = H * (m ? 0.13 + 0.02 * Math.sin(t * 0.011) : 0.55 + 0.12 * Math.sin(t * 0.011)) }
      em.x += (em.tx - em.x) * 0.08; em.y += (em.ty - em.y) * 0.08
      const flick = Math.random()
      if (flick > 0.08) emit(5 + (Math.random() * 6 | 0))
      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = 'rgba(11,11,12,0.28)'; ctx.fillRect(0, 0, W, H)
      ctx.globalCompositeOperation = 'lighter'
      // arc glow
      const g = ctx.createRadialGradient(em.x, em.y, 0, em.x, em.y, 140 + flick * 60)
      g.addColorStop(0, `rgba(210,235,255,${0.55 + flick * 0.35})`); g.addColorStop(0.15, 'rgba(255,170,90,.22)'); g.addColorStop(1, 'rgba(255,106,26,0)')
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(em.x, em.y, 200, 0, Math.PI * 2); ctx.fill()
      // floor reflection
      const fg = ctx.createRadialGradient(em.x, floor(), 0, em.x, floor(), 260)
      fg.addColorStop(0, `rgba(255,120,40,${0.1 + flick * 0.06})`); fg.addColorStop(1, 'rgba(255,120,40,0)')
      ctx.fillStyle = fg; ctx.fillRect(em.x - 260, floor() - 30, 520, 60)
      ctx.lineCap = 'round'
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i]
        p.px = p.x; p.py = p.y; p.vy += 0.22; p.vx *= 0.992; p.x += p.vx; p.y += p.vy; p.l++
        if (p.y > floor() && p.vy > 0) { p.y = floor(); p.vy *= -0.32; p.vx *= 0.6; p.b++ }
        const k = p.l / p.L
        if (k >= 1 || p.b > 3 || p.x < -20 || p.x > W + 20) { P.splice(i, 1); continue }
        const r = 255, gg = Math.round(240 - k * 170), bb = Math.round(200 - k * 200)
        ctx.strokeStyle = `rgba(${r},${gg},${bb},${1 - k * 0.8})`
        ctx.lineWidth = 2.2 - k * 1.4
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke()
      }
      ctx.globalCompositeOperation = 'source-over'
    }
    const loop = () => { if (vis) step(); raf = requestAnimationFrame(loop) }
    if (reduce) { for (let i = 0; i < 40; i++) { emit(10); step() } } else raf = requestAnimationFrame(loop)
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting }); io.observe(cv)
    const host = cv.parentElement
    const mv = e => { const r = cv.getBoundingClientRect(); em.tx = e.clientX - r.left; em.ty = Math.min(e.clientY - r.top, floor() - 4); em.user = true; em.idle = 0 }
    const dn = e => { mv(e); em.x = em.tx; em.y = em.ty; emit(120, true) }
    host.addEventListener('pointermove', mv); host.addEventListener('pointerdown', dn)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener('pointermove', mv); host.removeEventListener('pointerdown', dn) }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className={'absolute inset-0 h-full w-full ' + className} />
}

/* ---------------- hero ---------------- */
function OpenNow() {
  const now = useMinskNow(), left = CLOSE - now
  const txt = now < 9 * 60 ? 'Сейчас рано — время открытия уточняйте по телефону' : left > 0 ? `Сейчас ${hm(now)} · до закрытия ${dur(left)}` : `Сейчас ${hm(now)} · сегодня уже закрыто, запишитесь на завтра`
  return (
    <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-[15px] font-semibold backdrop-blur">
      <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: left > 0 && now >= 540 ? '#3ddc84' : HOT }} /><span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: left > 0 && now >= 540 ? '#3ddc84' : HOT }} /></span>
      {txt}
    </p>
  )
}
function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const shutter = useTransform(scrollYProgress, [0, 0.6], ['0%', '-100%'])
  const big = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])
  return (
    <section ref={ref} id="top" className="relative min-h-[calc(100svh-64px)] touch-pan-y overflow-hidden md:min-h-[calc(100svh-72px)]">
      <Sparks />
      {/* roller shutter rolls up as you scroll */}
      <motion.div aria-hidden="true" style={{ y: shutter }} className="pointer-events-none absolute inset-x-0 top-0 h-[7%] md:h-[17%]">
        <div className="h-full w-full" style={{ background: 'repeating-linear-gradient(180deg,#2a2b2f 0 14px,#1b1c1f 14px 16px,#232428 16px 18px)', boxShadow: '0 20px 40px rgba(0,0,0,.6)' }} />
        <div className="absolute bottom-0 inset-x-0 h-3" style={{ background: 'linear-gradient(#3a3b40,#16171a)' }} />
        <span className={`${DISP} absolute bottom-6 right-6 hidden text-[18px] md:block tracking-[.1em] text-white/30 md:right-10`}>БОКС 3</span>
      </motion.div>
      <motion.p aria-hidden="true" style={{ x: big }} className={`${DISP} pointer-events-none absolute bottom-[4%] left-0 whitespace-nowrap text-[26vw] leading-none text-white/[.04] md:text-[19vw]`}>ДО 22:00 ДО 22:00</motion.p>
      <div className="relative mx-auto flex min-h-[inherit] max-w-[1320px] flex-col justify-end px-5 pb-12 pt-[18vh] md:justify-center md:px-10 md:pb-14 md:pt-[17vh]">
        <div className="max-w-[860px]">
          <OpenNow />
          <h1 className={`${DISP} mt-6 text-[clamp(30px,8.4vw,40px)] uppercase leading-[.95] md:text-[clamp(44px,5.6vw,88px)]`}>
            <LineReveal delay={0.05}>Шины.</LineReveal>
            <LineReveal delay={0.12}><span style={{ color: HOT }}>Сварка.</span></LineReveal>
            <LineReveal delay={0.19}><span style={{ color: ICE }}>Кондиционер.</span></LineReveal>
          </h1>
          <p className="mt-6 max-w-[540px] text-[19px] leading-relaxed text-white/85 [text-shadow:0_1px_12px_#000]">Бокс в Красном Бору, {b.addr}. Работаем до 22:00 — можно заехать после работы. Можно без записи, с записью — без ожидания.</p>
          <a href={YREV} target="_blank" rel="noopener" className="mt-5 inline-block text-[17px] font-semibold hover:underline"><Star size={18} fill={HOT} stroke={HOT} className="mr-2 inline -translate-y-0.5" />{b.rating} · {b.marks} оценок · {b.rev} отзывов на Яндекс Картах</a>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#book" className="inline-flex h-16 items-center justify-center gap-2 rounded-xl px-8 text-[19px] font-bold text-black hover:brightness-110" style={{ background: HOT }}>Записаться <ArrowRight size={20} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-16 items-center justify-center gap-3 rounded-xl border border-white/25 bg-black/30 px-7 text-[19px] font-bold backdrop-blur hover:bg-white hover:text-black"><Phone size={20} />{b.phone}</a>
          </div>
          <p className="mt-6 hidden text-[15px] text-white/45 md:block">Подвигайте курсором — это сварочная дуга. Клик — сноп искр.</p>
        </div>
      </div>
    </section>
  )
}

/* ---------------- three trades ---------------- */
const TRADES = [
  { k: 'tyre', t: 'Шиномонтаж', c: '#f2f2f2', I: CircleDot, lead: 'Переобуем, отбалансируем, заклеим прокол. Покажем износ и скажем честно, сколько ещё проходит резина.',
    s: [['Сезонная переобувка', 'Снятие, монтаж, балансировка 4 колёс', 60], ['Балансировка колёс', 'Если руль дрожит на скорости', 30], ['Ремонт прокола', 'Найдём и закроем прокол', 30], ['Монтаж шин на диски', 'Новые шины на ваши диски', 45]] },
  { k: 'weld', t: 'Сварка', c: HOT, I: Flame, lead: 'Сварочные работы по автомобилю. Объём и стоимость скажем после осмотра на месте.',
    s: [['Сварка выхлопной системы', 'Глушитель, резонатор, трубы', null], ['Мелкий кузовной ремонт сваркой', 'Пороги, арки, крепления — после осмотра', null], ['Сварка кронштейнов и деталей', 'Привезите деталь или машину', null]] },
  { k: 'ac', t: 'Кондиционер', c: ICE, I: Snowflake, lead: 'Заправка и ремонт автокондиционеров. Если дует тёплым — начнём с проверки системы.',
    s: [['Заправка кондиционера', 'Если охлаждает слабо', 60], ['Поиск утечки', 'Проверим систему на герметичность', 60], ['Ремонт кондиционера', 'После диагностики и согласования', null]] },
]
function TradeTab({ tr, on, onClick }) {
  return (
    <button type="button" role="tab" aria-selected={on} onClick={onClick} className={`relative flex min-h-[64px] flex-1 items-center justify-center gap-2.5 rounded-xl px-3 text-[16px] font-bold transition-colors md:text-[18px] ${on ? 'text-black' : 'text-white/70 hover:text-white'}`}>
      {on && <motion.span layoutId="zh-tab" className="absolute inset-0 rounded-xl" style={{ background: tr.c }} transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
      <tr.I size={20} className="relative" /><span className="relative">{tr.t}</span>
    </button>
  )
}
function Trades() {
  const [i, setI] = useState(0)
  const tr = TRADES[i]
  return (
    <section id="services" className="px-5 py-24 md:px-10 md:py-32" style={{ background: BG }}>
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Услуги</Eyebrow>
        <div className="mt-3 grid gap-6 md:grid-cols-[1.2fr_.8fr] md:items-end">
          <H2>Три мастерских в&nbsp;одном боксе</H2>
          <p className="text-[18px] leading-relaxed text-white/65">Прайса на карточке нет — цену назовём по телефону или на месте, до начала работ.</p>
        </div>
        <div role="tablist" aria-label="Направление" className="mt-12 flex gap-1 rounded-2xl border border-white/10 bg-white/[.03] p-1.5">
          {TRADES.map((x, k) => <TradeTab key={x.k} tr={x} on={k === i} onClick={() => setI(k)} />)}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={tr.k} role="tabpanel" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="mt-4 grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
            <div className="relative overflow-hidden rounded-2xl border p-8 md:p-10" style={{ borderColor: LINE, background: `radial-gradient(90% 90% at 0% 100%, ${tr.c}33, ${PANEL} 65%)` }}>
              <tr.I size={44} style={{ color: tr.c }} />
              <h3 className={`${DISP} mt-8 break-words text-[clamp(28px,3vw,44px)] uppercase leading-none`}>{tr.t}</h3>
              <p className="mt-5 text-[18px] leading-relaxed text-white/75">{tr.lead}</p>
              <button type="button" onClick={() => pick(tr.t)} className="mt-8 inline-flex h-14 items-center gap-2 rounded-xl px-7 text-[17px] font-bold text-black" style={{ background: tr.c }}>Записаться: {tr.t.toLowerCase()} <ArrowRight size={18} /></button>
            </div>
            <ul className="divide-y divide-white/10 overflow-hidden rounded-2xl border" style={{ borderColor: LINE, background: PANEL }}>
              {tr.s.map(([t, d, m]) => (
                <li key={t} className="grid grid-cols-1 items-center gap-4 px-6 py-6 sm:grid-cols-[1fr_auto] md:px-8">
                  <span><span className="block text-[19px] font-bold">{t}</span><span className="mt-1 block text-[16px] text-white/60">{d}</span>
                    <span className="mt-2 flex items-center gap-2 text-[15px] text-white/50"><Clock size={15} />{m ? `ориентировочно ~${dur(m)}` : 'время — после осмотра'} · цена — уточнит мастер</span></span>
                  <button type="button" onClick={() => pick(t)} className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl border border-white/20 px-5 text-[16px] font-semibold transition-colors hover:border-transparent hover:text-black" onMouseEnter={e => (e.currentTarget.style.background = tr.c)} onMouseLeave={e => (e.currentTarget.style.background = '')}>Записаться</button>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

/* ---------------- "успею сегодня?" (value feature) ---------------- */
const JOBS = [['Переобувка 4 колёс', 60], ['Ремонт прокола', 30], ['Балансировка', 30], ['Заправка кондиционера', 60], ['Сварка', null]]
function Today() {
  const now = useMinskNow()
  const [job, setJob] = useState(0)
  const [arr, setArr] = useState(null)
  const open = now >= 9 * 60 && now < CLOSE
  const start = Math.ceil((now + 15) / 15) * 15
  const a = arr == null || arr < start ? Math.min(start + 15, CLOSE - 15) : arr
  const [jn, jm] = JOBS[job]
  const need = jm ?? 60, left = CLOSE - a
  const peak = a >= 17 * 60 + 30 && a <= 18 * 60 + 45
  let st, col
  if (!open) { st = now >= CLOSE ? 'Сегодня уже закрыто. Запишитесь на завтра — подтвердим время звонком. В отзывах пишут, что иногда принимают и после закрытия, но лучше позвонить заранее.' : 'Время открытия на карточке не указано — позвоните и уточните.'; col = HOT }
  else if (jm == null) { st = 'Сварку оцениваем на месте — позвоните, опишите задачу, и мастер скажет, успеете ли сегодня.'; col = HOT }
  else if (left >= need + 30) { st = `Успеваете: в запасе около ${dur(left)}, на работу нужно ~${dur(need)}.${peak ? ' Это пиковое время — лучше записаться, чтобы не ждать.' : ''}`; col = '#3ddc84' }
  else if (left >= need) { st = 'Впритык. Позвоните прямо сейчас, чтобы вас дождались.'; col = '#ffc53d' }
  else { st = 'Скорее всего, не успеть до 22:00. Запишитесь на завтра или позвоните — подскажем.'; col = HOT }
  const lo = Math.max(9 * 60, Math.min(now, CLOSE - 60)), span = CLOSE - lo
  const pct = m => `${Math.max(0, Math.min(100, ((m - lo) / span) * 100))}%`
  return (
    <section id="today" className="border-y px-5 py-24 md:px-10 md:py-32" style={{ borderColor: LINE, background: '#101012' }}>
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow c={ICE}>Полезно</Eyebrow>
        <div className="mt-3 grid gap-6 md:grid-cols-[1.2fr_.8fr] md:items-end">
          <H2>Успею сегодня?</H2>
          <p className="text-[18px] leading-relaxed text-white/65">Выберите работу и время, когда сможете подъехать. Расчёт ориентировочный — по времени Минска, до 22:00.</p>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border p-6 md:p-8" style={{ borderColor: LINE, background: PANEL }}>
            <p className="text-[16px] font-semibold text-white/70">Что нужно</p>
            <div className="mt-3 flex flex-wrap gap-2">{JOBS.map(([t], k) => (
              <button key={t} type="button" aria-pressed={job === k} onClick={() => setJob(k)} className={`min-h-[48px] rounded-xl border px-4 text-[16px] font-semibold ${job === k ? 'border-white bg-white text-black' : 'border-white/15 hover:border-white/50'}`}>{t}</button>))}</div>
            {open && (<>
              <label htmlFor="zh-arr" className="mt-8 flex items-baseline justify-between text-[16px] font-semibold text-white/70"><span>Приеду в</span><span className={`${DISP} text-[40px] leading-none text-white`}>{hm(a)}</span></label>
              <input id="zh-arr" type="range" min={start} max={CLOSE - 15} step={15} value={a} onChange={e => setArr(+e.target.value)} className="mt-4 w-full accent-[#ff6a1a]" />
              <div className="relative mt-8 h-14 overflow-hidden rounded-xl bg-white/[.05]" aria-hidden="true">
                <div className="absolute inset-y-0 bg-[#ffc53d]/20" style={{ left: pct(17 * 60 + 30), width: `calc(${pct(18 * 60 + 45)} - ${pct(17 * 60 + 30)})` }} />
                <div className="absolute inset-y-2 rounded-lg" style={{ left: pct(a), width: `calc(${pct(Math.min(a + need, CLOSE + 30))} - ${pct(a)})`, background: col, opacity: 0.85 }} />
                <div className="absolute inset-y-0 w-[2px] bg-white" style={{ left: pct(now) }} />
                <div className="absolute inset-y-0 right-0 w-[2px]" style={{ background: HOT }} />
              </div>
              <div className="mt-2 flex justify-between text-[14px] text-white/50"><span>сейчас {hm(now)}</span><span className="text-[#ffc53d]/80">пик ~18:00</span><span>закрытие 22:00</span></div>
            </>)}
          </div>
          <div className="flex flex-col rounded-2xl border p-6 md:p-8" style={{ borderColor: col + '66', background: `radial-gradient(80% 80% at 100% 0%, ${col}22, ${PANEL} 60%)` }}>
            <Moon size={30} style={{ color: col }} />
            <AnimatePresence mode="wait"><motion.p key={st} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 text-[clamp(22px,2.2vw,30px)] font-bold leading-snug" role="status">{st}</motion.p></AnimatePresence>
            <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
              <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-xl text-[17px] font-bold text-black" style={{ background: HOT }}><Phone size={18} />Позвонить</a>
              <button type="button" onClick={() => pick(jn + (open ? ` · приеду ~${hm(a)}` : ' · на завтра'))} className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-xl border border-white/25 text-[17px] font-bold hover:bg-white hover:text-black">Записаться <ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const HOW = [
  ['Звонок или заявка', 'Скажите, что случилось, и когда удобно подъехать.'],
  ['Заезжаете в бокс 3', 'Жебрака, 26А, Красный Бор. Можно и после работы — до 22:00.'],
  ['Показываем и согласуем', 'Мастер покажет износ и недостатки, назовёт работы и цену.'],
  ['Готово', 'Аккуратно, без повреждений лакокрасочного покрытия.'],
]
function How() {
  return (
    <section id="how" className="px-5 py-24 md:px-10 md:py-32" style={{ background: BG }}>
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Как это работает</Eyebrow>
        <H2 className="mt-3">Четыре шага</H2>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border md:grid-cols-4" style={{ borderColor: LINE, background: LINE }}>
          {HOW.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.07} className="p-7 md:p-8" style={{ background: PANEL }}>
              <span className={`${DISP} text-[56px] leading-none`} style={{ color: i === 3 ? HOT : 'rgba(255,255,255,.15)' }}>0{i + 1}</span>
              <h3 className="mt-6 text-[22px] font-bold">{t}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-white/65">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- proof ---------------- */
function Proof() {
  const cards = [[Eye, 'Честно показывают износ', 'В отзывах отмечают: мастер показывает недостатки и советует, а не навязывает.'], [DoorOpen, 'Можно без записи', 'Принимают живой очередью — по отзывам, бывало, что и после закрытия.'], [ShieldCheck, 'Аккуратно', 'Быстро и без повреждений лакокрасочного покрытия.']]
  return (
    <section id="reviews" className="border-t px-5 py-24 md:px-10 md:py-32" style={{ background: BG, borderColor: LINE }}>
      <div className="mx-auto max-w-[1240px]">
        <Eyebrow>Отзывы</Eyebrow>
        <H2 className="mt-3">Что пишут клиенты</H2>
        <div className="mt-12 grid gap-3 md:grid-cols-4">
          <Reveal className="rounded-2xl p-8 text-black md:row-span-2" style={{ background: HOT }}>
            <p className="text-[16px] font-bold">Яндекс Карты</p>
            <p className={`${DISP} mt-4 text-[clamp(96px,10vw,150px)] leading-[.85]`}>{b.rating}</p>
            <div className="mt-4 flex gap-1" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={22} fill={i < 4 ? '#000' : 'none'} stroke="#000" />)}</div>
            <p className="mt-4 text-[19px] font-semibold">{b.marks} оценок · {b.rev} отзывов</p>
            <a href={YREV} target="_blank" rel="noopener" className="mt-8 inline-flex h-14 items-center gap-2 rounded-xl bg-black px-6 text-[17px] font-bold text-white">Читать отзывы <ArrowUpRight size={18} /></a>
          </Reveal>
          {cards.map(([I, t, d], i) => (
            <Reveal key={t} delay={0.05 * (i + 1)} className="rounded-2xl border p-7 md:col-span-1 md:row-span-2" style={{ borderColor: LINE, background: PANEL }}>
              <I size={28} style={{ color: i === 2 ? ICE : HOT }} /><h3 className="mt-6 text-[22px] font-bold">{t}</h3><p className="mt-2 text-[17px] leading-relaxed text-white/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- telegram bot ---------------- */
function Bot() {
  return (
    <section id="bot" className="px-5 pb-24 md:px-10 md:pb-32" style={{ background: BG }}>
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-10 overflow-hidden rounded-3xl border p-7 md:grid-cols-[1.1fr_.9fr] md:p-14" style={{ borderColor: 'rgba(34,158,217,.4)', background: 'radial-gradient(70% 90% at 100% 50%, rgba(34,158,217,.18), #121214 60%)' }}>
        <div>
          <Eyebrow c="#5fc3f0">Запись через Telegram-бот</Eyebrow>
          <H2 className="mt-3 text-[clamp(28px,3.6vw,50px)]">Три касания вместо звонка</H2>
          <p className="mt-5 max-w-[500px] text-[18px] leading-relaxed text-white/70">Работа → день → время. За 2 часа до визита бот напомнит, а мастер сразу получит запись в Telegram — даже если в этот момент под машиной.</p>
          <ul className="mt-6 space-y-2 text-[17px] text-white/85">
            <li className="flex items-center gap-3"><Send size={18} className="text-[#5fc3f0]" />Запись в 3 касания</li>
            <li className="flex items-center gap-3"><Bell size={18} className="text-[#5fc3f0]" />Напоминание за 2 часа</li>
            <li className="flex items-center gap-3"><MessageCircle size={18} className="text-[#5fc3f0]" />Заявка сразу у мастера</li>
          </ul>
          <a href={`/portfolio/bot/?b=${b.slug}`} target="_blank" rel="noopener" className="mt-8 inline-flex h-14 items-center gap-2 rounded-xl px-7 text-[17px] font-bold text-white hover:brightness-110" style={{ background: '#229ED9' }}>Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="mx-auto grid w-full max-w-[320px] gap-2">
          {['Шиномонтаж', 'Сварка', 'Кондиционер'].map((t, i) => (
            <Reveal key={t} delay={i * 0.1} className="flex h-14 items-center justify-between rounded-xl border border-white/10 bg-white/[.06] px-5 text-[17px] font-semibold"><span>{t}</span><span className="text-[14px] text-white/45">{i === 0 ? '1 касание' : ''}</span></Reveal>
          ))}
          <Reveal delay={0.35} className="grid grid-cols-3 gap-2">{['18:00', '19:30', '21:00'].map((t, i) => <span key={t} className={`grid h-12 place-items-center rounded-xl text-[16px] font-bold ${i === 1 ? 'bg-[#229ED9] text-white' : 'border border-white/10 bg-white/[.04] text-white/80'}`}>{t}</span>)}</Reveal>
          <Reveal delay={0.5} className="rounded-xl bg-white/[.06] p-4 text-[15px] text-white/80">Записали на 19:30. Напомню за 2 часа.</Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const B_SVC = [...TRADES.flatMap(t => t.s.map(s => s[0])), 'Другое / не знаю']
const WHEN = [['Сегодня', 'до 22:00'], ['Завтра', 'подберём время'], ['На неделе', 'договоримся']]
function Chip({ on, onClick, children, className = '' }) {
  return <button type="button" aria-pressed={!!on} onClick={onClick} className={`min-h-[56px] rounded-xl border px-4 py-3 text-left text-[17px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${on ? 'border-[#ff6a1a] bg-[#ff6a1a] text-black' : 'border-white/15 bg-white/[.03] hover:border-white/50'} ${className}`}>{children}</button>
}
const inputCls = 'mt-2 h-16 w-full rounded-xl border bg-white/[.04] px-5 text-[18px] text-white outline-none placeholder:text-white/35 focus:border-[#ff6a1a]'
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0), [when, setWhen] = useState(''), [car, setCar] = useState(''), [custom, setCustom] = useState(''), [err, setErr] = useState('')
  const head = useRef(null)
  useEffect(() => { if (step) head.current?.focus() }, [step])
  useEffect(() => {
    const h = e => { const s = e.detail.svc; if (!B_SVC.includes(s)) setCustom(s); bk.upd('svc', s); setStep(0); setErr('') }
    window.addEventListener('zh-pick', h); return () => window.removeEventListener('zh-pick', h)
  }, [])
  const next = e => {
    e.preventDefault()
    if (step === 0 && !bk.s.svc) return setErr('Выберите, что нужно сделать')
    if (step === 1 && !when) return setErr('Выберите, когда удобно')
    setErr('')
    if (step < 2) setStep(step + 1); else bk.submit()
  }
  return (
    <section id="book" className="border-t px-5 py-24 md:px-10 md:py-32" style={{ borderColor: LINE, background: '#101012' }}>
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Eyebrow>Запись</Eyebrow>
          <H2 className="mt-3">Займите время — без очереди</H2>
          <p className="mt-6 max-w-[420px] text-[18px] leading-relaxed text-white/70">Три шага — перезвоним и подтвердим. Пик обычно около 18:00: с записью ждать не придётся.</p>
          <a href={'tel:' + tel(b.phone)} className="mt-8 flex items-center gap-5 rounded-2xl border p-6 transition-colors hover:border-[#ff6a1a]" style={{ borderColor: LINE, background: PANEL }}>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl text-black" style={{ background: HOT }}><Phone size={24} /></span>
            <span><span className="block text-[15px] font-semibold text-white/60">Или позвоните</span><span className="block text-[24px] font-bold">{b.phone}</span></span>
          </a>
        </div>
        <div className="rounded-2xl border p-6 md:p-10" style={{ borderColor: LINE, background: PANEL }}>
          {bk.s.sent ? (
            <div className="py-10 text-center" role="status">
              <CheckDraw className="mx-auto text-[#ff6a1a]" size={84} />
              <p className={`${DISP} mt-6 text-[30px] uppercase`}>Заявка принята</p>
              <p className="mx-auto mt-3 max-w-[440px] text-[18px] leading-relaxed text-white/75">Перезвоним и подтвердим время. В готовом сайте заявка сразу придёт вам в Telegram.</p>
              <button type="button" onClick={() => { bk.reset(); setStep(0); setWhen(''); setCar(''); setCustom('') }} className="mt-8 h-12 text-[17px] font-bold underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex gap-2" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} className="h-1 flex-1 rounded-full" style={{ background: i <= step ? HOT : 'rgba(255,255,255,.12)' }} />)}</div>
              <p className="mt-4 text-[15px] font-semibold text-white/60">Шаг {step + 1} из 3</p>
              <h3 ref={head} tabIndex={-1} className={`${DISP} mb-6 mt-1 text-[24px] uppercase outline-none`}>{['Что сделать?', 'Когда удобно?', 'Куда перезвонить?'][step]}</h3>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.2 }}>
                  {step === 0 && <div className="grid gap-2 sm:grid-cols-2">
                    {custom && <Chip on={bk.s.svc === custom} onClick={() => bk.upd('svc', custom)} className="sm:col-span-2">{custom}</Chip>}
                    {B_SVC.map(s => <Chip key={s} on={bk.s.svc === s} onClick={() => { bk.upd('svc', s); setErr('') }}>{s}</Chip>)}
                  </div>}
                  {step === 1 && <>
                    <div className="grid gap-2 sm:grid-cols-3">{WHEN.map(([t, d]) => <Chip key={t} on={when === t} onClick={() => { setWhen(t); setErr('') }}><span className="block">{t}</span><span className="block text-[15px] font-normal opacity-75">{d}</span></Chip>)}</div>
                    <label htmlFor="zh-car" className="mt-6 block text-[16px] font-bold">Авто <span className="font-normal text-white/50">(необязательно)</span></label>
                    <input id="zh-car" value={car} onChange={e => setCar(e.target.value)} placeholder="Например, Golf, R16" className={inputCls + ' border-white/15'} />
                  </>}
                  {step === 2 && <div className="space-y-5">
                    <div><label htmlFor="zh-name" className="text-[16px] font-bold">Как к вам обращаться</label>
                      <input id="zh-name" value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className={inputCls + ' border-white/15'} /></div>
                    <div><label htmlFor="zh-phone" className="text-[16px] font-bold">Телефон</label>
                      <input id="zh-phone" value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby={bk.s.err ? 'zh-perr' : undefined} className={inputCls + (bk.s.err ? ' border-[#ff6b6b]' : ' border-white/15')} /></div>
                    {bk.s.err && <p id="zh-perr" className="text-[16px] font-semibold text-[#ff8a8a]">Проверьте номер: нужно 12 цифр, начиная с +375.</p>}
                    <p className="rounded-xl bg-white/[.05] p-4 text-[16px] text-white/85">{bk.s.svc} · {when}{car ? ' · ' + car : ''}</p>
                  </div>}
                </motion.div>
              </AnimatePresence>
              {err && <p className="mt-4 text-[16px] font-semibold text-[#ff8a8a]" role="alert">{err}</p>}
              <div className="mt-8 flex items-center justify-between gap-4">
                {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="h-14 px-2 text-[17px] font-semibold text-white/70 hover:text-white">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-16 items-center gap-2 rounded-xl px-8 text-[18px] font-bold text-black hover:brightness-110 disabled:opacity-60" style={{ background: HOT }}>{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Записаться'} <ArrowRight size={19} /></button>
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
  ['Можно приехать без записи?', 'Да, принимаем живой очередью. Вечером, около 18:00, бывает людно — с записью или звонком заранее ждать меньше.'],
  ['До скольки вы работаете?', 'До 22:00. Полный график уточняйте по телефону.'],
  ['Сколько стоит?', 'Прайса на карточке нет. Стоимость зависит от авто и объёма работ — мастер назовёт её до начала.'],
  ['Кондиционер дует тёплым — что делать?', 'Приезжайте на проверку: мастер посмотрит, достаточно ли заправки или есть утечка, и скажет, что нужно.'],
  ['Берёте сварку по кузову?', 'Сварочные работы выполняем. Можно ли сделать именно ваш случай — скажем после осмотра.'],
  ['Как найти бокс?', `${b.addr}, ${b.box}. Остановка «Красный Бор» — примерно в 340 метрах.`],
]
function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="px-5 py-24 md:px-10 md:py-28" style={{ background: BG }}>
      <div className="mx-auto grid max-w-[1240px] gap-10 md:grid-cols-[.8fr_1.2fr]">
        <div><Eyebrow>Вопросы</Eyebrow><H2 className="mt-3">Частые вопросы</H2>
          <p className="mt-5 text-[18px] text-white/70">Не нашли ответ? <a href={'tel:' + tel(b.phone)} className="font-bold text-white underline decoration-[#ff6a1a] underline-offset-4">{b.phone}</a></p></div>
        <div className="border-t" style={{ borderColor: LINE }}>
          {FAQ.map(([q, a], i) => (
            <div key={q} className="border-b" style={{ borderColor: LINE }}>
              <h3><button type="button" aria-expanded={open === i} aria-controls={'zf-' + i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-[72px] w-full items-center justify-between gap-4 py-4 text-left text-[19px] font-bold">
                {q}<span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{ background: open === i ? HOT : 'rgba(255,255,255,.07)', color: open === i ? '#000' : '#fff' }}>{open === i ? <Minus size={18} /> : <Plus size={18} />}</span>
              </button></h3>
              <AnimatePresence initial={false}>{open === i && <motion.div id={'zf-' + i} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><p className="pb-6 text-[17px] leading-relaxed text-white/70">{a}</p></motion.div>}</AnimatePresence>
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
    <section id="contact" className="border-t px-5 py-24 md:px-10 md:py-28" style={{ borderColor: LINE, background: '#101012' }}>
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Eyebrow>Контакты</Eyebrow>
          <H2 className="mt-3">Жебрака, 26А · бокс 3</H2>
          <ul className="mt-8 space-y-5 text-[18px]">
            <li className="flex items-start gap-3"><MapPin className="mt-1 shrink-0" size={22} style={{ color: HOT }} /><span>{b.addr}, {b.box}<br /><span className="text-white/60">{b.district}, ост. «Красный Бор» ~340 м</span></span></li>
            <li className="flex items-start gap-3"><Clock className="mt-1 shrink-0" size={22} style={{ color: HOT }} /><span>Работаем до 22:00<br /><span className="text-white/60">полный график — по телефону</span></span></li>
            <li><a href={'tel:' + tel(b.phone)} className="flex items-center gap-3 text-[26px] font-bold"><Phone size={22} style={{ color: HOT }} />{b.phone}</a></li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-xl px-7 text-[17px] font-bold text-black" style={{ background: HOT }}><Phone size={19} />Позвонить</a>
            <a href={`https://yandex.by/maps/org/shinomontazh/${b.oid}/`} target="_blank" rel="noopener" className="inline-flex h-14 items-center gap-2 rounded-xl border border-white/25 px-6 text-[17px] font-semibold hover:bg-white hover:text-black">Маршрут <ArrowUpRight size={18} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-2xl border md:h-[480px]" style={{ borderColor: LINE }}><MapFrame oid={b.oid} dark /></div>
      </div>
    </section>
  )
}

/* ---------------- header ---------------- */
const NAV = [['#services', 'Услуги'], ['#today', 'Успею сегодня?'], ['#how', 'Как работаем'], ['#reviews', 'Отзывы'], ['#contact', 'Контакты']]
function useActive() {
  const [a, setA] = useState('')
  useEffect(() => {
    const els = ['#services', '#today', '#how', '#reviews', '#bot', '#book', '#faq', '#contact'].map(h => document.querySelector(h)).filter(Boolean)
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setA('#' + e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [])
  return { '#bot': '#reviews', '#book': '#reviews', '#faq': '#contact' }[a] || a
}
function Header() {
  const active = useActive()
  return (
    <header className="sticky top-0 z-50 border-b bg-[#0b0b0c]/85 backdrop-blur" style={{ borderColor: LINE }}>
      <div className="mx-auto flex h-[64px] max-w-[1320px] items-center justify-between gap-4 px-4 md:h-[72px] md:px-10">
        <a href="#top" className="min-w-0 leading-none" aria-label="Шиномонтаж на Жебрака — наверх">
          <span className={`${DISP} block truncate text-[16px] uppercase md:text-[18px]`}>Жебрака<span style={{ color: HOT }}>·</span>26А</span>
          <span className="mt-1 block truncate text-[13px] font-semibold uppercase tracking-[.1em] text-white/55">шины · сварка · кондиционер</span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([h, t]) => <a key={h} href={h} aria-current={active === h ? 'true' : undefined} className={`relative rounded-lg px-3.5 py-2 text-[16px] font-semibold ${active === h ? 'text-white' : 'text-white/60 hover:text-white'}`}>{t}{active === h && <motion.span layoutId="zh-nav" className="absolute inset-x-3 -bottom-[3px] h-[2px]" style={{ background: HOT }} />}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <a href={'tel:' + tel(b.phone)} className="hidden text-[17px] font-bold xl:inline">{b.phone}</a>
          <a href={'tel:' + tel(b.phone)} className="grid h-11 w-11 place-items-center rounded-xl border border-white/20 sm:hidden" aria-label="Позвонить"><Phone size={18} /></a>
          <a href="#book" className="hidden h-11 items-center rounded-xl px-5 text-[16px] font-bold text-black sm:inline-flex" style={{ background: HOT }}>Записаться</a>
        </div>
      </div>
    </header>
  )
}

function App() {
  useSmooth()
  return (
    <MotionConfig reducedMotion="user">
      <div className={`${BODY} text-[18px] text-white`} style={{ background: BG, '--sel': HOT, '--selc': '#000' }}>
        <Ribbon name={b.name} bg={HOT} fg="#000" />
        <Header />
        <main>
          <Hero />
          <Trades />
          <Today />
          <How />
          <Proof />
          <Bot />
          <Book />
          <Faq />
          <Contact />
        </main>
        <footer className="border-t px-5 py-10 text-[16px] text-white/55 md:px-10" style={{ borderColor: LINE }}>
          <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4"><span>© 2026 {b.name} · Концепт сайта — Артём</span><span>{b.addr}, {b.box}, {b.city}</span></div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#0b0b0c]/95 backdrop-blur border-t border-white/10" callCls="rounded-xl border border-white/25 text-white text-[18px]" bookCls="rounded-xl bg-[#ff6a1a] text-black text-[18px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
