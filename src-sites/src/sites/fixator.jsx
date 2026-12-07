import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useInView, AnimatePresence, MotionConfig } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, Check, Plus, Star, MapPin, Clock, Send, Bell, Wrench, ImagePlus, X, PhoneCall, ClipboardCheck } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, IG, TG, PORTFOLIO } from '../lib/kit'

const Scene = lazy(() => import('./fixator3d'))

const b = {
  slug: 'fixator', name: 'СТО Фиксатор', addr: 'ГСПК «Янка», Новодворский с/с', city: 'Минский р-н', near: 'юго-восток, у Большого Тростенца · ост. «Большой Тростенец» ~920 м',
  phone: '+375 33 661-72-70', rating: '5,0', marks: 123, rev: 53, oid: '182968316012',
  ig: 'https://instagram.com/fixator.minsk', tg: 'https://t.me/+375336617270', viber: 'viber://chat?number=%2B375336617270',
}
const PAPER = '#e9e8e4', INK = '#121212', OR = '#ff5a00', BL = '#2a5bd7'
const SANS = "font-['Onest',sans-serif]"
const MONO = "font-['JetBrains_Mono',monospace]"
const SPR = { type: 'spring', stiffness: 420, damping: 30 }
const BOT = PORTFOLIO + 'bot/?b=' + b.slug
const VB = p => (<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...p}><path d="M12 2.2c-5 0-9 3.3-9 8.3 0 2.8 1.3 4.8 3.4 6.1V21l3.4-2.4c.7.1 1.4.2 2.2.2 5 0 9-3.3 9-8.3S17 2.2 12 2.2Zm4.6 11.9-.8.8c-.5.4-1.3.2-2.6-.5a12 12 0 0 1-4.9-5.1c-.3-.8-.3-1.4.1-1.8l.7-.7c.3-.3.8-.2 1 .1l1 1.5c.2.3.1.7-.1.9l-.4.4c.5 1.2 1.5 2.2 2.8 2.8l.4-.4c.3-.2.6-.3.9-.1l1.5 1c.4.3.5.8.4 1.1Z" /></svg>)
const SOC = [{ k: 'Telegram', href: b.tg, Icon: TG }, { k: 'Viber', href: b.viber, Icon: VB }, { k: 'Instagram', href: b.ig, Icon: IG }]
const go = id => { const el = document.querySelector(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { offset: -70 }) : el.scrollIntoView({ behavior: 'smooth' }) }
const pick = d => { window.dispatchEvent(new CustomEvent('fx-pick', { detail: d })); go('#book') }
const Tag = ({ n, children, light }) => <p className={`${MONO} flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] ${light ? 'text-white/70' : 'text-[#121212]/60'}`}><span className="grid h-6 min-w-6 place-items-center rounded-[6px] bg-[#ff5a00] px-1 text-white">{n}</span>{children}</p>

function useSpy(ids) {
  const [a, setA] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setA(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return a
}

/* shared signal: strut displacement history drives scope + letters */
function useSignal() {
  const sig = useRef({ x: 0, hist: new Float32Array(240) })
  useEffect(() => {
    let id
    const tick = () => { const s = sig.current; s.hist.copyWithin(0, 1); s.hist[s.hist.length - 1] = s.x; id = requestAnimationFrame(tick) }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [])
  return sig
}

/* letters ride the suspension: each glyph reads the signal a few frames later */
function SpringText({ text, sig, className = '' }) {
  const refs = useRef([])
  useEffect(() => {
    let id
    const tick = () => {
      const h = sig.current.hist, n = h.length
      refs.current.forEach((el, i) => { if (el) { const v = h[Math.max(0, n - 1 - i * 2)]; el.style.transform = `translateY(${v * 60}px) scaleY(${1 - v * 0.5})` } })
      id = requestAnimationFrame(tick)
    }
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [])
  let k = 0
  return (
    <span className={'block ' + className} aria-label={text}>
      {text.split(' ').map((w, wi, arr) => (
        <span key={wi} aria-hidden="true" className="inline-block whitespace-nowrap">
          {[...w].map((ch, ci) => { const idx = k++; return <span key={ci} ref={el => (refs.current[idx] = el)} className="inline-block origin-bottom will-change-transform">{ch}</span> })}
          {wi < arr.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  )
}

function Scope({ sig, color }) {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, g = c.getContext('2d'); let id
    const draw = () => {
      const w = c.width = c.clientWidth * 2, h = c.height = c.clientHeight * 2
      g.clearRect(0, 0, w, h)
      g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1
      for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(i * w / 8, 0); g.lineTo(i * w / 8, h); g.stroke() }
      g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke()
      const H = sig.current.hist, n = H.length
      g.strokeStyle = color; g.lineWidth = 4; g.beginPath()
      for (let i = 0; i < n; i++) { const x = i / (n - 1) * w, y = h / 2 + H[i] * h * 0.9; i ? g.lineTo(x, y) : g.moveTo(x, y) }
      g.stroke()
      id = requestAnimationFrame(draw)
    }
    id = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(id)
  }, [color])
  return <canvas ref={ref} className="h-full w-full" aria-hidden="true" />
}

/* ---------------- header ---------------- */
const NAV = [['services', 'Работы'], ['symptom', 'Что случилось?'], ['how', 'Как работаем'], ['reviews', 'Отзывы'], ['contact', 'Как доехать']]
function Header({ active }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#121212]/15 bg-[#e9e8e4]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 md:px-8">
        <a href="#top" className="flex items-center gap-2" aria-label="СТО Фиксатор — наверх"><span className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#121212] text-[#ff5a00]"><Wrench size={18} /></span><span className="text-[20px] font-extrabold tracking-[-0.02em]">ФИКСАТОР<span className={`${MONO} ml-1.5 text-[12px] font-bold text-[#121212]/50`}>СТО</span></span></a>
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Разделы">
          {NAV.map(([id, t], i) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined} className={`flex items-center gap-1.5 rounded-[10px] px-3 py-2 text-[15px] font-semibold transition-colors ${active === id ? 'bg-[#121212] text-white' : 'hover:bg-[#121212]/5'}`}><span className={`${MONO} text-[11px] ${active === id ? 'text-[#ff5a00]' : 'text-[#121212]/40'}`}>0{i + 1}</span>{t}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={'tel:' + tel(b.phone)} className="hidden items-center gap-2 px-2 text-[15px] font-bold md:flex"><Phone size={16} />{b.phone}</a>
          <a href="#book" className="inline-flex h-10 items-center rounded-[10px] bg-[#ff5a00] px-4 text-[15px] font-bold text-white">Записаться</a>
        </div>
      </div>
    </header>
  )
}

/* ---------------- hero ---------------- */
const MODES = [['worn', 'Изношенный', 0.06], ['ok', 'Исправный', 0.5]]
function Hero({ sig }) {
  const lite = useLite()
  const box = useRef(null)
  const inView = useInView(box, { margin: '100px' })
  const [ready, setReady] = useState(false)
  const [mode, setMode] = useState(0)
  const [bump, setBump] = useState(0)
  useEffect(() => { const t = setTimeout(() => setReady(true), 250); return () => clearTimeout(t) }, [])
  useEffect(() => { if (!ready) return; const t = setTimeout(() => setBump(1), 1400); return () => clearTimeout(t) }, [ready])
  return (
    <section id="top" className="relative px-4 pb-16 pt-8 md:px-8 md:pb-24 md:pt-10">
      <div className="mx-auto grid max-w-[1320px] items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
        <div>
          <div className="flex flex-wrap gap-2">
            <a href="#contact" className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#121212]/20 bg-white/60 px-3 py-1.5 text-[14px] font-semibold"><MapPin size={15} className="text-[#ff5a00]" />За МКАД · у Большого Тростенца</a>
            <a href="#reviews" className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#121212] px-3 py-1.5 text-[14px] font-bold text-white"><Star size={14} fill="#ff5a00" strokeWidth={0} />{b.rating} · {b.marks} оценки</a>
          </div>
          <h1 className="mt-6 text-[clamp(48px,7vw,108px)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em]">
            <SpringText text="Ремонт" sig={sig} />
            <SpringText text="подвески" sig={sig} className="text-[#ff5a00]" />
            <span className={`${MONO} mt-3 block text-[clamp(14px,1.6vw,21px)] font-bold normal-case tracking-normal text-[#121212]/70`}>и всего остального — СТО «Фиксатор»</span>
          </h1>
          <p className="mt-6 max-w-[520px] text-[16px] leading-[1.55] text-[#121212]/75 md:text-[18px]">Подвеска, тормоза и проточка дисков, рулевое, сцепление, глушитель, ТО и компьютерная диагностика. Перед работами звонят и объясняют объём — цена совпадает со сметой, пишут в отзывах.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#book" className="inline-flex h-14 items-center gap-2 rounded-[14px] bg-[#ff5a00] px-7 text-[17px] font-bold text-white shadow-[0_5px_0_#a83b00] transition-transform active:translate-y-[4px] active:shadow-none">Записаться на ремонт <ArrowRight size={18} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-[14px] border-2 border-[#121212] px-6 text-[17px] font-bold"><Phone size={18} />{b.phone}</a>
          </div>
          <p className="mt-3 text-[15px] text-[#121212]/60">Звонок, Telegram или Viber · онлайн-заявка с фото — ниже</p>
        </div>

        <div className="relative overflow-hidden rounded-[28px] border-2 border-[#121212] bg-[#f6f5f2]">
          <div className={`${MONO} flex items-center justify-between border-b-2 border-[#121212] px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.08em]`}>
            <span>Тест амортизатора · FX-01</span><span className="flex items-center gap-1.5"><span className="h-2 w-2 animate-pulse rounded-full bg-[#ff5a00]" />live</span>
          </div>
          <div ref={box} className="relative h-[340px] sm:h-[400px] lg:h-[450px]">
            {ready && !lite && <Suspense fallback={null}><div className="absolute inset-0 md:cursor-ns-resize"><Scene active={inView} sig={sig} zeta={MODES[mode][2]} bump={bump} /></div></Suspense>}
            {lite && <div className="grid h-full place-items-center"><Wrench size={150} strokeWidth={1.2} className="text-[#ff5a00]" /></div>}
            <div className={`${MONO} pointer-events-none absolute left-4 top-4 space-y-1.5 text-[12px] font-bold`}>
              {[['01', 'опора'], ['02', 'пружина'], ['03', 'амортизатор']].map(([n, t]) => <p key={n} className="flex items-center gap-1.5"><span className="rounded-[4px] bg-[#121212] px-1 text-white">{n}</span>{t}</p>)}
            </div>
            <p className={`${MONO} pointer-events-none absolute right-4 top-4 hidden max-w-[150px] text-right text-[12px] text-[#121212]/55 md:block`}>Потяните пружину мышью вниз и отпустите</p>
          </div>
          <div className="grid gap-3 border-t-2 border-[#121212] bg-[#121212] p-3 text-white sm:grid-cols-[1fr_auto]">
            <div className="h-[72px] rounded-[12px] bg-[#1e1e1e]"><Scope sig={sig} color={mode ? '#4f8bff' : '#ff5a00'} /></div>
            <div className="flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-1 rounded-[12px] bg-[#1e1e1e] p-1" role="group" aria-label="Состояние амортизатора">
                {MODES.map(([k, t], i) => <button key={k} type="button" aria-pressed={mode === i} onClick={() => { setMode(i); setBump(n => n + 1) }} className={`h-9 rounded-[9px] px-2.5 text-[13px] font-bold transition-colors ${mode === i ? (i ? 'bg-[#2a5bd7]' : 'bg-[#ff5a00]') : 'text-white/70'}`}>{t}</button>)}
              </div>
              <button type="button" onClick={() => setBump(n => n + 1)} className="h-9 rounded-[10px] border border-white/30 px-3 text-[13px] font-bold hover:bg-white/10">Наехать на кочку</button>
            </div>
          </div>
          <p className="bg-[#121212] px-4 pb-3 text-[14px] leading-snug text-white/70">{mode ? 'Исправный амортизатор гасит колебания за одно-два движения.' : 'Изношенный — машина «плавает» и долго раскачивается. Пора на диагностику подвески.'}</p>
        </div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
const SV = [
  ['Подвеска', 'Диагностика и ремонт: амортизаторы, рычаги, сайлентблоки, стойки.'],
  ['Тормоза', 'Колодки, суппорты, диски. Проточка тормозных дисков на месте.'],
  ['Рулевое управление', 'Тяги, наконечники, рейка — найдём люфт и стук.'],
  ['Трансмиссия и сцепление', 'Замена сцепления, ремонт КПП. По отзыву — сцепление Zafira в срок и по смете.'],
  ['Глушитель', 'Ремонт и замена элементов выхлопной системы.'],
  ['Компьютерная диагностика', 'Считаем ошибки и объясним, что с ними делать.'],
  ['ТО и замена масла', 'Плановое обслуживание, жидкости и фильтры.'],
  ['ГРМ и ГБЦ', 'Замена ремня/цепи ГРМ, работы с головкой блока.'],
  ['Пескоструй', 'Очистка деталей от ржавчины и старой краски.'],
  ['Промывка печки', 'Скидка 10% — по данным карточки СТО.'],
]
function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-[#121212] px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <Tag n="01" light>Работы</Tag>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(44px,6.4vw,96px)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em]">Что ремонтируем</h2>
          <p className="max-w-[420px] text-[16px] leading-[1.55] text-white/60">Цены на карточке СТО не опубликованы: стоимость называют после диагностики и согласовывают с вами до начала работ.</p>
        </div>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-[22px] border border-white/15 bg-white/15 md:grid-cols-2">
          {SV.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={(i % 2) * 0.05} className="group flex items-center justify-between gap-4 bg-[#121212] p-6 transition-colors hover:bg-[#1c1c1c] md:p-7">
              <div className="flex gap-4">
                <span className={`${MONO} pt-1 text-[13px] font-bold text-[#ff5a00]`}>{String(i + 1).padStart(2, '0')}</span>
                <span><h3 className="text-[22px] font-bold leading-tight">{t}</h3><p className="mt-1 text-[15px] leading-[1.5] text-white/60">{d}</p></span>
              </div>
              <button type="button" onClick={() => pick({ svc: t })} className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-[12px] border border-white/30 px-4 text-[15px] font-bold transition-colors group-hover:border-[#ff5a00] group-hover:bg-[#ff5a00]">Записаться</button>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- symptom → request (useful feature) ---------------- */
const SYM = [
  ['Стучит спереди на кочках', 'Подвеска', 'Проверим амортизаторы, стойки стабилизатора, шаровые и сайлентблоки.'],
  ['Машина раскачивается, «плывёт»', 'Подвеска', 'Похоже на износ амортизаторов — проверим на подъёмнике.'],
  ['Скрип или вибрация при торможении', 'Тормоза', 'Осмотрим колодки и диски. Если диски «повело» — проточка.'],
  ['Тянет в сторону, люфт руля', 'Рулевое', 'Проверим тяги, наконечники и рулевую рейку.'],
  ['Пробуксовывает сцепление', 'Сцепление', 'Диагностика сцепления и привода, смета до начала работ.'],
  ['Громко гудит выхлоп', 'Глушитель', 'Найдём прогар или разрушенный элемент выхлопной системы.'],
  ['Горит «Check Engine»', 'Диагностика', 'Компьютерная диагностика: считаем ошибки и объясним их.'],
  ['Пора на ТО / масло', 'ТО', 'Плановое обслуживание по пробегу и регламенту.'],
]
function Symptom() {
  const [sel, setSel] = useState(0)
  const [car, setCar] = useState('')
  const [files, setFiles] = useState([])
  const s = SYM[sel]
  const onFiles = e => setFiles(f => [...f, ...[...e.target.files].map(x => ({ n: x.name, url: x.type.startsWith('image') ? URL.createObjectURL(x) : '' }))].slice(0, 4))
  return (
    <section id="symptom" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <Tag n="02">Что случилось?</Tag>
        <h2 className="mt-4 max-w-[960px] text-[clamp(40px,5.6vw,84px)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">Опишите симптом — <span className="text-[#ff5a00]">остальное наша работа</span></h2>
        <p className="mt-4 max-w-[600px] text-[17px] leading-[1.55] text-[#121212]/70">Выберите, что беспокоит, укажите марку и приложите фото или видео. Мастер позвонит, скажет, что проверить, и назовёт удобное время.</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.05fr_1fr]">
          <fieldset className="rounded-[24px] border-2 border-[#121212] bg-white p-5 md:p-6">
            <legend className="sr-only">Симптом</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {SYM.map(([t, sys], i) => (
                <button key={t} type="button" aria-pressed={sel === i} onClick={() => setSel(i)} className={`flex min-h-[60px] items-center justify-between gap-2 rounded-[14px] border-2 px-4 py-2 text-left text-[15px] font-bold transition-colors ${sel === i ? 'border-[#ff5a00] bg-[#ff5a00] text-white' : 'border-[#121212]/12 hover:border-[#121212]/50'}`}>
                  {t}<span className={`${MONO} shrink-0 text-[11px] ${sel === i ? 'text-white/80' : 'text-[#121212]/45'}`}>{sys}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-col rounded-[24px] bg-[#121212] p-5 text-white md:p-7" aria-live="polite">
            <p className={`${MONO} text-[12px] font-bold uppercase tracking-[0.08em] text-[#ff5a00]`}>Система: {s[1]}</p>
            <AnimatePresence mode="wait"><motion.p key={sel} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 text-[22px] font-bold leading-snug">{s[2]}</motion.p></AnimatePresence>
            <label className="mt-5 block"><span className="text-[14px] font-semibold text-white/60">Марка, модель, год</span>
              <input value={car} onChange={e => setCar(e.target.value)} placeholder="Например: Opel Zafira 2008" className="mt-1.5 h-14 w-full rounded-[14px] border-2 border-white/15 bg-[#1e1e1e] px-4 text-[17px] text-white outline-none placeholder:text-white/35 focus:border-[#ff5a00]" /></label>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <label className="inline-flex h-14 cursor-pointer items-center gap-2 rounded-[14px] border-2 border-dashed border-white/30 px-4 text-[15px] font-bold hover:border-[#ff5a00]">
                <ImagePlus size={18} />Фото или видео<input type="file" accept="image/*,video/*" multiple onChange={onFiles} className="sr-only" />
              </label>
              {files.map((f, i) => (
                <span key={i} className="relative grid h-14 w-14 place-items-center overflow-hidden rounded-[12px] bg-[#1e1e1e] text-[10px]">
                  {f.url ? <img src={f.url} alt="" className="h-full w-full object-cover" /> : <span className={MONO}>видео</span>}
                  <button type="button" onClick={() => setFiles(fs => fs.filter((_, k) => k !== i))} aria-label={'Убрать ' + f.n} className="absolute right-0.5 top-0.5 grid h-5 w-5 place-items-center rounded-full bg-black/70"><X size={12} /></button>
                </span>
              ))}
            </div>
            <p className="mt-2 text-[13px] text-white/45">В демо файлы никуда не отправляются. В готовом сайте фото придёт мастеру в Telegram вместе с заявкой.</p>
            <button type="button" onClick={() => pick({ svc: s[1] + ': ' + s[0], car, photos: files.length })} className="mt-6 inline-flex h-14 items-center justify-center gap-2 rounded-[14px] bg-[#ff5a00] px-6 text-[17px] font-bold lg:mt-auto">Отправить заявку с этим <ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const STEPS = [
  [Send, 'Заявка', 'Звонок, Telegram, Viber или форма с фото. Часто записывают уже на следующий день.'],
  [Wrench, 'Диагностика', 'Мастер смотрит машину и находит причину, а не меняет всё подряд.'],
  [PhoneCall, 'Звонок со сметой', 'До начала работ звоним, объясняем объём и цену. Без вашего «да» не начинаем.'],
  [ClipboardCheck, 'Готово', 'Ремонт в оговорённый срок, цена — как в смете. По просьбе восстановим родную деталь.'],
]
function How() {
  return (
    <section id="how" className="scroll-mt-20 border-y-2 border-[#121212] bg-[#f6f5f2] px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <Tag n="03">Как работаем</Tag>
        <h2 className="mt-4 text-[clamp(40px,5.6vw,84px)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">Смета = <span className="text-[#2a5bd7]">цена</span></h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([I, t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.07} className="relative rounded-[22px] border-2 border-[#121212] bg-white p-6">
              <div className="flex items-center justify-between"><span className={`${MONO} text-[44px] font-bold leading-none text-[#ff5a00]`}>{i + 1}</span><span className="grid h-11 w-11 place-items-center rounded-[12px] bg-[#121212] text-white"><I size={20} /></span></div>
              <h3 className="mt-6 text-[22px] font-bold">{t}</h3>
              <p className="mt-2 text-[16px] leading-[1.5] text-[#121212]/70">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- bot ---------------- */
const MSGS = [
  { me: false, t: 'Здравствуйте! СТО «Фиксатор». Что беспокоит?', btn: ['Стук', 'Тормоза', 'ТО'] },
  { me: true, t: 'Стук спереди · Opel Zafira [фото]' },
  { me: false, t: 'Принято. Мастер посмотрит фото. Удобно:', btn: ['Завтра 9:00', 'Чт 14:00'] },
  { me: true, t: 'Завтра 9:00' },
  { me: false, t: 'Записали! Напомню за 2 часа.' },
]
function Bot() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  return (
    <section ref={ref} id="bot" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 rounded-[28px] border-2 border-[#121212] bg-white p-6 shadow-[8px_8px_0_#121212] md:grid-cols-[1.1fr_1fr] md:p-12">
        <div>
          <Tag n="04">Telegram</Tag>
          <h2 className="mt-4 text-[clamp(36px,4.6vw,66px)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">Запись через Telegram-бот</h2>
          <p className="mt-4 max-w-[520px] text-[18px] leading-[1.55] text-[#121212]/75">Запись в 3 касания: симптом, фото, время. Бот напомнит за 2 часа, а мастер сразу получит заявку в Telegram.</p>
          <ul className="mt-6 grid gap-2 text-[16px] font-semibold">
            {[[ImagePlus, 'Марка, симптом и фото — одним сообщением'], [Bell, 'Напоминание за 2 часа'], [Send, 'Заявка сразу у мастера в Telegram']].map(([I, t]) => <li key={t} className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-[8px] bg-[#ff5a00] text-white"><I size={16} /></span>{t}</li>)}
          </ul>
          <a href={BOT} className="mt-8 inline-flex h-14 items-center gap-2 rounded-[14px] bg-[#121212] px-7 text-[17px] font-bold text-white transition-colors hover:bg-[#ff5a00]">Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="mx-auto w-full max-w-[360px] rounded-[30px] bg-[#121212] p-3">
          <div className="rounded-[22px] bg-[#f6f5f2] p-4">
            <div className="flex items-center gap-3 border-b border-[#121212]/10 pb-3">
              <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-[#121212] text-[#ff5a00]"><Wrench size={18} /></span>
              <span><span className="block text-[15px] font-bold">Фиксатор · запись</span><span className={`${MONO} block text-[12px] text-[#121212]/50`}>бот</span></span>
            </div>
            <div className="mt-4 min-h-[290px] space-y-2.5">
              {MSGS.map((m, k) => (
                <motion.div key={k} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + k * 0.55, ...SPR }} className={m.me ? 'flex justify-end' : ''}>
                  <div className={`max-w-[85%] rounded-[14px] px-3.5 py-2 text-[15px] ${m.me ? 'rounded-br-[4px] bg-[#ff5a00] text-white' : 'rounded-bl-[4px] bg-white shadow-sm'}`}>{m.t}</div>
                  {m.btn && <div className="mt-1.5 flex flex-wrap gap-1.5">{m.btn.map(x => <span key={x} className="rounded-[8px] border border-[#121212]/15 bg-white px-3 py-1.5 text-[14px] font-medium">{x}</span>)}</div>}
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
    <section id="reviews" className="scroll-mt-20 bg-[#ff5a00] px-4 py-20 text-[#121212] md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <div>
          <Tag n="05">Отзывы · Яндекс Карты</Tag>
          <p className="mt-3 text-[clamp(120px,15vw,220px)] font-extrabold leading-[0.82] tracking-[-0.06em]">{b.rating}</p>
          <p className="mt-4 text-[20px] font-bold">{b.marks} оценки · {b.rev} отзыва</p>
          <a href={`https://yandex.by/maps/org/sto_fiksator/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-6 inline-flex h-12 items-center gap-2 rounded-[12px] bg-[#121212] px-5 text-[15px] font-bold text-white">Читать отзывы <ArrowUpRight size={16} /></a>
        </div>
        <div className="grid gap-3">
          {[
            ['Мастер Роман', 'Оперативная и честная диагностика. Сцепление Opel Zafira заменили в срок, цена совпала со сметой.'],
            ['Родная деталь', 'По просьбе клиента Роман восстановил оригинальный стартер вместо установки аналога.'],
            ['«Быстро, недорого, вежливо»', 'Перед работами позвонили и объяснили объём, записали на следующий день.'],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.06} className="rounded-[20px] bg-[#121212] p-6 text-white">
              <p className="text-[20px] font-bold">{t}</p>
              <p className="mt-1.5 text-[16px] leading-[1.55] text-white/70">{d}</p>
            </Reveal>
          ))}
          <p className={`${MONO} text-[12px] text-[#121212]/70`}>Пересказ отзывов с Яндекс Карт.</p>
        </div>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
const FAQ = [
  ['Сколько стоит ремонт?', 'Цены зависят от машины и объёма. Сначала диагностика, затем мастер звонит со сметой — работы начинаются только после вашего согласия.'],
  ['Как быстро можно попасть?', 'Зависит от загрузки. По отзывам, бывает запись уже на следующий день — уточните по телефону или в Telegram.'],
  ['Можно со своими запчастями?', 'Обсудите это с мастером при записи — он подскажет по конкретной детали.'],
  ['Как вас найти? Это же гаражный кооператив', 'Да, СТО в ГСПК «Янка» у Большого Тростенца, за МКАД. Постройте маршрут по кнопке в контактах или позвоните — подскажут, как проехать к боксу.'],
  ['Ремонтируете деталь или только меняете?', 'По возможности ремонтируют: в отзыве описано, как восстановили оригинальный стартер вместо аналога.'],
  ['Какой график работы?', 'Точный график на карточке не указан — уточняйте по телефону.'],
]
function FaqItem({ q, a, open, onClick, id }) {
  return (
    <div className="border-b-2 border-[#121212]/12">
      <h3>
        <button type="button" onClick={onClick} aria-expanded={open} aria-controls={id} className="flex w-full items-center justify-between gap-4 py-5 text-left text-[18px] font-bold">
          {q}<motion.span animate={{ rotate: open ? 45 : 0 }} transition={SPR} className={`grid h-10 w-10 shrink-0 place-items-center rounded-[10px] ${open ? 'bg-[#ff5a00] text-white' : 'bg-[#121212]/5'}`}><Plus size={18} /></motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden"><p className="max-w-[720px] pb-5 text-[16px] leading-[1.6] text-[#121212]/70">{a}</p></motion.div>}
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
          <Tag n="06">FAQ</Tag>
          <h2 className="mt-4 text-[clamp(44px,5.6vw,80px)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em]">Вопросы</h2>
          <p className="mt-4 text-[17px] text-[#121212]/70">Не нашли ответ? <a className="font-bold text-[#ff5a00]" href={'tel:' + tel(b.phone)}>{b.phone}</a></p>
        </div>
        <div className="border-t-2 border-[#121212]/12">{FAQ.map(([q, a], k) => <FaqItem key={q} id={'fxfaq' + k} q={q} a={a} open={o === k} onClick={() => setO(o === k ? -1 : k)} />)}</div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const QUICK = ['Подвеска', 'Тормоза', 'Рулевое управление', 'Трансмиссия и сцепление', 'Глушитель', 'Компьютерная диагностика', 'ТО и замена масла', 'Другое — опишу']
const WHEN = ['Как можно скорее', 'На этой неделе', 'Не срочно']
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0)
  const [car, setCar] = useState('')
  const [photos, setPhotos] = useState(0)
  const [when, setWhen] = useState('Как можно скорее')
  const [err, setErr] = useState('')
  const nameRef = useRef(null)
  useEffect(() => { if (step === 2) nameRef.current?.focus() }, [step])
  useEffect(() => {
    const h = e => { bk.upd('svc', e.detail.svc); if (e.detail.car) setCar(e.detail.car); setPhotos(e.detail.photos || 0); setStep(0); setErr('') }
    window.addEventListener('fx-pick', h); return () => window.removeEventListener('fx-pick', h)
  }, [])
  const next = e => {
    e.preventDefault()
    if (step === 0) { if (!bk.s.svc) return setErr('Выберите, что ремонтируем'); setErr(''); return setStep(1) }
    if (step === 1) return setStep(2)
    bk.submit()
  }
  const chip = on => `min-h-[48px] rounded-[12px] border-2 px-4 py-2 text-left text-[16px] font-bold transition-colors ${on ? 'border-[#121212] bg-[#121212] text-white' : 'border-[#121212]/15 bg-white hover:border-[#121212]/50'}`
  return (
    <section id="book" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col rounded-[28px] bg-[#121212] p-7 text-white md:p-10">
          <Tag n="07" light>Запись</Tag>
          <h2 className="mt-4 text-[clamp(44px,6vw,88px)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em]">Записаться <span className="text-[#ff5a00]">на ремонт</span></h2>
          <p className="mt-4 max-w-[420px] text-[17px] leading-[1.55] text-white/70">Три шага: что и на какой машине, когда удобно, контакты. Мастер перезвонит и согласует время.</p>
          <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto">
            {SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-[52px] w-[52px] place-items-center rounded-[12px] border border-white/30 hover:bg-white/10"><s.Icon width={20} height={20} /></a>)}
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-[52px] items-center gap-2 rounded-[12px] bg-[#ff5a00] px-5 text-[16px] font-bold"><Phone size={17} />{b.phone}</a>
          </div>
        </div>
        <div className="rounded-[28px] border-2 border-[#121212] bg-white p-6 md:p-9">
          {bk.s.sent ? (
            <div role="status" className="flex min-h-[360px] flex-col items-start justify-center">
              <CheckDraw className="text-[#ff5a00]" />
              <h3 className="mt-5 text-[34px] font-extrabold uppercase tracking-[-0.03em]">Заявка принята</h3>
              <p className="mt-2 max-w-[440px] text-[17px] text-[#121212]/70">Мастер перезвонит, уточнит симптом и время. В готовом сайте заявка с фото сразу придёт в Telegram СТО.</p>
              <button type="button" onClick={() => { bk.reset(); setCar(''); setPhotos(0); setStep(0) }} className="mt-6 text-[15px] font-bold text-[#ff5a00] underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex items-center justify-between"><h3 className="text-[22px] font-bold">{['Что ремонтируем?', 'Когда удобно?', 'Куда перезвонить?'][step]}</h3><span className={`${MONO} text-[14px] text-[#121212]/50`}>{step + 1}/3</span></div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">{[0, 1, 2].map(k => <span key={k} className="h-1.5 overflow-hidden rounded-full bg-[#121212]/10"><motion.span className="block h-full bg-[#ff5a00]" animate={{ width: step >= k ? '100%' : '0%' }} /></span>)}</div>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }} className="mt-6 min-h-[230px]">
                  {step === 0 && <div className="space-y-4">
                    <fieldset><legend className="sr-only">Работы</legend>
                      <div className="flex flex-wrap gap-2">{QUICK.map(q => <button key={q} type="button" aria-pressed={bk.s.svc === q} onClick={() => { bk.upd('svc', q); setErr('') }} className={chip(bk.s.svc === q)}>{q}</button>)}</div>
                      {bk.s.svc && !QUICK.includes(bk.s.svc) && <p className="mt-3 rounded-[12px] bg-[#e9e8e4] p-3 text-[15px]"><b>Выбрано:</b> {bk.s.svc}{photos ? ` · фото: ${photos}` : ''}</p>}
                    </fieldset>
                    <label className="block"><span className="text-[15px] font-semibold text-[#121212]/60">Марка, модель, год</span>
                      <input value={car} onChange={e => setCar(e.target.value)} placeholder="Например: Opel Zafira 2008" className="mt-1.5 h-14 w-full rounded-[14px] border-2 border-[#121212]/15 px-4 text-[17px] outline-none focus:border-[#ff5a00]" /></label>
                  </div>}
                  {step === 1 && <fieldset><legend className="sr-only">Когда</legend>
                    <div className="grid gap-2 sm:grid-cols-3">{WHEN.map(q => <button key={q} type="button" aria-pressed={when === q} onClick={() => setWhen(q)} className={`flex h-16 items-center justify-between rounded-[14px] border-2 px-4 text-left text-[16px] font-bold ${when === q ? 'border-[#ff5a00] bg-[#ff5a00]/10' : 'border-[#121212]/12'}`}>{q}{when === q && <Check size={18} className="text-[#ff5a00]" />}</button>)}</div>
                    <p className="mt-4 text-[15px] leading-[1.5] text-[#121212]/60">Точное время мастер предложит по телефону — с учётом загрузки и запчастей.</p>
                  </fieldset>}
                  {step === 2 && <div className="space-y-4">
                    <label className="block"><span className="text-[15px] font-semibold">Имя</span>
                      <input ref={nameRef} value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className="mt-1.5 h-14 w-full rounded-[14px] border-2 border-[#121212]/15 px-4 text-[17px] outline-none focus:border-[#ff5a00]" /></label>
                    <label className="block"><span className="text-[15px] font-semibold">Телефон *</span>
                      <input value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby="fx-perr"
                        className={`mt-1.5 h-14 w-full rounded-[14px] border-2 px-4 text-[17px] outline-none focus:border-[#ff5a00] ${bk.s.err ? 'border-[#c0392b]' : 'border-[#121212]/15'}`} /></label>
                    {bk.s.err && <p id="fx-perr" className="text-[15px] font-semibold text-[#c0392b]">Проверьте номер: нужно 12 цифр с кодом +375.</p>}
                    <p className={`${MONO} text-[13px] text-[#121212]/55`}>{bk.s.svc}{car ? ' · ' + car : ''} · {when}</p>
                  </div>}
                </motion.div>
              </AnimatePresence>
              {err && <p role="alert" className="text-[15px] font-semibold text-[#c0392b]">{err}</p>}
              <div className="mt-6 flex items-center justify-between gap-3">
                {step ? <button type="button" onClick={() => setStep(step - 1)} className="h-12 px-2 text-[15px] font-bold">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-14 items-center gap-2 rounded-[14px] bg-[#ff5a00] px-7 text-[17px] font-bold text-white disabled:opacity-60">{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Отправить'} <ArrowRight size={18} /></button>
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
        <div className="rounded-[28px] border-2 border-[#121212] bg-white p-7 md:p-9">
          <Tag n="08">Как доехать</Tag>
          <h2 className="mt-4 text-[clamp(38px,4vw,56px)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">Контакты</h2>
          <dl className="mt-7 space-y-5 text-[17px]">
            <div><dt className="text-[14px] font-semibold text-[#121212]/55">Адрес</dt><dd className="mt-1 font-bold">{b.city}, {b.addr}</dd><dd className="text-[15px] text-[#121212]/60">{b.near}</dd></div>
            <div><dt className="text-[14px] font-semibold text-[#121212]/55">Телефон</dt><dd className="mt-1"><a href={'tel:' + tel(b.phone)} className="text-[24px] font-extrabold text-[#ff5a00]">{b.phone}</a></dd></div>
            <div><dt className="flex items-center gap-1.5 text-[14px] font-semibold text-[#121212]/55"><Clock size={14} />Часы работы</dt><dd className="mt-1">Уточняйте по телефону</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">{SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-12 w-12 place-items-center rounded-[12px] bg-[#121212] text-white transition-colors hover:bg-[#ff5a00]"><s.Icon width={20} height={20} /></a>)}</div>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href="#book" className="inline-flex h-12 items-center gap-1.5 rounded-[12px] bg-[#ff5a00] px-5 text-[15px] font-bold text-white">Записаться <ArrowRight size={16} /></a>
            <a href={`https://yandex.by/maps/org/sto_fiksator/${b.oid}/`} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-[12px] border-2 border-[#121212]/20 px-5 text-[15px] font-bold">Маршрут <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[28px] border-2 border-[#121212] md:h-auto md:min-h-[480px]"><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

function App() {
  useSmooth()
  const sig = useSignal()
  const active = useSpy(['services', 'symptom', 'how', 'bot', 'reviews', 'faq', 'book', 'contact'])
  return (
    <MotionConfig reducedMotion="user">
      <div className={`relative overflow-x-clip ${SANS}`} style={{ background: PAPER, color: INK }}>
        <Ribbon name={b.name} bg={INK} fg="#fff" />
        <Header active={active} />
        <main>
          <Hero sig={sig} />
          <Services />
          <Symptom />
          <How />
          <Bot />
          <Reviews />
          <Faq />
          <Book />
          <Contact />
        </main>
        <footer className="px-4 pb-10 md:px-8">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 border-t-2 border-[#121212]/15 pt-6 text-[15px] text-[#121212]/65">
            <span>© 2026 {b.name} · Концепт сайта — Артём</span>
            <span>{b.city}, {b.addr} · <a href={'tel:' + tel(b.phone)}>{b.phone}</a></span>
          </div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#e9e8e4]/95 backdrop-blur border-t border-[#121212]/15" callCls="rounded-[12px] border-2 border-[#121212] text-[16px]" bookCls="rounded-[12px] bg-[#ff5a00] text-white text-[16px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
