import React, { useRef, useState, useEffect, useMemo } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useScroll, useTransform, useInView, AnimatePresence, MotionConfig } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, Check, Plus, Star, MapPin, Clock, Send, Bell, Zap } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, IG, TG, PORTFOLIO } from '../lib/kit'

const b = {
  slug: 'fivefit', name: '5five Fitness', addr: 'ул. Дунина-Марцинкевича, 3', floor: '2 этаж', city: 'Минск', metro: 'м. Спортивная ~320 м, напротив ТРЦ Tivali', phone: '+375 44 505-85-85',
  rating: '5,0', marks: 141, rev: 102, oid: '209447701693',
  ig: 'https://instagram.com/5five.fitness', tg: 'https://t.me/fivefitness5',
}
const BG = '#f3f3ee', INK = '#0b0c14', BLUE = '#2340ff', VOLT = '#d6ff3d'
const DISP = "font-['Unbounded',sans-serif]"
const BODY = "font-['Inter',sans-serif]"
const SPR = { type: 'spring', stiffness: 380, damping: 30 }
const BOT = PORTFOLIO + 'bot/?b=' + b.slug
const SOC = [{ k: 'Telegram', href: b.tg, Icon: TG }, { k: 'Instagram', href: b.ig, Icon: IG }]

function useSpy(ids) {
  const [a, setA] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setA(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return a
}
const Eyebrow = ({ children, dark }) => <p className={`flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.2em] ${dark ? 'text-white/60' : 'text-black/55'}`}><span className="h-2.5 w-2.5 rotate-45" style={{ background: dark ? VOLT : BLUE }} />{children}</p>
function Mark({ size = 34 }) {
  return <span className={`${DISP} grid shrink-0 place-items-center rounded-[10px] font-black`} style={{ width: size, height: size, background: BLUE, color: VOLT, fontSize: size * 0.62 }}>5</span>
}

/* ---------------- header ---------------- */
const NAV = [['club', 'Клуб'], ['plans', 'Абонементы'], ['first', 'Новичкам'], ['reviews', 'Отзывы'], ['contact', 'Контакты']]
function Header({ active }) {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f3f3ee]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 md:px-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label="5five Fitness — наверх"><Mark /><span className={`${DISP} text-[17px] font-bold tracking-[-0.02em]`}>5five<span className="hidden font-normal sm:inline"> Fitness</span></span></a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([id, t]) => <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined} className={`rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors ${active === id ? 'bg-[#2340ff] text-white' : 'hover:bg-black/5'}`}>{t}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={'tel:' + tel(b.phone)} className="hidden items-center gap-2 px-2 text-[15px] font-bold md:flex"><Phone size={16} />{b.phone}</a>
          <a href="#book" data-svc="Пробное занятие" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0b0c14] px-4 text-[15px] font-bold text-white">Пробное</a>
        </div>
      </div>
    </header>
  )
}

/* ---------------- battle ropes canvas ---------------- */
const NP = 64
function Ropes({ onPower, bigRef, burst, mode }) {
  const cv = useRef(null), wrap = useRef(null)
  const sim = useRef(null)
  const inView = useInView(wrap, { margin: '80px' })
  const modeRef = useRef(mode)
  modeRef.current = mode
  useEffect(() => { if (burst && sim.current) sim.current.burst = 0.55 }, [burst])
  useEffect(() => {
    if (!inView) return
    const c = cv.current, ctx = c.getContext('2d')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!sim.current) sim.current = { ropes: [new Float32Array(NP), new Float32Array(NP)].map(y => ({ y, v: new Float32Array(NP) })), hand: 0, target: 0, lastIn: -9, burst: 0, t: 0, pw: 0, lastY: 0, sent: 0 }
    const S = sim.current
    let W = 0, H = 0, dpr = 1, id, last = performance.now()
    const resize = () => { const r = c.getBoundingClientRect(); dpr = Math.min(1.6, devicePixelRatio || 1); W = r.width; H = r.height; c.width = W * dpr; c.height = H * dpr }
    resize()
    const ro = new ResizeObserver(resize); ro.observe(c)
    const move = e => { const r = c.getBoundingClientRect(); S.target = ((e.clientY - r.top) / r.height - 0.5) * 2; S.lastIn = S.t }
    c.addEventListener('pointermove', move)
    const down = () => { S.burst = 0.55 }
    c.addEventListener('pointerdown', down)
    const frame = now => {
      const dt = Math.min(0.033, (now - last) / 1000); last = now; S.t += dt
      // hand motion: pointer, burst or idle demo
      let goal = S.target
      if (S.burst > 0) { S.burst -= dt; goal = Math.sin(S.t * 22) * 0.9 }
      else if (S.t - S.lastIn > 1.6) goal = reduce ? 0 : Math.sin(S.t * 5) * 0.28
      S.hand += (goal - S.hand) * Math.min(1, dt * 18)
      const amp = H * 0.22
      const alt = modeRef.current === 'alt'
      // wave equation (several substeps)
      for (let k = 0; k < 3; k++) S.ropes.forEach((R, ri) => {
        R.y[0] = S.hand * amp * (alt && ri ? -1 : 1)
        for (let i = 1; i < NP - 1; i++) R.v[i] += 0.42 * (R.y[i - 1] + R.y[i + 1] - 2 * R.y[i]) - 0.018 * R.v[i]
        for (let i = 1; i < NP - 1; i++) R.y[i] += R.v[i]
        R.y[NP - 1] = 0
      })
      let e = 0; S.ropes.forEach(R => { for (let i = 1; i < NP; i++) e += Math.abs(R.v[i]) })
      const p = Math.min(1, e / (NP * 2 * amp * 0.05 + 1))
      S.pw += (p - S.pw) * Math.min(1, dt * 4)
      if (Math.sign(S.hand) !== Math.sign(S.lastY) && Math.abs(S.hand) > 0.4) { S.sent++; S.lastY = S.hand }
      else if (Math.abs(S.hand) > 0.4) S.lastY = S.hand
      onPower(S.pw, S.sent)
      if (bigRef.current) { bigRef.current.style.fontVariationSettings = `'wght' ${Math.round(200 + S.pw * 700)}`; bigRef.current.style.transform = `scale(${1 + S.pw * 0.08})` }
      // draw
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)
      const x0 = W * 0.1, x1 = W - 26, ax = x1, mob = W < 500
      // anchor post
      ctx.fillStyle = '#0b0c14'; ctx.fillRect(ax - 6, H * 0.18, 18, H * 0.7)
      ctx.beginPath(); ctx.arc(ax + 3, H * 0.52, 14, 0, Math.PI * 2); ctx.fillStyle = '#2a2c3a'; ctx.fill()
      S.ropes.forEach((R, ri) => {
        const baseY = H * (ri ? 0.66 : 0.4), endY = H * 0.52
        const pts = []
        for (let i = 0; i < NP; i++) {
          const f = i / (NP - 1)
          const x = x0 + (ax - x0) * f
          const sag = Math.sin(f * Math.PI) * H * 0.06
          pts.push([x, baseY + (endY - baseY) * f + sag + R.y[i]])
        }
        const line = (w, col) => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < NP - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my) } ctx.lineTo(pts[NP - 1][0], pts[NP - 1][1]); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke() }
        ctx.save(); ctx.translate(0, 10); ctx.globalAlpha = 0.12; line(mob ? 14 : 20, '#000'); ctx.restore()
        line(mob ? 13 : 18, ri ? '#1a2fd0' : '#2340ff')
        ctx.setLineDash([3, 7]); line(mob ? 13 : 18, 'rgba(255,255,255,.18)'); ctx.setLineDash([])
        ctx.save(); ctx.translate(0, -3); line(mob ? 3 : 4, 'rgba(255,255,255,.35)'); ctx.restore()
        // handle
        ctx.save(); ctx.translate(pts[0][0], pts[0][1]); ctx.rotate(Math.atan2(pts[1][1] - pts[0][1], pts[1][0] - pts[0][0]))
        ctx.fillStyle = '#0b0c14'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-46, -11, 50, 22, 9) : ctx.rect(-46, -11, 50, 22); ctx.fill()
        ctx.fillStyle = '#d6ff3d'; ctx.fillRect(-8, -11, 6, 22); ctx.restore()
      })
      id = requestAnimationFrame(frame)
    }
    id = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(id); ro.disconnect(); c.removeEventListener('pointermove', move); c.removeEventListener('pointerdown', down) }
  }, [inView])
  return <div ref={wrap} className="absolute inset-0"><canvas ref={cv} className="h-full w-full cursor-ns-resize [touch-action:pan-y]" aria-label="Канаты: водите курсором вверх-вниз или нажмите «Волна»" role="img" /></div>
}
function powerLabel(p) { return p < 0.25 ? 'Разминка' : p < 0.6 ? 'Рабочий темп' : 'Огонь!' }
function Hero() {
  const bigRef = useRef(null), barRef = useRef(null), lblRef = useRef(null), cntRef = useRef(null)
  const [burst, setBurst] = useState(0)
  const [mode, setMode] = useState('alt')
  const onPower = (p, n) => {
    if (barRef.current) barRef.current.style.transform = `scaleX(${p})`
    if (lblRef.current) { const l = powerLabel(p); if (lblRef.current.textContent !== l) lblRef.current.textContent = l }
    if (cntRef.current) { const s = String(n); if (cntRef.current.textContent !== s) cntRef.current.textContent = s }
  }
  return (
    <section id="top" className="relative px-4 pb-14 pt-8 md:px-8 md:pb-20 md:pt-10">
      <div className="mx-auto grid max-w-[1320px] items-center gap-8 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <div className="flex flex-wrap gap-2">
            <a href="#contact" className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3 py-1.5 text-[14px] font-semibold"><MapPin size={15} className="text-[#2340ff]" />м. Спортивная · напротив Tivali</a>
            <a href="#reviews" className="inline-flex items-center gap-1.5 rounded-full bg-[#0b0c14] px-3 py-1.5 text-[14px] font-bold text-white"><Star size={14} fill={VOLT} strokeWidth={0} />{b.rating} · {b.marks} оценка · {b.rev} отзыва</a>
          </div>
          <h1 className={`${DISP} mt-6 text-[clamp(36px,5vw,72px)] font-extrabold leading-[0.98] tracking-[-0.04em]`}>
            {['Фитнес-клуб', 'у метро', 'Спортивная'].map((w, i) => (
              <span key={w} className="block overflow-hidden pb-[0.06em]">
                <motion.span className="inline-block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.08 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}>{i === 2 ? <span className="rounded-[0.18em] bg-[#d6ff3d] px-[0.12em]">{w}</span> : w}</motion.span>
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-[520px] text-[18px] leading-[1.5] text-black/70">Тренажёрный зал, групповые программы, персональные тренировки и спа-зона. {b.addr}, {b.floor}.</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#book" data-svc="Пробное занятие" className="inline-flex h-14 items-center gap-2 rounded-full bg-[#2340ff] px-7 text-[17px] font-bold text-white transition-transform hover:-translate-y-0.5">Пробное за 15 BYN <ArrowRight size={18} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-full border-2 border-black px-6 text-[17px] font-bold transition-colors hover:bg-black hover:text-white"><Phone size={18} />{b.phone}</a>
          </div>
          <p className="mt-3 text-[15px] text-black/55">Запись по телефону или в Telegram · вечером до 21:00</p>
        </div>

        <div className="relative h-[420px] overflow-hidden rounded-[32px] bg-[#e6e7f6] sm:h-[460px] md:rounded-[40px] lg:h-[540px]">
          <span ref={bigRef} aria-hidden="true" className={`${DISP} pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 select-none text-[clamp(300px,36vw,520px)] leading-none text-[#2340ff]/10`} style={{ fontVariationSettings: "'wght' 200", transformOrigin: 'right center' }}>5</span>
          <Ropes onPower={onPower} bigRef={bigRef} burst={burst} mode={mode} />
          <div className="absolute left-4 right-4 top-4 flex items-start justify-between gap-3 md:left-6 md:right-6 md:top-6">
            <div className="w-[200px] rounded-[18px] bg-white/90 px-4 py-3 backdrop-blur">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-black/50">Мощность</p>
              <p ref={lblRef} className={`${DISP} mt-1 whitespace-nowrap text-[17px] font-bold`}>Разминка</p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/10"><div ref={barRef} className="h-full origin-left rounded-full bg-[#2340ff]" style={{ transform: 'scaleX(0)' }} /></div>
            </div>
            <div className="rounded-[18px] bg-[#0b0c14] px-4 py-3 text-right text-white">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-white/50">Волн</p>
              <p ref={cntRef} className={`${DISP} text-[30px] font-bold leading-none tabular-nums text-[#d6ff3d]`}>0</p>
            </div>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2 md:bottom-6 md:left-6 md:right-6">
            <button type="button" onClick={() => setBurst(x => x + 1)} className="inline-flex h-12 items-center gap-2 rounded-full bg-[#d6ff3d] px-5 text-[16px] font-bold text-black active:scale-95"><Zap size={17} />Волна!</button>
            <div className="flex rounded-full bg-white/90 p-1" role="group" aria-label="Режим">
              {[['alt', 'Попеременно'], ['sync', 'Вместе']].map(([k, t]) => <button key={k} type="button" aria-pressed={mode === k} onClick={() => setMode(k)} className={`h-10 rounded-full px-3.5 text-[14px] font-bold ${mode === k ? 'bg-[#0b0c14] text-white' : 'text-black/60'}`}>{t}</button>)}
            </div>
            <p className="hidden text-[14px] font-semibold text-black/55 xl:block">или водите курсором вверх-вниз</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- club / services ---------------- */
const SV = [
  { t: 'Пробное занятие', d: 'Познакомиться с клубом и форматом тренировок.', p: '15 BYN', hot: true },
  { t: 'Разовое посещение', d: 'Без абонемента — прийти, когда удобно.', p: '30 BYN' },
  { t: 'Групповые программы', d: 'Расписание и запись — у администратора или в приложении клуба.', p: '' },
  { t: 'Тренажёрный зал', d: 'По абонементу или разово.', p: '' },
  { t: 'Персональная тренировка', d: 'Один на один с тренером — техника и программа под вас.', p: '45 BYN' },
  { t: 'Сплит-тренировка', d: 'Тренировка с тренером вдвоём.', p: '70 BYN' },
  { t: 'Спа-зона', d: 'Восстановиться после тренировки. Доступ уточняйте по абонементу.', p: '' },
]
function Club() {
  return (
    <section id="club" className="scroll-mt-20 bg-[#0b0c14] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <Eyebrow dark>Клуб</Eyebrow>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <h2 className={`${DISP} text-[clamp(40px,6vw,92px)] font-extrabold leading-[0.92] tracking-[-0.04em]`}>Зал, группы, тренер<br /><span className="text-[#d6ff3d]">и спа — в одном клубе</span></h2>
          <p className="max-w-[380px] text-[16px] text-white/55">Цены — с карточки клуба на Яндекс Картах. Актуальное уточняйте у администратора.</p>
        </div>
        <ul className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {SV.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.04} className={`group flex flex-col justify-between gap-6 rounded-[28px] p-6 md:p-7 ${s.hot ? 'bg-[#2340ff] lg:row-span-2' : 'border border-white/12 bg-white/[.03] hover:bg-white/[.06]'}`}>
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className={`${DISP} text-[14px] font-bold ${s.hot ? 'text-[#d6ff3d]' : 'text-white/35'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={s.p ? `${DISP} text-[24px] font-bold ${s.hot ? 'text-[#d6ff3d]' : ''}` : 'text-[14px] text-white/45'}>{s.p || 'уточняйте'}</span>
                </div>
                <h3 className={`${DISP} mt-5 font-bold leading-[1.1] tracking-[-0.02em] ${s.hot ? 'text-[clamp(30px,3vw,44px)]' : 'text-[22px]'}`}>{s.t}</h3>
                <p className={`mt-2 text-[16px] leading-[1.5] ${s.hot ? 'text-white/85' : 'text-white/55'}`}>{s.d}</p>
                {s.hot && <p className="mt-6 max-w-[300px] text-[15px] leading-[1.5] text-white/75">Лучший способ понять, ваш ли это клуб. После пробного проще выбрать абонемент.</p>}
              </div>
              <a href="#book" data-svc={s.t} className={`inline-flex h-12 w-fit items-center gap-1.5 rounded-full px-5 text-[15px] font-bold transition-colors ${s.hot ? 'bg-[#d6ff3d] text-black' : 'bg-white text-black group-hover:bg-[#d6ff3d]'}`}>Записаться <ArrowRight size={16} /></a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- plan finder (useful feature) ---------------- */
const fmt = n => Math.round(n).toLocaleString('ru-RU')
function calcPlans(perWeek, evening) {
  const n = Math.round(perWeek * 4.3)
  const out = [{ k: 'Разовые посещения', price: 30 * n, note: `${n} × 30 BYN` }]
  if (n <= 4) out.push({ k: 'Пакет «4 посещения»', price: 100, note: '100 BYN за 4' })
  if (n <= 8) out.push({ k: 'Пакет «8 посещений»', price: 160, note: '160 BYN за 8' })
  if (!evening) out.push({ k: 'Безлимит дневной', price: 149, note: '149 BYN в месяц' })
  out.push({ k: 'Безлимит полный', price: 179, note: '179 BYN в месяц' })
  out.sort((a, c) => a.price - c.price)
  return { n, list: out.map(o => ({ ...o, per: o.price / n })) }
}
function Plans() {
  const [pw, setPw] = useState(3)
  const [eve, setEve] = useState(true)
  const { n, list } = useMemo(() => calcPlans(pw, eve), [pw, eve])
  const best = list[0], max = Math.max(...list.map(l => l.price))
  return (
    <section id="plans" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <Eyebrow>Полезное</Eyebrow>
        <h2 className={`${DISP} mt-4 max-w-[900px] text-[clamp(36px,5vw,76px)] font-extrabold leading-[0.95] tracking-[-0.04em]`}>Какой абонемент выгоднее <span className="text-[#2340ff]">именно вам?</span></h2>
        <p className="mt-4 max-w-[620px] text-[17px] leading-[1.55] text-black/65">Скажите, сколько раз в неделю планируете ходить и когда — посчитаем стоимость месяца и цену одного визита по прайсу клуба.</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-[420px_1fr]">
          <div className="space-y-7 rounded-[32px] bg-white p-6 md:p-8">
            <fieldset>
              <legend className="text-[15px] font-bold text-black/55">Тренировок в неделю</legend>
              <div className="mt-3 grid grid-cols-6 gap-1.5">
                {[1, 2, 3, 4, 5, 6].map(k => <button key={k} type="button" aria-pressed={pw === k} onClick={() => setPw(k)} className={`${DISP} h-14 rounded-[14px] text-[20px] font-bold transition-colors ${pw === k ? 'bg-[#2340ff] text-white' : 'bg-black/5 hover:bg-black/10'}`}>{k}</button>)}
              </div>
              <p className="mt-2 text-[14px] text-black/50">≈ {n} посещений в месяц</p>
            </fieldset>
            <fieldset>
              <legend className="text-[15px] font-bold text-black/55">Когда удобно</legend>
              <div className="mt-3 grid grid-cols-2 gap-1.5">
                {[[false, 'Только днём'], [true, 'Вечером тоже']].map(([v, t]) => <button key={t} type="button" aria-pressed={eve === v} onClick={() => setEve(v)} className={`h-14 rounded-[14px] text-[16px] font-bold transition-colors ${eve === v ? 'bg-[#0b0c14] text-white' : 'bg-black/5 hover:bg-black/10'}`}>{t}</button>)}
              </div>
              <p className="mt-2 text-[14px] text-black/50">Часы дневного безлимита уточняйте у администратора.</p>
            </fieldset>
            <div className="rounded-[20px] bg-[#d6ff3d] p-5">
              <p className="text-[14px] font-bold text-black/60">Выгоднее всего</p>
              <AnimatePresence mode="wait">
                <motion.div key={best.k} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
                  <p className={`${DISP} mt-1 text-[24px] font-bold leading-tight`}>{best.k}</p>
                  <p className="mt-1 text-[16px] font-semibold">≈ {fmt(best.per)} BYN за визит</p>
                </motion.div>
              </AnimatePresence>
              <a href="#book" data-svc={'Абонемент: ' + best.k} className="mt-4 inline-flex h-12 items-center gap-1.5 rounded-full bg-[#0b0c14] px-5 text-[15px] font-bold text-white">Оформить <ArrowRight size={16} /></a>
            </div>
          </div>
          <div className="rounded-[32px] bg-[#0b0c14] p-6 text-white md:p-8">
            <p className="text-[15px] font-bold text-white/55">Стоимость месяца при {n} визитах</p>
            <ul className="mt-6 space-y-4">
              {list.map((l, i) => (
                <motion.li key={l.k} layout transition={SPR}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[17px] font-bold">{l.k}{i === 0 && <span className="ml-2 rounded-full bg-[#d6ff3d] px-2 py-0.5 text-[12px] font-bold text-black">выгодно</span>}</span>
                    <span className={`${DISP} shrink-0 text-[20px] font-bold tabular-nums md:text-[24px]`}>{fmt(l.price)} <span className="text-[14px] text-white/50">BYN</span></span>
                  </div>
                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10"><motion.div className="h-full rounded-full" style={{ background: i === 0 ? VOLT : '#4c63ff' }} animate={{ width: (l.price / max) * 100 + '%' }} transition={SPR} /></div>
                  <p className="mt-1.5 text-[14px] text-white/50">{l.note} · ≈ {fmt(l.per)} BYN за визит</p>
                </motion.li>
              ))}
            </ul>
            <div className="mt-7 grid gap-2 border-t border-white/10 pt-5 text-[14px] leading-[1.5] text-white/55 sm:grid-cols-2">
              <p><b className="text-white">PRIME на 3 месяца — 420 BYN</b> (≈140 в месяц) и <b className="text-white">«Старт» — 129 BYN</b>: что входит, уточняйте у администратора.</p>
              <p>Цены — с карточки клуба на Яндекс Картах. Срок действия пакетов и условия могут отличаться — расчёт ориентировочный.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- first time (how it works) ---------------- */
const STEPS = [
  ['Запишитесь на пробное', 'Звонок, Telegram или форма на сайте. Пробное — 15 BYN.'],
  ['Приходите с формой', 'Спортивная одежда, сменная обувь, вода. Клуб — на 2 этаже, напротив Tivali.'],
  ['Освойтесь в клубе', 'Попросите показать зал и рассказать про групповые программы. Новичку не стесняйтесь задавать вопросы тренеру.'],
  ['Выберите формат', 'Абонемент, пакет посещений или персональные тренировки — по вашему ритму.'],
]
function First() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <section id="first" ref={ref} className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Новичкам</Eyebrow>
          <h2 className={`${DISP} mt-4 text-[clamp(38px,5vw,76px)] font-extrabold leading-[0.95] tracking-[-0.04em]`}>Первый раз в клубе? <span className="text-[#2340ff]">4 шага.</span></h2>
          <p className="mt-4 max-w-[440px] text-[17px] leading-[1.55] text-black/65">Не нужно разбираться самому: начните с пробного занятия — дальше станет понятно, какой формат ваш.</p>
          <a href="#book" data-svc="Пробное занятие" className="mt-7 inline-flex h-14 items-center gap-2 rounded-full bg-[#2340ff] px-7 text-[17px] font-bold text-white">Записаться на пробное <ArrowRight size={18} /></a>
        </div>
        <div className="relative pl-12 md:pl-16">
          <div className="absolute bottom-2 left-[18px] top-2 w-[6px] rounded-full bg-black/10 md:left-[24px]"><motion.div className="w-full rounded-full bg-[#2340ff]" style={{ height: h }} /></div>
          <ol className="space-y-5">
            {STEPS.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.05} className="relative rounded-[28px] bg-white p-6 md:p-8">
                <span className={`${DISP} absolute -left-12 top-6 grid h-10 w-10 place-items-center rounded-full bg-[#0b0c14] text-[15px] font-bold text-[#d6ff3d] md:-left-16 md:h-12 md:w-12`}>{i + 1}</span>
                <h3 className={`${DISP} text-[clamp(22px,2.2vw,30px)] font-bold leading-tight tracking-[-0.02em]`}>{t}</h3>
                <p className="mt-2 text-[17px] leading-[1.5] text-black/65">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ---------------- telegram bot ---------------- */
const MSGS = [
  { me: false, t: 'Привет! Это 5five Fitness. Что хотите?', btn: ['Пробное', 'Групповая', 'Персональная'] },
  { me: true, t: 'Пробное' },
  { me: false, t: 'Пробное — 15 BYN. Когда удобно?', btn: ['Завтра 19:00', 'Сб 11:00'] },
  { me: true, t: 'Завтра 19:00' },
  { me: false, t: 'Записали! Напомню за 2 часа — возьмите форму и воду.' },
]
function Bot() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  return (
    <section ref={ref} id="bot" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 rounded-[40px] bg-[#2340ff] p-6 text-white md:grid-cols-[1.1fr_1fr] md:p-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0b0c14] px-3 py-1.5 text-[14px] font-bold"><TG width={16} height={16} />Telegram</span>
          <h2 className={`${DISP} mt-5 text-[clamp(32px,4.2vw,62px)] font-extrabold leading-[0.98] tracking-[-0.04em]`}>Запись через Telegram-бот</h2>
          <p className="mt-4 max-w-[520px] text-[18px] leading-[1.5] text-white/90">Пробное, групповая или персональная — в 3 касания. Бот напомнит о тренировке за 2 часа, а клуб сразу получит запись в Telegram.</p>
          <ul className="mt-6 grid gap-2 text-[16px] font-semibold">
            {[[Check, 'Без звонков — в любое время'], [Bell, 'Напоминание за 2 часа'], [Send, 'Администратор сразу видит запись']].map(([I, t]) => <li key={t} className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#d6ff3d] text-black"><I size={16} /></span>{t}</li>)}
          </ul>
          <a href={BOT} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-[#d6ff3d] px-7 text-[17px] font-bold text-black transition-colors hover:bg-white">Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="mx-auto w-full max-w-[360px] rounded-[36px] bg-[#0b0c14] p-3">
          <div className="rounded-[28px] bg-[#f3f3ee] p-4 text-black">
            <div className="flex items-center gap-3 border-b border-black/10 pb-3"><Mark size={40} /><span><span className="block text-[15px] font-bold">5five Fitness · запись</span><span className="block text-[13px] text-black/50">бот</span></span></div>
            <div className="mt-4 min-h-[300px] space-y-2.5">
              {MSGS.map((m, k) => (
                <motion.div key={k} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + k * 0.55, ...SPR }} className={m.me ? 'flex justify-end' : ''}>
                  <div className={`max-w-[85%] rounded-[18px] px-3.5 py-2 text-[15px] ${m.me ? 'rounded-br-[6px] bg-[#2340ff] text-white' : 'rounded-bl-[6px] bg-white shadow-sm'}`}>{m.t}</div>
                  {m.btn && <div className="mt-1.5 flex flex-wrap gap-1.5">{m.btn.map(x => <span key={x} className="rounded-[10px] border border-black/10 bg-white px-3 py-1.5 text-[14px] font-medium">{x}</span>)}</div>}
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
const FACTS = [
  ['Екатерина', 'Тренер', 'Помогла на первом занятии — в отзыве её называют самым заботливым человеком.'],
  ['Алёна Катько', 'Тренер', 'Подробно разбирает технику под разный уровень подготовки.'],
  ['Администраторы и спа', 'Клуб', 'Отдельно хвалят администраторов и спа-зону.'],
]
function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-[#0b0c14] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-4 md:grid-cols-[1fr_2fr]">
          <Reveal className="rounded-[32px] bg-[#d6ff3d] p-7 text-black md:p-9">
            <p className="text-[15px] font-bold text-black/60">Яндекс Карты</p>
            <p className={`${DISP} mt-2 text-[clamp(90px,11vw,160px)] font-black leading-[0.9] tracking-[-0.05em]`}>{b.rating}</p>
            <div className="mt-3 flex gap-1">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={24} fill="#0b0c14" strokeWidth={0} />)}</div>
            <p className="mt-5 text-[19px] font-bold">{b.marks} оценка · {b.rev} отзыва</p>
            <a href={`https://yandex.by/maps/org/5five_fitness/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[#0b0c14] px-5 text-[15px] font-bold text-white">Читать отзывы <ArrowUpRight size={16} /></a>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {FACTS.map(([n, r, t], k) => (
              <Reveal key={n} delay={k * 0.06} className={`flex flex-col rounded-[28px] border border-white/12 p-6 md:p-7 ${k === 2 ? 'sm:col-span-2' : ''}`}>
                <div className="flex items-center gap-3"><span className={`${DISP} grid h-12 w-12 place-items-center rounded-full bg-[#2340ff] text-[18px] font-bold`}>{n[0]}</span><span><span className="block text-[19px] font-bold">{n}</span><span className="block text-[14px] text-white/50">{r}</span></span></div>
                <p className="mt-4 text-[17px] leading-[1.5] text-white/75">{t}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <p className="mt-4 text-[14px] text-white/45">Пересказ отзывов с Яндекс Карт.</p>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
const FAQ = [
  ['Я никогда не занимался. С чего начать?', 'С пробного занятия за 15 BYN. Скажите администратору, что вы новичок, — подскажут, с какого формата удобнее начать.'],
  ['Что взять с собой?', 'Спортивную форму, сменную обувь, воду и полотенце. Для спа-зоны — то, что нужно вам после тренировки; детали уточните у администратора.'],
  ['Как записаться на групповые?', 'Через администратора — по телефону или в Telegram. По отзывам, у клуба есть и приложение для записи на групповые.'],
  ['Чем дневной безлимит отличается от полного?', 'Дневной действует в определённые часы, полный — всё время работы клуба. Точные часы уточните у администратора.'],
  ['Можно заниматься с тренером?', 'Да: персональная тренировка — 45 BYN, сплит (вдвоём) — 70 BYN.'],
  ['Где клуб и как найти вход?', `${b.addr}, ${b.floor} — ${b.metro}.`],
]
function FaqItem({ q, a, open, onClick, id }) {
  return (
    <div className={`rounded-[22px] transition-colors ${open ? 'bg-white' : 'bg-white/55'}`}>
      <h3>
        <button type="button" onClick={onClick} aria-expanded={open} aria-controls={id} className="flex w-full items-center justify-between gap-4 p-5 text-left text-[18px] font-bold md:px-6">
          {q}<motion.span animate={{ rotate: open ? 45 : 0 }} transition={SPR} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${open ? 'bg-[#2340ff] text-white' : 'bg-black/5'}`}><Plus size={18} /></motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden"><p className="px-5 pb-5 text-[16px] leading-[1.55] text-black/65 md:px-6">{a}</p></motion.div>}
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
          <h2 className={`${DISP} text-[clamp(44px,5vw,76px)] font-extrabold leading-[0.95] tracking-[-0.04em]`}>Вопросы</h2>
          <p className="mt-4 text-[17px] text-black/65">Не нашли ответ? <a className="font-bold text-[#2340ff]" href={'tel:' + tel(b.phone)}>{b.phone}</a></p>
        </div>
        <div className="space-y-2">{FAQ.map(([q, a], k) => <FaqItem key={q} id={'ffaq' + k} q={q} a={a} open={o === k} onClick={() => setO(o === k ? -1 : k)} />)}</div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const QUICK = ['Пробное занятие', 'Разовое посещение', 'Персональная тренировка', 'Сплит-тренировка', 'Групповые программы', 'Подобрать абонемент']
const DAYN = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
const PARTS = ['Утро', 'День', 'Вечер']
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
  useEffect(() => { if (bk.s.svc && step > 0 && !bk.s.sent) setStep(0) }, [bk.s.svc])
  const next = e => {
    e.preventDefault()
    if (step === 0) { if (!bk.s.svc) return setErr('Выберите, на что записаться'); setErr(''); return setStep(1) }
    if (step === 1) { if (!day) return setErr('Выберите день'); setErr(''); return setStep(2) }
    bk.submit()
  }
  const chip = on => `min-h-12 rounded-full border-2 px-4 py-2 text-left text-[15px] font-bold transition-colors ${on ? 'border-[#2340ff] bg-[#2340ff] text-white' : 'border-black/15 bg-white hover:border-black/40'}`
  const dd = D.find(x => x.k === day)
  return (
    <section id="book" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-[1fr_1.25fr]">
        <div className="flex flex-col rounded-[36px] bg-[#0b0c14] p-7 text-white md:p-10">
          <h2 className={`${DISP} text-[clamp(44px,6vw,92px)] font-extrabold leading-[0.9] tracking-[-0.04em]`}>Запись<span className="text-[#d6ff3d]">.</span></h2>
          <p className="mt-4 max-w-[420px] text-[17px] leading-[1.5] text-white/75">Три шага — администратор перезвонит и подтвердит время. Пробное занятие — 15 BYN.</p>
          <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto">
            <a href={'tel:' + tel(b.phone)} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#d6ff3d] px-5 text-[16px] font-bold text-black"><Phone size={17} />{b.phone}</a>
            {SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-[52px] w-[52px] place-items-center rounded-full border-2 border-white/30 hover:bg-white/10"><s.Icon width={20} height={20} /></a>)}
          </div>
        </div>
        <div className="rounded-[36px] bg-white p-6 md:p-9">
          {bk.s.sent ? (
            <div role="status" className="flex min-h-[360px] flex-col items-start justify-center">
              <CheckDraw className="text-[#2340ff]" />
              <h3 className={`${DISP} mt-5 text-[30px] font-bold`}>Заявка принята</h3>
              <p className="mt-3 max-w-[440px] text-[17px] text-black/65">Администратор перезвонит и подтвердит время. В готовом сайте заявка сразу придёт в Telegram клуба.</p>
              <button type="button" onClick={() => { bk.reset(); setDay(''); setPart(''); setStep(0) }} className="mt-6 text-[15px] font-bold text-[#2340ff] underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex items-center justify-between"><h3 className="text-[22px] font-bold">{['На что записаться?', 'Когда удобно?', 'Куда перезвонить?'][step]}</h3><span className="text-[15px] text-black/50">Шаг {step + 1} из 3</span></div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">{[0, 1, 2].map(k => <span key={k} className="h-1.5 overflow-hidden rounded-full bg-black/10"><motion.span className="block h-full bg-[#2340ff]" animate={{ width: step >= k ? '100%' : '0%' }} /></span>)}</div>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }} className="mt-6 min-h-[220px]">
                  {step === 0 && <fieldset><legend className="sr-only">Услуга</legend>
                    <div className="flex flex-wrap gap-2">{QUICK.map(q => <button key={q} type="button" aria-pressed={bk.s.svc === q} onClick={() => { bk.upd('svc', q); setErr('') }} className={chip(bk.s.svc === q)}>{q}</button>)}</div>
                    {bk.s.svc && !QUICK.includes(bk.s.svc) && <p className="mt-4 rounded-[14px] bg-[#d6ff3d]/50 p-3 text-[15px]"><b>Выбрано:</b> {bk.s.svc}</p>}
                  </fieldset>}
                  {step === 1 && <div className="space-y-5">
                    <fieldset><legend className="text-[15px] font-semibold text-black/60">День</legend>
                      <div className="mt-2 grid grid-cols-4 gap-1.5 sm:grid-cols-7">{D.map(x => <button key={x.k} type="button" aria-pressed={day === x.k} onClick={() => { setDay(x.k); setErr('') }} className={`flex h-16 flex-col items-center justify-center rounded-[14px] border-2 text-[14px] font-bold ${day === x.k ? 'border-[#2340ff] bg-[#2340ff] text-white' : 'border-black/12'}`}><span className="text-[12px] opacity-70">{x.top}</span>{x.num}</button>)}</div>
                    </fieldset>
                    <fieldset><legend className="text-[15px] font-semibold text-black/60">Время суток</legend>
                      <div className="mt-2 flex flex-wrap gap-1.5">{PARTS.map(p => <button key={p} type="button" aria-pressed={part === p} onClick={() => setPart(part === p ? '' : p)} className={chip(part === p)}>{p}</button>)}</div>
                    </fieldset>
                  </div>}
                  {step === 2 && <div className="space-y-4">
                    <label className="block"><span className="text-[15px] font-semibold">Имя</span>
                      <input ref={nameRef} value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className="mt-1.5 h-14 w-full rounded-[16px] border-2 border-black/15 px-4 text-[17px] outline-none focus:border-[#2340ff]" /></label>
                    <label className="block"><span className="text-[15px] font-semibold">Телефон *</span>
                      <input value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby="f-perr"
                        className={`mt-1.5 h-14 w-full rounded-[16px] border-2 px-4 text-[17px] outline-none focus:border-[#2340ff] ${bk.s.err ? 'border-[#c0392b]' : 'border-black/15'}`} /></label>
                    {bk.s.err && <p id="f-perr" className="text-[15px] font-semibold text-[#c0392b]">Проверьте номер: нужно 12 цифр с кодом +375.</p>}
                    <p className="text-[14px] text-black/55">{bk.s.svc} · {dd ? dd.top + ' ' + dd.num : ''}{part ? ', ' + part.toLowerCase() : ''}</p>
                  </div>}
                </motion.div>
              </AnimatePresence>
              {err && <p role="alert" className="text-[15px] font-semibold text-[#c0392b]">{err}</p>}
              <div className="mt-6 flex items-center justify-between gap-3">
                {step ? <button type="button" onClick={() => setStep(step - 1)} className="h-12 px-2 text-[15px] font-bold">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-14 items-center gap-2 rounded-full bg-[#2340ff] px-6 text-[17px] font-bold text-white disabled:opacity-60">{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Отправить'} <ArrowRight size={18} /></button>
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
          <h2 className={`${DISP} text-[clamp(34px,3.6vw,52px)] font-extrabold leading-[0.95] tracking-[-0.03em]`}>Контакты</h2>
          <dl className="mt-7 space-y-5 text-[17px]">
            <div><dt className="text-[14px] font-semibold text-black/55">Адрес</dt><dd className="mt-1 font-bold">{b.city}, {b.addr}, {b.floor}</dd><dd className="text-[15px] text-black/60">{b.metro}</dd></div>
            <div><dt className="text-[14px] font-semibold text-black/55">Телефон</dt><dd className="mt-1"><a href={'tel:' + tel(b.phone)} className="text-[24px] font-extrabold text-[#2340ff]">{b.phone}</a></dd></div>
            <div><dt className="flex items-center gap-1.5 text-[14px] font-semibold text-black/55"><Clock size={14} />Часы работы</dt><dd className="mt-1">Вечером до 21:00 — точный график уточняйте</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">{SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-12 w-12 place-items-center rounded-full bg-[#0b0c14] text-white transition-colors hover:bg-[#2340ff]"><s.Icon width={20} height={20} /></a>)}</div>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href="#book" data-svc="Пробное занятие" className="inline-flex h-12 items-center gap-1.5 rounded-full bg-[#2340ff] px-5 text-[15px] font-bold text-white">Пробное <ArrowRight size={16} /></a>
            <a href={`https://yandex.by/maps/?rtext=~${encodeURIComponent('Минск, ' + b.addr)}`} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-full border-2 border-black/15 px-5 text-[15px] font-bold">Маршрут <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[32px] md:h-auto md:min-h-[480px]"><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

function App() {
  useSmooth()
  const active = useSpy(['club', 'plans', 'first', 'bot', 'reviews', 'faq', 'book', 'contact'])
  return (
    <MotionConfig reducedMotion="user">
      <div className={`relative overflow-x-clip ${BODY}`} style={{ background: BG, color: INK }}>
        <Ribbon name={b.name} bg={INK} fg={BG} />
        <Header active={active} />
        <main>
          <Hero />
          <Club />
          <Plans />
          <First />
          <Bot />
          <Reviews />
          <Faq />
          <Book />
          <Contact />
        </main>
        <footer className="px-4 pb-10 md:px-8">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 border-t border-black/15 pt-6 text-[15px] text-black/60">
            <span>© 2026 {b.name} · Концепт сайта — Артём</span>
            <span>{b.city}, {b.addr} · <a href={'tel:' + tel(b.phone)}>{b.phone}</a></span>
          </div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#f3f3ee]/95 backdrop-blur border-t border-black/10" callCls="rounded-full border-2 border-black text-[16px]" bookCls="rounded-full bg-[#2340ff] text-white text-[16px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
