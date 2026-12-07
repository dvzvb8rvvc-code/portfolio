import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useScroll, useTransform, useMotionTemplate, useInView, AnimatePresence, MotionConfig } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, Check, Plus, Star, MapPin, Clock, Send, Bell, RotateCcw, Share2 } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, IG, TG, PORTFOLIO } from '../lib/kit'

const LampScene = lazy(() => import('./nonstopnails3d'))

const b = {
  slug: 'nonstopnails', name: 'Non. Stop. Nails', addr: 'Комсомольская ул., 29', city: 'Минск', metro: 'м. Купаловская ~440 м · м. Октябрьская', phone: '+375 29 682-22-28',
  rating: '5,0', marks: 91, rev: 55, oid: '197620360701',
  ig: 'https://instagram.com/non.stop.nails_minsk', tg: 'https://t.me/NonStopNail', viber: 'viber://chat?number=%2B375296822228',
}
const PAPER = '#f1f0ec', INK = '#0b0b0b', RED = '#d71921'
const DOT = "font-['Doto',monospace]"
const BODY = "font-['Manrope',sans-serif]"
const SPR = { type: 'spring', stiffness: 380, damping: 30 }
const BOT = PORTFOLIO + 'bot/?b=' + b.slug
const VB = p => (<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...p}><path d="M12 2.2c-5 0-9 3.3-9 8.3 0 2.8 1.3 4.8 3.4 6.1V21l3.4-2.4c.7.1 1.4.2 2.2.2 5 0 9-3.3 9-8.3S17 2.2 12 2.2Zm4.6 11.9-.8.8c-.5.4-1.3.2-2.6-.5a12 12 0 0 1-4.9-5.1c-.3-.8-.3-1.4.1-1.8l.7-.7c.3-.3.8-.2 1 .1l1 1.5c.2.3.1.7-.1.9l-.4.4c.5 1.2 1.5 2.2 2.8 2.8l.4-.4c.3-.2.6-.3.9-.1l1.5 1c.4.3.5.8.4 1.1Z" /></svg>)
const SOC = [{ k: 'Telegram', href: b.tg, Icon: TG }, { k: 'Viber', href: b.viber, Icon: VB }, { k: 'Instagram', href: b.ig, Icon: IG }]
const go = id => { const el = document.querySelector(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { offset: -70 }) : el.scrollIntoView({ behavior: 'smooth' }) }

function useSpy(ids) {
  const [a, setA] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setA(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return a
}

/* ---------------- brand ---------------- */
function Logo({ className = '' }) {
  return <span className={`${DOT} font-black uppercase tracking-[-0.02em] ${className}`}>Non<i className="not-italic text-[#d71921]">.</i>Stop<i className="not-italic text-[#d71921]">.</i>Nails</span>
}
const Eyebrow = ({ children, dark }) => <p className={`flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.2em] ${dark ? 'text-white/60' : 'text-black/55'}`}><span className="h-2 w-2 rounded-full bg-[#d71921]" />{children}</p>

/* ---------------- header ---------------- */
const NAV = [['services', 'Услуги'], ['memo', 'Памятка'], ['how', 'Как записаться'], ['reviews', 'Отзывы'], ['contact', 'Контакты']]
function Header({ active }) {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f1f0ec]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 md:px-8">
        <a href="#top" aria-label="Non. Stop. Nails — наверх"><Logo className="text-[21px] md:text-[24px]" /></a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([id, t]) => <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined} className={`rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors ${active === id ? 'bg-black text-white' : 'hover:bg-black/5'}`}>{t}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={'tel:' + tel(b.phone)} className="hidden items-center gap-2 px-2 text-[15px] font-bold md:flex"><Phone size={16} />{b.phone}</a>
          <a href="#book" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#d71921] px-4 text-[15px] font-bold text-white">Записаться</a>
        </div>
      </div>
    </header>
  )
}

/* ---------------- hero: LED lamp ---------------- */
const LAYERS = ['База', 'Цвет', 'Топ']
const ACC = ['базу', 'цвет', 'топ']
const CURE = 2.4 // seconds in demo for a "60 s" layer
function LampLite({ glow }) {
  return (
    <svg viewBox="0 0 320 220" className="absolute inset-x-0 bottom-6 mx-auto w-[82%]" aria-hidden="true">
      <rect x="20" y="180" width="280" height="16" rx="6" fill="#fff" />
      <path d="M40 182 A120 120 0 0 1 280 182" fill="none" stroke="#fff" strokeWidth="26" />
      {Array.from({ length: 9 }, (_, i) => { const a = Math.PI - 0.3 - i * ((Math.PI - 0.6) / 8); return <circle key={i} cx={160 + Math.cos(a) * 106} cy={182 - Math.sin(a) * 106} r="4" fill={glow ? '#9d8bff' : '#ddd'} /> })}
      <rect x="140" y="120" width="40" height="80" rx="20" fill="#e6b39a" /><ellipse cx="160" cy="138" rx="13" ry="17" fill={RED} />
    </svg>
  )
}
function Hero() {
  const lite = useLite()
  const box = useRef(null)
  const inView = useInView(box, { margin: '100px' })
  const st = useRef({ layer: 0, p: 0, hold: false, done: false })
  const [, force] = useState(0)
  const [ready, setReady] = useState(false)
  useEffect(() => { const t = setTimeout(() => setReady(true), 200); return () => clearTimeout(t) }, [])
  useEffect(() => {
    let id, last = performance.now()
    const loop = now => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      const S = st.current
      if (S.hold && !S.done) {
        S.p = Math.min(1, S.p + dt / CURE)
        if (S.p >= 1) {
          if (S.layer < 2) { S.layer += 1; S.p = 0; S.hold = false } else { S.done = true; S.hold = false }
        }
        force(x => x + 1)
      }
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(id)
  }, [])
  const hold = on => { if (st.current.done) return; st.current.hold = on; force(x => x + 1) }
  const reset = () => { st.current = Object.assign(st.current, { layer: 0, p: 0, hold: false, done: false }); force(x => x + 1) }
  const S = st.current
  const secs = S.done ? 0 : Math.ceil(60 * (1 - S.p))
  return (
    <section id="top" className="relative px-4 pb-14 pt-8 md:px-8 md:pb-20 md:pt-12">
      <div className="mx-auto grid max-w-[1320px] items-center gap-8 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <div className="flex flex-wrap gap-2">
            <a href="#contact" className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3 py-1.5 text-[14px] font-semibold"><MapPin size={15} className="text-[#d71921]" />Центр · {b.addr}</a>
            <a href="#reviews" className="inline-flex items-center gap-1.5 rounded-full bg-black px-3 py-1.5 text-[14px] font-bold text-white"><Star size={14} fill="#fff" strokeWidth={0} />{b.rating} · {b.marks} оценка · {b.rev} отзывов</a>
          </div>
          <p className={`${DOT} mt-7 text-[clamp(44px,7.4vw,112px)] uppercase leading-[0.86] tracking-[-0.03em]`} aria-hidden="true">
            {['Non', 'Stop', 'Nails'].map((w, i) => (
              <motion.span key={w} className="mr-[0.18em] inline-block" initial={{ opacity: 0, fontWeight: 100, y: 18 }} animate={{ opacity: 1, fontWeight: 900, y: 0 }} transition={{ duration: 0.9, delay: 0.1 + i * 0.22, ease: [0.16, 1, 0.3, 1] }}>
                {w}<motion.span className="text-[#d71921]" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 + i * 0.22, ...SPR }} style={{ display: 'inline-block' }}>.</motion.span>
              </motion.span>
            ))}
          </p>
          <h1 className={`${BODY} mt-5 max-w-[620px] text-[clamp(28px,3.2vw,44px)] font-extrabold leading-[1.05] tracking-[-0.02em]`}>Маникюр, педикюр, брови и ресницы в центре Минска</h1>
          <p className="mt-4 max-w-[540px] text-[17px] leading-[1.55] text-black/65">{b.addr} — {b.metro}. Можно в 4 руки: маникюр и педикюр одновременно. Новым клиентам −10%.</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#book" className="inline-flex h-14 items-center gap-2 rounded-full bg-[#d71921] px-7 text-[17px] font-bold text-white transition-transform hover:-translate-y-0.5">Записаться <ArrowRight size={18} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-full border-2 border-black px-6 text-[17px] font-bold transition-colors hover:bg-black hover:text-white"><Phone size={18} />{b.phone}</a>
          </div>
          <p className="mt-3 text-[15px] text-black/55">Telegram, Viber, звонок · работаем до 21:00</p>
        </div>

        <div className="relative overflow-hidden rounded-[32px] bg-[#e4e2dc] md:rounded-[40px]">
          <div className="absolute left-4 right-4 top-4 z-10 flex items-start justify-between gap-3 md:left-6 md:right-6 md:top-6">
            <div className="rounded-[16px] bg-black px-4 py-2.5 text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">LED · {S.done ? 'готово' : LAYERS[S.layer]}</p>
              <p className={`${DOT} text-[44px] font-black leading-none tabular-nums`} aria-live="polite">{String(secs).padStart(2, '0')}<span className="text-[#d71921]">s</span></p>
            </div>
            <ol className="flex gap-1.5" aria-label="Слои покрытия">
              {LAYERS.map((l, i) => {
                const doneL = S.done || i < S.layer
                return <li key={l} className={`rounded-full px-3 py-1.5 text-[13px] font-bold transition-colors ${doneL ? 'bg-black text-white' : i === S.layer ? 'bg-white text-black ring-2 ring-black' : 'bg-white/60 text-black/45'}`}>{doneL && <Check size={12} className="mr-1 inline" />}{l}</li>
              })}
            </ol>
          </div>
          <div ref={box} className="relative h-[380px] sm:h-[440px] lg:h-[540px]">
            {ready && !lite && <Suspense fallback={null}><div className="absolute inset-0"><LampScene st={st} active={inView} /></div></Suspense>}
            {lite && <LampLite glow={S.hold} />}
          </div>
          <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center gap-3 md:bottom-6 md:left-6 md:right-6">
            {S.done ? (
              <>
                <p className="flex-1 text-[15px] font-semibold">Три слоя готовы. В студии мастер сделает это по-настоящему.</p>
                <button type="button" onClick={reset} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white" aria-label="Начать заново"><RotateCcw size={18} /></button>
                <a href="#book" className="inline-flex h-12 shrink-0 items-center rounded-full bg-[#d71921] px-5 text-[15px] font-bold text-white">Записаться</a>
              </>
            ) : (
              <>
                <button type="button" onPointerDown={e => { e.preventDefault(); hold(true) }} onPointerUp={() => hold(false)} onPointerLeave={() => hold(false)} onPointerCancel={() => hold(false)} onContextMenu={e => e.preventDefault()}
                  onKeyDown={e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); hold(true) } }} onKeyUp={() => hold(false)} onBlur={() => hold(false)}
                  className={`relative h-14 flex-1 select-none overflow-hidden rounded-full text-[16px] font-bold text-white transition-transform [touch-action:none] ${S.hold ? 'scale-[0.98] bg-[#5b46d6]' : 'bg-black'}`}>
                  <span className="absolute inset-y-0 left-0 bg-[#9d8bff]/50" style={{ width: S.p * 100 + '%' }} />
                  <span className="relative">{S.hold ? `Сушим: ${LAYERS[S.layer].toLowerCase()}…` : `Удерживайте — высушить ${ACC[S.layer]}`}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
const CATS = ['Все', 'Ногти', 'Брови', 'Ресницы']
const SV = [
  { c: 'Ногти', t: 'Классический маникюр с покрытием', d: 'Обработка, форма, однотонное покрытие.', p: 'от 25 BYN' },
  { c: 'Ногти', t: 'Маникюр + педикюр в 4 руки', d: 'Два мастера работают одновременно — экономит время.', p: '' },
  { c: 'Ногти', t: 'Педикюр', d: 'С покрытием или без — обсудите при записи.', p: '' },
  { c: 'Брови', t: 'Брови: ботокс + окрашивание + коррекция', d: 'Уход, цвет и форма за один визит.', p: '65 BYN' },
  { c: 'Брови', t: 'Коррекция и окрашивание бровей', d: 'Форма под черты лица.', p: '' },
  { c: 'Ресницы', t: 'Ламинирование ресниц + кератин + окрашивание', d: 'Изгиб и цвет своих ресниц.', p: '65 BYN' },
  { c: 'Ресницы', t: 'Ламинирование ресниц + окрашивание + коррекция бровей', d: 'Комплекс для взгляда за один визит.', p: '90 BYN' },
]
function Services() {
  const [cat, setCat] = useState('Все')
  const list = SV.filter(s => cat === 'Все' || s.c === cat)
  return (
    <section id="services" className="scroll-mt-20 bg-black px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <Eyebrow dark>Услуги</Eyebrow>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <h2 className={`${DOT} text-[clamp(48px,7vw,104px)] font-black uppercase leading-[0.85]`}>Прайс<span className="text-[#d71921]">.</span></h2>
          <div className="flex flex-wrap gap-1.5 rounded-full bg-white/10 p-1.5" role="group" aria-label="Категория">
            {CATS.map(c => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`h-10 rounded-full px-4 text-[15px] font-bold transition-colors ${cat === c ? 'bg-white text-black' : 'text-white/70 hover:text-white'}`}>{c}</button>)}
          </div>
        </div>
        <ul className="mt-10 border-t border-white/15">
          <AnimatePresence initial={false}>
            {list.map((s, i) => (
              <motion.li key={s.t} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
                className="group grid items-center gap-3 border-b border-white/15 py-5 md:grid-cols-[70px_1fr_160px_170px] md:gap-6">
                <span className={`${DOT} hidden text-[28px] font-black text-white/30 md:block`}>{String(SV.indexOf(s) + 1).padStart(2, '0')}</span>
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#ff4b52]">{s.c}</p>
                  <h3 className="mt-1 text-[20px] font-bold leading-snug md:text-[23px]">{s.t}</h3>
                  <p className="mt-1 text-[15px] text-white/55">{s.d}</p>
                </div>
                <p className={s.p ? `${DOT} text-[28px] font-black md:text-right` : 'text-[15px] text-white/45 md:text-right'}>{s.p || 'цена — уточняйте'}</p>
                <a href="#book" data-svc={s.t} className="inline-flex h-12 w-fit items-center gap-1.5 justify-self-start rounded-full border-2 border-white/25 px-5 text-[15px] font-bold transition-colors group-hover:border-[#d71921] group-hover:bg-[#d71921] md:justify-self-end">Записаться <ArrowRight size={16} /></a>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <p className="mt-5 text-[14px] text-white/45">Цены — с карточки студии на Яндекс Картах. Новым клиентам −10%. Точную стоимость подтвердит администратор.</p>
      </div>
    </section>
  )
}

/* ---------------- memo: before / after (useful feature) ---------------- */
const MEMO = {
  'Маникюр': {
    before: ['Если на ногтях покрытие из другого салона — скажите при записи: на снятие нужно время.', 'Не срезайте кутикулу сами накануне — мастеру проще работать с «нетронутой».', 'Принесите фото дизайна, если есть идея — обсудить проще по картинке.'],
    after: ['Для уборки и бытовой химии — перчатки: покрытие дольше выглядит как новое.', 'Масло для кутикулы каждый вечер — кожа вокруг ногтей остаётся аккуратной.', 'Скол или трещина — напишите в студию, не отрывайте покрытие сами.'],
  },
  'Брови': {
    before: ['Не выщипывайте брови 2–3 недели — мастеру нужно из чего строить форму.', 'Придите без макияжа бровей или будьте готовы его снять.', 'Если были аллергические реакции на краску — скажите мастеру заранее.'],
    after: ['Первые сутки обычно советуют не мочить брови и не наносить косметику.', 'Не трите брови полотенцем — промокайте.', 'Коррекцию формы удобно планировать заранее — напишите, когда отрастут.'],
  },
  'Ресницы': {
    before: ['Приходите без туши — снимать её перед процедурой дольше.', 'Носите линзы — возьмите контейнер, на время процедуры их лучше снять.', 'Если глаза чувствительные или есть аллергия — предупредите мастера.'],
    after: ['Первые сутки обычно советуют не мочить ресницы и не тереть глаза.', 'Не спите лицом в подушку в первую ночь.', 'Без туши результат виден лучше — уход мастер подскажет.'],
  },
}
function Memo() {
  const keys = Object.keys(MEMO)
  const [k, setK] = useState(keys[0])
  const [side, setSide] = useState('before')
  const [copied, setCopied] = useState(false)
  const share = async () => {
    const txt = `${b.name} · ${k}\n\nДо визита:\n- ${MEMO[k].before.join('\n- ')}\n\nПосле:\n- ${MEMO[k].after.join('\n- ')}\n\n${b.addr} · ${b.phone}`
    try { if (navigator.share) await navigator.share({ title: 'Памятка — ' + k, text: txt }); else { await navigator.clipboard.writeText(txt); setCopied(true); setTimeout(() => setCopied(false), 2000) } } catch (e) {}
  }
  return (
    <section id="memo" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <Eyebrow>Полезное</Eyebrow>
        <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
          <div>
            <h2 className={`${BODY} text-[clamp(40px,5.4vw,80px)] font-extrabold leading-[0.95] tracking-[-0.03em]`}>Памятка <span className={`${DOT} font-black text-[#d71921]`}>до</span> и <span className={`${DOT} font-black`}>после</span></h2>
            <p className="mt-5 max-w-[460px] text-[17px] leading-[1.55] text-black/65">Что сделать перед визитом, чтобы всё прошло быстро, и как продлить результат. Общие рекомендации — мастер подскажет точнее под вашу процедуру.</p>
            <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Процедура">
              {keys.map(x => <button key={x} type="button" aria-pressed={k === x} onClick={() => setK(x)} className={`h-12 rounded-full border-2 px-5 text-[16px] font-bold transition-colors ${k === x ? 'border-black bg-black text-white' : 'border-black/15 bg-white hover:border-black/40'}`}>{x}</button>)}
            </div>
          </div>
          <div className="rounded-[32px] bg-white p-5 md:p-8">
            <div className="grid grid-cols-2 gap-1 rounded-full bg-black/5 p-1" role="tablist" aria-label="Когда">
              {[['before', 'До визита'], ['after', 'После']].map(([id, t]) => <button key={id} role="tab" aria-selected={side === id} type="button" onClick={() => setSide(id)} className={`relative h-12 rounded-full text-[16px] font-bold ${side === id ? 'text-white' : 'text-black/60'}`}>{side === id && <motion.span layoutId="memo-pill" className="absolute inset-0 rounded-full bg-[#d71921]" transition={SPR} />}<span className="relative">{t}</span></button>)}
            </div>
            <AnimatePresence mode="wait">
              <motion.ol key={k + side} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.22 }} className="mt-6 space-y-4" role="tabpanel">
                {MEMO[k][side].map((t, i) => (
                  <li key={t} className="flex gap-4">
                    <span className={`${DOT} w-10 shrink-0 text-[30px] font-black leading-none text-[#d71921]`}>{i + 1}</span>
                    <p className="pt-1 text-[17px] leading-[1.5]">{t}</p>
                  </li>
                ))}
              </motion.ol>
            </AnimatePresence>
            <div className="mt-7 flex flex-wrap gap-2 border-t border-black/10 pt-5">
              <button type="button" onClick={share} className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-black/15 px-5 text-[15px] font-bold hover:border-black/40"><Share2 size={16} />{copied ? 'Скопировано' : 'Отправить себе'}</button>
              <a href="#book" data-svc={k === 'Маникюр' ? 'Классический маникюр с покрытием' : k === 'Брови' ? 'Брови: ботокс + окрашивание + коррекция' : 'Ламинирование ресниц + кератин + окрашивание'} className="inline-flex h-12 items-center gap-2 rounded-full bg-black px-5 text-[15px] font-bold text-white">Записаться: {k.toLowerCase()} <ArrowRight size={16} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- telegram bot ---------------- */
const MSGS = [
  { me: false, t: 'Привет! Это Non. Stop. Nails. Что записываем?', btn: ['Маникюр', 'Брови', 'Ресницы', '4 руки'] },
  { me: true, t: '4 руки' },
  { me: false, t: 'Маникюр + педикюр одновременно. Свободно:', btn: ['Чт 18:00', 'Сб 11:00'] },
  { me: true, t: 'Сб 11:00' },
  { me: false, t: 'Готово! Напомню за 2 часа.' },
]
function Bot() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  return (
    <section ref={ref} id="bot" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 rounded-[40px] bg-[#d71921] p-6 text-white md:grid-cols-[1.1fr_1fr] md:p-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-black px-3 py-1.5 text-[14px] font-bold"><TG width={16} height={16} />Telegram</span>
          <h2 className={`${BODY} mt-5 text-[clamp(36px,4.6vw,68px)] font-extrabold leading-[0.98] tracking-[-0.03em]`}>Запись через Telegram-бот</h2>
          <p className="mt-4 max-w-[520px] text-[18px] leading-[1.5] text-white/90">Запись в 3 касания: услуга, мастер, время. Бот напомнит за 2 часа до визита, а студия сразу получит запись в Telegram.</p>
          <ul className="mt-6 grid gap-2 text-[16px] font-semibold">
            {[[Check, 'Без звонков — когда удобно'], [Bell, 'Напоминание за 2 часа'], [Send, 'Запись сразу у мастера в Telegram']].map(([I, t]) => <li key={t} className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-black"><I size={16} /></span>{t}</li>)}
          </ul>
          <a href={BOT} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-white px-7 text-[17px] font-bold text-black transition-colors hover:bg-black hover:text-white">Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="mx-auto w-full max-w-[360px] rounded-[36px] bg-black p-3">
          <div className="rounded-[28px] bg-[#f1f0ec] p-4 text-black">
            <div className="flex items-center gap-3 border-b border-black/10 pb-3">
              <span className={`${DOT} grid h-10 w-10 place-items-center rounded-full bg-black text-[15px] font-black text-white`}>N<span className="text-[#d71921]">.</span></span>
              <span><span className="block text-[15px] font-bold">Non. Stop. Nails · запись</span><span className="block text-[13px] text-black/50">бот</span></span>
            </div>
            <div className="mt-4 min-h-[300px] space-y-2.5">
              {MSGS.map((m, k) => (
                <motion.div key={k} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + k * 0.55, ...SPR }} className={m.me ? 'flex justify-end' : ''}>
                  <div className={`max-w-[85%] rounded-[18px] px-3.5 py-2 text-[15px] ${m.me ? 'rounded-br-[6px] bg-black text-white' : 'rounded-bl-[6px] bg-white shadow-sm'}`}>{m.t}</div>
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

/* ---------------- how: dot-matrix weight scrub ---------------- */
const STEPS = [
  ['Выберите', 'Услугу и мастера — на сайте, в Telegram, Viber или по телефону.'],
  ['Подтвердим', 'Администратор согласует время. Новым клиентам −10%.'],
  ['Приходите', `${b.addr} — ${b.metro}.`],
  ['Готово', 'Мастер подскажет уход, а следующую запись можно сделать сразу.'],
]
function StepRow({ i, t, d, prog }) {
  const s = i / STEPS.length, e = (i + 1) / STEPS.length
  const w = useTransform(prog, [s - 0.12, s + 0.06, e + 0.05, e + 0.2], [100, 900, 900, 300])
  const fv = useMotionTemplate`'wght' ${w}`
  const op = useTransform(prog, [s - 0.12, s + 0.06], [0.3, 1])
  const dotS = useTransform(prog, [s - 0.05, s + 0.06], [0, 1])
  return (
    <motion.li style={{ opacity: op }} className="grid items-end gap-2 border-b border-black/15 py-5 md:grid-cols-[110px_1fr_380px] md:gap-6">
      <span className={`${DOT} text-[30px] font-black text-[#d71921]`}>0{i + 1}</span>
      <motion.h3 style={{ fontVariationSettings: fv }} className={`${DOT} whitespace-nowrap text-[clamp(40px,7.4vw,112px)] uppercase leading-[0.85]`}>{t}<motion.span style={{ scale: dotS, display: 'inline-block' }} className="text-[#d71921]">.</motion.span></motion.h3>
      <p className="pb-2 text-[17px] leading-[1.5] text-black/65">{d}</p>
    </motion.li>
  )
}
function How() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 45%'] })
  return (
    <section id="how" ref={ref} className="scroll-mt-20 overflow-hidden px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto max-w-[1320px]">
        <Eyebrow>Как записаться</Eyebrow>
        <ol className="mt-4 border-t border-black/15">{STEPS.map(([t, d], i) => <StepRow key={t} i={i} t={t} d={d} prog={scrollYProgress} />)}</ol>
      </div>
    </section>
  )
}

/* ---------------- reviews ---------------- */
const FACTS = [
  ['Маникюр + педикюр в 4 руки', 'Мастера Анастасия и Мария — «на все 100%».'],
  ['Точно по запросу', 'Мария сделала, как просили, примерно за час — клиентка сразу записалась снова.'],
  ['Чисто и внимательно', 'В отзывах хвалят вежливость, внимательность и чистоту.'],
]
function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-black px-4 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-4 md:grid-cols-[1.1fr_1fr]">
        <Reveal className="rounded-[32px] bg-[#d71921] p-7 md:p-10">
          <p className="text-[15px] font-bold text-white/80">Яндекс Карты</p>
          <p className={`${DOT} mt-2 text-[clamp(110px,15vw,200px)] font-black leading-[0.85]`}>{b.rating}</p>
          <div className="mt-3 flex gap-1">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={26} fill="#fff" strokeWidth={0} />)}</div>
          <p className="mt-5 text-[20px] font-bold">{b.marks} оценка · {b.rev} отзывов</p>
          <a href={`https://yandex.by/maps/org/non_stop_nails/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-bold text-[#d71921]">Читать отзывы <ArrowUpRight size={16} /></a>
        </Reveal>
        <div className="grid gap-4">
          {FACTS.map(([h, t], k) => (
            <Reveal key={h} delay={k * 0.06} className="rounded-[28px] border border-white/15 p-6 md:p-7">
              <p className="text-[22px] font-extrabold">{h}</p>
              <p className="mt-2 text-[16px] leading-[1.5] text-white/65">{t}</p>
            </Reveal>
          ))}
          <p className="text-[14px] text-white/45">Пересказ отзывов с Яндекс Карт.</p>
        </div>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
const FAQ = [
  ['Что значит «в 4 руки»?', 'Маникюр и педикюр делают два мастера одновременно — визит занимает меньше времени. Запишитесь заранее, чтобы оба мастера были свободны.'],
  ['Можно снять покрытие из другого салона?', 'Да, скажите об этом при записи — время на снятие учтут.'],
  ['Сколько длится маникюр с покрытием?', 'Зависит от длины, формы и дизайна. Ориентир по времени администратор назовёт при записи.'],
  ['Можно совместить ногти, брови и ресницы?', 'Да, в студии делают все три направления. Скажите при записи — подберут удобный порядок.'],
  ['Есть скидка на первый визит?', 'Новым клиентам −10%. Условия уточните при записи.'],
  ['Как оплатить?', 'Способы оплаты лучше уточнить у администратора.'],
]
function FaqItem({ q, a, open, onClick, id }) {
  return (
    <div className={`rounded-[22px] transition-colors ${open ? 'bg-white' : 'bg-white/55'}`}>
      <h3>
        <button type="button" onClick={onClick} aria-expanded={open} aria-controls={id} className="flex w-full items-center justify-between gap-4 p-5 text-left text-[18px] font-bold md:px-6">
          {q}<motion.span animate={{ rotate: open ? 45 : 0 }} transition={SPR} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${open ? 'bg-[#d71921] text-white' : 'bg-black/5'}`}><Plus size={18} /></motion.span>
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
          <h2 className={`${DOT} text-[clamp(52px,6vw,88px)] font-black uppercase leading-[0.85]`}>FAQ<span className="text-[#d71921]">.</span></h2>
          <p className="mt-4 text-[17px] text-black/65">Не нашли ответ? <a className="font-bold text-[#d71921]" href={'tel:' + tel(b.phone)}>{b.phone}</a></p>
        </div>
        <div className="space-y-2">{FAQ.map(([q, a], k) => <FaqItem key={q} id={'nfaq' + k} q={q} a={a} open={o === k} onClick={() => setO(o === k ? -1 : k)} />)}</div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const QUICK = SV.map(s => s.t)
const WHO = ['Любой мастер', 'Анастасия', 'Мария']
const DAYN = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
const PARTS = ['Утро', 'День', 'Вечер']
function days() { const out = [], d = new Date(); for (let i = 0; i < 7; i++) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i); out.push({ k: x.toDateString(), top: i === 0 ? 'Сегодня' : i === 1 ? 'Завтра' : DAYN[x.getDay()], num: x.getDate() + '.' + String(x.getMonth() + 1).padStart(2, '0') }) } return out }
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0)
  const [who, setWho] = useState(WHO[0])
  const [day, setDay] = useState('')
  const [part, setPart] = useState('')
  const [err, setErr] = useState('')
  const nameRef = useRef(null)
  const D = useRef(days()).current
  useEffect(() => { if (step === 2) nameRef.current?.focus() }, [step])
  useEffect(() => { if (bk.s.svc && step > 0 && !bk.s.sent) setStep(0) }, [bk.s.svc])
  const next = e => {
    e.preventDefault()
    if (step === 0) { if (!bk.s.svc) return setErr('Выберите услугу'); setErr(''); return setStep(1) }
    if (step === 1) { if (!day) return setErr('Выберите день'); setErr(''); return setStep(2) }
    bk.submit()
  }
  const chip = on => `min-h-12 rounded-full border-2 px-4 py-2 text-left text-[15px] font-bold transition-colors ${on ? 'border-black bg-black text-white' : 'border-black/15 bg-white hover:border-black/40'}`
  const dd = D.find(x => x.k === day)
  return (
    <section id="book" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-[1fr_1.25fr]">
        <div className="flex flex-col rounded-[36px] bg-black p-7 text-white md:p-10">
          <h2 className={`${DOT} text-[clamp(52px,7vw,104px)] font-black uppercase leading-[0.85]`}>Запись<span className="text-[#d71921]">.</span></h2>
          <p className="mt-4 max-w-[420px] text-[17px] leading-[1.5] text-white/80">Три шага — и администратор перезвонит, чтобы подтвердить время. Удобнее в мессенджере — пишите.</p>
          <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto">
            <a href={'tel:' + tel(b.phone)} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-5 text-[16px] font-bold text-black"><Phone size={17} />{b.phone}</a>
            {SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-[52px] w-[52px] place-items-center rounded-full border-2 border-white/30 hover:bg-white/10"><s.Icon width={20} height={20} /></a>)}
          </div>
        </div>
        <div className="rounded-[36px] bg-white p-6 md:p-9">
          {bk.s.sent ? (
            <div role="status" className="flex min-h-[360px] flex-col items-start justify-center">
              <CheckDraw className="text-[#d71921]" />
              <h3 className={`${BODY} mt-5 text-[34px] font-extrabold`}>Заявка принята</h3>
              <p className="mt-3 max-w-[440px] text-[17px] text-black/65">Администратор перезвонит и подтвердит время. В готовом сайте заявка сразу придёт в Telegram студии.</p>
              <button type="button" onClick={() => { bk.reset(); setWho(WHO[0]); setDay(''); setPart(''); setStep(0) }} className="mt-6 text-[15px] font-bold text-[#d71921] underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex items-center justify-between"><h3 className="text-[22px] font-bold">{['Что делаем?', 'Когда и к кому?', 'Куда перезвонить?'][step]}</h3><span className="text-[15px] text-black/50">Шаг {step + 1} из 3</span></div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">{[0, 1, 2].map(k => <span key={k} className="h-1.5 overflow-hidden rounded-full bg-black/10"><motion.span className="block h-full bg-[#d71921]" animate={{ width: step >= k ? '100%' : '0%' }} /></span>)}</div>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }} className="mt-6 min-h-[230px]">
                  {step === 0 && <fieldset><legend className="sr-only">Услуга</legend>
                    <div className="flex flex-wrap gap-2">{QUICK.map(q => <button key={q} type="button" aria-pressed={bk.s.svc === q} onClick={() => { bk.upd('svc', q); setErr('') }} className={chip(bk.s.svc === q)}>{q}</button>)}</div>
                  </fieldset>}
                  {step === 1 && <div className="space-y-5">
                    <fieldset><legend className="text-[15px] font-semibold text-black/60">День</legend>
                      <div className="mt-2 grid grid-cols-4 gap-1.5 sm:grid-cols-7">{D.map(x => <button key={x.k} type="button" aria-pressed={day === x.k} onClick={() => { setDay(x.k); setErr('') }} className={`flex h-16 flex-col items-center justify-center rounded-[14px] border-2 text-[14px] font-bold ${day === x.k ? 'border-black bg-black text-white' : 'border-black/12'}`}><span className="text-[12px] opacity-70">{x.top}</span>{x.num}</button>)}</div>
                    </fieldset>
                    <fieldset><legend className="text-[15px] font-semibold text-black/60">Время и мастер</legend>
                      <div className="mt-2 flex flex-wrap gap-1.5">{PARTS.map(p => <button key={p} type="button" aria-pressed={part === p} onClick={() => setPart(part === p ? '' : p)} className={chip(part === p)}>{p}</button>)}<span className="w-2" />{WHO.map(p => <button key={p} type="button" aria-pressed={who === p} onClick={() => setWho(p)} className={chip(who === p)}>{p}</button>)}</div>
                    </fieldset>
                  </div>}
                  {step === 2 && <div className="space-y-4">
                    <label className="block"><span className="text-[15px] font-semibold">Имя</span>
                      <input ref={nameRef} value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className="mt-1.5 h-14 w-full rounded-[16px] border-2 border-black/15 px-4 text-[17px] outline-none focus:border-[#d71921]" /></label>
                    <label className="block"><span className="text-[15px] font-semibold">Телефон *</span>
                      <input value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby="n-perr"
                        className={`mt-1.5 h-14 w-full rounded-[16px] border-2 px-4 text-[17px] outline-none focus:border-[#d71921] ${bk.s.err ? 'border-[#c0392b]' : 'border-black/15'}`} /></label>
                    {bk.s.err && <p id="n-perr" className="text-[15px] font-semibold text-[#c0392b]">Проверьте номер: нужно 12 цифр с кодом +375.</p>}
                    <p className="text-[14px] text-black/55">{bk.s.svc} · {dd ? dd.top + ' ' + dd.num : ''}{part ? ', ' + part.toLowerCase() : ''} · {who}</p>
                  </div>}
                </motion.div>
              </AnimatePresence>
              {err && <p role="alert" className="text-[15px] font-semibold text-[#c0392b]">{err}</p>}
              <div className="mt-6 flex items-center justify-between gap-3">
                {step ? <button type="button" onClick={() => setStep(step - 1)} className="h-12 px-2 text-[15px] font-bold">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-14 items-center gap-2 rounded-full bg-[#d71921] px-6 text-[17px] font-bold text-white disabled:opacity-60">{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Отправить'} <ArrowRight size={18} /></button>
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
          <h2 className={`${DOT} text-[clamp(40px,4.4vw,64px)] font-black uppercase leading-[0.9]`}>Контакты<span className="text-[#d71921]">.</span></h2>
          <dl className="mt-7 space-y-5 text-[17px]">
            <div><dt className="text-[14px] font-semibold text-black/55">Адрес</dt><dd className="mt-1 font-bold">{b.city}, {b.addr}</dd><dd className="text-[15px] text-black/60">{b.metro}</dd></div>
            <div><dt className="text-[14px] font-semibold text-black/55">Телефон</dt><dd className="mt-1"><a href={'tel:' + tel(b.phone)} className="text-[24px] font-extrabold text-[#d71921]">{b.phone}</a></dd></div>
            <div><dt className="flex items-center gap-1.5 text-[14px] font-semibold text-black/55"><Clock size={14} />Часы работы</dt><dd className="mt-1">До 21:00 — точный график уточняйте</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">{SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-12 w-12 place-items-center rounded-full bg-black text-white transition-colors hover:bg-[#d71921]"><s.Icon width={20} height={20} /></a>)}</div>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href="#book" className="inline-flex h-12 items-center gap-1.5 rounded-full bg-[#d71921] px-5 text-[15px] font-bold text-white">Записаться <ArrowRight size={16} /></a>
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
  const active = useSpy(['services', 'memo', 'bot', 'how', 'reviews', 'faq', 'book', 'contact'])
  return (
    <MotionConfig reducedMotion="user">
      <div className={`relative overflow-x-clip ${BODY}`} style={{ background: PAPER, color: INK }}>
        <Ribbon name={b.name} bg={INK} fg={PAPER} />
        <Header active={active} />
        <main>
          <Hero />
          <Services />
          <Memo />
          <Bot />
          <How />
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
        <CallBar phone={b.phone} barCls="bg-[#f1f0ec]/95 backdrop-blur border-t border-black/10" callCls="rounded-full border-2 border-black text-[16px]" bookCls="rounded-full bg-[#d71921] text-white text-[16px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
