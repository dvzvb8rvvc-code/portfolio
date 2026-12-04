import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useScroll, useMotionValueEvent, useInView, AnimatePresence, MotionConfig, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, Check, Plus, Star, MapPin, Clock, Send, Bell, Copy } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, LineReveal, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, IG, TG, PORTFOLIO } from '../lib/kit'

const Compact = lazy(() => import('./heybeauty3d'))

const b = {
  slug: 'heybeauty', name: 'Hey beauty', addr: 'ул. Козлова, 8', city: 'Минск', metro: 'м. Площадь Победы, ~580 м', phone: '+375 29 359-75-55',
  rating: '5,0', marks: 313, rev: 129, oid: '210393237582',
  dikidi: 'https://dikidi.net/522355', ig: 'https://instagram.com/hey_beauty_minsk', tg: 'https://t.me/Hey_Beauty_minsk', viber: 'viber://chat?number=%2B375293597555',
}
const CREAM = '#fbf3ee', INK = '#2b1d24', PINK = '#ff4f86', BLUSH = '#f6d3da'
const F = "font-['Onest',sans-serif]"
const SERIF = "font-['Cormorant_Garamond',serif] italic font-medium"
const SPR = { type: 'spring', stiffness: 360, damping: 26 }
const BOT = PORTFOLIO + 'bot/?b=' + b.slug

function useSpy(ids) {
  const [a, setA] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setA(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return a
}
function Stars({ size = 16, cls = 'text-[#ff4f86]' }) {
  return <span className={'inline-flex gap-0.5 ' + cls} aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={size} fill="currentColor" strokeWidth={0} />)}</span>
}
const VB = p => (<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...p}><path d="M12 2.2c-5 0-9 3.3-9 8.3 0 2.8 1.3 4.8 3.4 6.1V21l3.4-2.4c.7.1 1.4.2 2.2.2 5 0 9-3.3 9-8.3S17 2.2 12 2.2Zm4.6 11.9-.8.8c-.5.4-1.3.2-2.6-.5a12 12 0 0 1-4.9-5.1c-.3-.8-.3-1.4.1-1.8l.7-.7c.3-.3.8-.2 1 .1l1 1.5c.2.3.1.7-.1.9l-.4.4c.5 1.2 1.5 2.2 2.8 2.8l.4-.4c.3-.2.6-.3.9-.1l1.5 1c.4.3.5.8.4 1.1Z" /></svg>)
const SOC = [
  { k: 'Telegram', href: b.tg, Icon: TG, h: '@Hey_Beauty_minsk' },
  { k: 'Instagram', href: b.ig, Icon: IG, h: '@hey_beauty_minsk' },
  { k: 'Viber', href: b.viber, Icon: VB, h: b.phone },
]

/* ---------------- header ---------------- */
const NAV = [['services', 'Услуги'], ['plan', 'Собрать визит'], ['how', 'Как записаться'], ['reviews', 'Отзывы'], ['contact', 'Контакты']]
function Header({ active }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#2b1d24]/10 bg-[#fbf3ee]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 md:px-8">
        <a href="#top" className="flex items-baseline gap-1" aria-label="Hey beauty — наверх">
          <span className={`${SERIF} text-[32px] leading-none text-[#ff4f86]`}>hey</span>
          <span className="text-[17px] font-bold tracking-[-0.02em]">beauty</span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([id, t]) => (
            <a key={id} href={'#' + id} className="relative px-3 py-2 text-[15px] font-medium" aria-current={active === id ? 'true' : undefined}>
              {t}
              {active === id && <motion.span layoutId="hbnav" transition={SPR} className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[#ff4f86]" />}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={'tel:' + tel(b.phone)} className="hidden items-center gap-2 px-2 text-[15px] font-semibold md:flex"><Phone size={16} />{b.phone}</a>
          <a href={b.dikidi} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#2b1d24] px-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#ff4f86]">Записаться<ArrowUpRight size={16} /></a>
        </div>
      </div>
    </header>
  )
}

/* ---------------- hero ---------------- */
const WORDS = ['маникюр', 'брови', 'ресницы', 'стрижка', 'окрашивание', 'педикюр']
function Rotator() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(v => (v + 1) % WORDS.length), 1900); return () => clearInterval(t) }, [])
  return (
    <span className="relative inline-flex h-[1.08em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={WORDS[i]} initial={{ y: '100%', opacity: 0, filter: 'blur(6px)' }} animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }} exit={{ y: '-100%', opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }} className="inline-block whitespace-nowrap text-[#ff4f86]">{WORDS[i]}.</motion.span>
      </AnimatePresence>
    </span>
  )
}
function Hero() {
  const lite = useLite()
  const box = useRef(null)
  const inView = useInView(box, { margin: '100px' })
  const [ready, setReady] = useState(false)
  useEffect(() => { const t = setTimeout(() => setReady(true), 200); return () => clearTimeout(t) }, [])
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-14 pt-8 md:px-8 md:pb-20 md:pt-12">
      <div className="mx-auto grid max-w-[1320px] items-center gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative z-10">
          <div className="flex flex-wrap gap-2">
            <a href="#contact" className="inline-flex items-center gap-1.5 rounded-full border border-[#2b1d24]/15 bg-white/70 px-3 py-1.5 text-[14px] font-medium"><MapPin size={15} className="text-[#ff4f86]" />{b.addr} · {b.metro}</a>
            <a href="#reviews" className="inline-flex items-center gap-1.5 rounded-full bg-[#2b1d24] px-3 py-1.5 text-[14px] font-semibold text-white"><Star size={14} fill="#ff4f86" strokeWidth={0} />{b.rating} · {b.marks} оценок</a>
          </div>
          <h1 className="mt-6 text-[clamp(44px,7vw,104px)] font-semibold leading-[0.95] tracking-[-0.045em]">
            <LineReveal><span className={`${SERIF} pr-2 text-[1.12em] tracking-[-0.02em]`}>Hey,</span></LineReveal>
            <LineReveal delay={0.1}><Rotator /></LineReveal>
          </h1>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-5 max-w-[520px] text-[18px] leading-[1.5] text-[#2b1d24]/75">
            Салон красоты у площади Победы: ногти, брови и ресницы, стрижки и окрашивание. Записывайтесь к своему мастеру или «к кому свободно».
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...SPR }} className="mt-7 flex flex-wrap items-center gap-3">
            <a href={b.dikidi} target="_blank" rel="noopener" className="group inline-flex h-14 items-center gap-2 rounded-full bg-[#ff4f86] px-7 text-[17px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(255,79,134,.8)] transition-transform hover:-translate-y-0.5">
              Записаться онлайн <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-full border-2 border-[#2b1d24] px-6 text-[17px] font-semibold transition-colors hover:bg-[#2b1d24] hover:text-white"><Phone size={18} />{b.phone}</a>
          </motion.div>
          <p className="mt-3 text-[15px] text-[#2b1d24]/60">Онлайн-запись через DIKIDI · ежедневно, до 21:00</p>
        </div>
        <div ref={box} className="relative -mx-4 h-[360px] sm:h-[440px] md:mx-0 lg:h-[600px]">
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(circle at 40% 35%, #ffe3ea 0%, #f6c4d1 45%, rgba(251,243,238,0) 72%)' }} />
          {ready && !lite && <Suspense fallback={null}><div className="absolute inset-0"><Compact mode="hero" active={inView} /></div></Suspense>}
          {lite && <div className="absolute inset-0 grid place-items-center"><span className={`${SERIF} grid h-56 w-56 place-items-center rounded-full bg-gradient-to-br from-[#fff1f4] to-[#efb3c3] text-[96px] text-[#ff4f86] shadow-[0_30px_60px_-20px_rgba(122,53,80,.5)]`}>hey</span></div>}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, ...SPR }}
            className="absolute bottom-6 right-4 rounded-[22px] bg-white/90 px-4 py-3 shadow-[0_18px_40px_-20px_rgba(43,29,36,.5)] backdrop-blur md:bottom-10 md:right-0">
            <div className="flex items-center gap-3">
              <span className="text-[40px] font-semibold leading-none tracking-[-0.05em]">{b.rating}</span>
              <span><Stars /><span className="block text-[14px] font-medium text-[#2b1d24]/70">{b.marks} оценок · {b.rev} отзывов</span><span className="block text-[13px] text-[#2b1d24]/50">Яндекс Карты</span></span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
const CATS = [
  { k: 'nails', t: 'Ногти', c: '#e7a0a8', list: [
    ['Маникюр', 'Классический, аппаратный или комбинированный — с покрытием или без.', ''],
    ['Наращивание ногтей', 'Форма и длина, которые хочется. Обсудите с мастером дизайн.', ''],
    ['Smart-педикюр', 'Аккуратная обработка стоп и ногтей, по желанию — покрытие.', ''],
  ] },
  { k: 'brows', t: 'Брови и ресницы', c: '#6d4a3c', list: [
    ['Ламинирование ресниц + бровей', 'Комплекс за один визит: форма, изгиб и ухоженный вид.', '145 BYN'],
    ['Брови: коррекция, окрашивание, долговременная укладка + окрашивание ресниц', 'Полный уход за бровями и ресницами одним сеансом.', '95 BYN'],
    ['Коррекция и окрашивание бровей', 'Подбор формы и оттенка под ваше лицо.', ''],
  ] },
  { k: 'hair', t: 'Волосы', c: '#c98a5b', list: [
    ['Стрижка', 'Женская и мужская, с подбором формы.', ''],
    ['Окрашивание', 'От обновления цвета до смены образа — с подбором оттенка.', ''],
    ['Уход и укладка', 'Бережный уход, укладка к событию или на каждый день.', ''],
  ] },
]
function SvcRow({ s, c, i }) {
  return (
    <motion.li layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ ...SPR, delay: i * 0.05 }}
      className="group grid gap-3 border-b border-[#2b1d24]/10 py-6 md:grid-cols-[1fr_auto] md:items-center md:gap-8">
      <div className="flex gap-4">
        <span className="mt-2 h-3 w-3 shrink-0 rounded-full" style={{ background: c }} />
        <div>
          <h3 className="text-[22px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[26px]">{s[0]}</h3>
          <p className="mt-1.5 max-w-[620px] text-[16px] leading-[1.5] text-[#2b1d24]/65">{s[1]}</p>
        </div>
      </div>
      <div className="flex items-center gap-4 pl-7 md:pl-0">
        <span className="text-[15px] text-[#2b1d24]/60">{s[2] ? <><b className="text-[18px] font-semibold text-[#2b1d24]">{s[2]}</b> · по карточке салона</> : 'цену назовёт мастер'}</span>
        <a href="#book" data-svc={s[0]} className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full border-2 border-[#2b1d24] px-4 text-[15px] font-semibold transition-colors group-hover:bg-[#2b1d24] group-hover:text-white">Записаться <ArrowRight size={16} /></a>
      </div>
    </motion.li>
  )
}
function Services() {
  const [cat, setCat] = useState('nails')
  const C = CATS.find(x => x.k === cat)
  return (
    <section id="services" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[clamp(40px,6vw,84px)] font-semibold leading-[0.95] tracking-[-0.045em]">Услуги <span className={`${SERIF} text-[#ff4f86]`}>салона</span></h2>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Направления">
            {CATS.map(x => (
              <button key={x.k} role="tab" aria-selected={cat === x.k} onClick={() => setCat(x.k)} className="relative h-12 rounded-full px-5 text-[16px] font-semibold">
                {cat === x.k && <motion.span layoutId="hbcat" transition={SPR} className="absolute inset-0 rounded-full bg-[#2b1d24]" />}
                <span className={'relative flex items-center gap-2 ' + (cat === x.k ? 'text-white' : '')}><span className="h-2.5 w-2.5 rounded-full" style={{ background: x.c }} />{x.t}</span>
              </button>
            ))}
          </div>
        </div>
        <ul className="mt-8 border-t border-[#2b1d24]/10">
          <AnimatePresence mode="popLayout">{C.list.map((s, i) => <SvcRow key={s[0]} s={s} c={C.c} i={i} />)}</AnimatePresence>
        </ul>
        <p className="mt-5 text-[14px] text-[#2b1d24]/55">Две цены взяты с карточки салона на Яндекс Картах. Актуальную стоимость уточняйте при записи.</p>
      </div>
    </section>
  )
}

/* ---------------- pinned film: the compact opens ---------------- */
const CH = [
  ['Открываем', 'Три направления в одном салоне у площади Победы.', '#2b1d24'],
  ['Ногти', 'Маникюр, наращивание, smart-педикюр. В отзывах хвалят быстрый и аккуратный маникюр.', '#e7a0a8'],
  ['Брови и ресницы', 'Коррекция, окрашивание, ламинирование — можно комплексом за один визит.', '#6d4a3c'],
  ['Волосы', 'Стрижки, окрашивание и бережный уход без спешки.', '#c98a5b'],
]
function Film() {
  const ref = useRef(null)
  const prog = useRef(0)
  const lite = useLite()
  const inView = useInView(ref, { margin: '200px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [i, setI] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', v => { prog.current = v; setI(v < 0.24 ? 0 : v < 0.48 ? 1 : v < 0.7 ? 2 : 3) })
  const bg = useTransform(scrollYProgress, [0, 0.3, 0.55, 0.8, 1], ['#fbf3ee', '#fbe4e7', '#f1e4dc', '#f6e6d8', '#fbf3ee'])
  return (
    <motion.section ref={ref} aria-label="Направления салона" className="relative h-[280vh]" style={{ background: bg }}>
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden px-4 pb-24 pt-20 md:px-8 md:pb-8">
        <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between">
          <div className="flex gap-1.5">{CH.map((_, k) => <span key={k} className="h-1.5 w-10 overflow-hidden rounded-full bg-[#2b1d24]/10 md:w-14"><motion.span className="block h-full bg-[#ff4f86]" animate={{ width: k <= i ? '100%' : '0%' }} transition={{ duration: 0.35 }} /></span>)}</div>
          <a href="#plan" className="rounded-full border border-[#2b1d24]/20 px-4 py-2 text-[15px] font-semibold hover:bg-[#2b1d24] hover:text-white">Пропустить →</a>
        </div>
        <div className="relative mx-auto grid w-full max-w-[1320px] flex-1 items-center md:grid-cols-[1fr_1.2fr]">
          <div className="relative z-10 order-2 md:order-1">
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                <span className="text-[15px] font-semibold text-[#2b1d24]/50">0{i + 1} / 04</span>
                <h2 className="mt-2 text-[clamp(44px,7vw,110px)] font-semibold leading-[0.92] tracking-[-0.05em]" style={{ color: CH[i][2] }}>{CH[i][0]}</h2>
                <p className="mt-4 max-w-[440px] text-[18px] leading-[1.5] text-[#2b1d24]/75">{CH[i][1]}</p>
                {i > 0 && <a href="#services" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[#2b1d24] px-5 text-[15px] font-semibold text-white">Смотреть услуги <ArrowRight size={16} /></a>}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="relative order-1 h-[46svh] md:order-2 md:h-full">
            {!lite && <Suspense fallback={null}><div className="absolute inset-0"><Compact mode="film" prog={prog} active={inView} /></div></Suspense>}
            {lite && <div className="grid h-full place-items-center"><div className="grid grid-cols-3 gap-4">{CH.slice(1).map((c, k) => <span key={k} className="h-24 w-24 rounded-full shadow-inner md:h-32 md:w-32" style={{ background: c[2], outline: k + 1 === i ? '4px solid #ff4f86' : 'none', outlineOffset: 4 }} />)}</div></div>}
          </div>
        </div>
      </div>
    </motion.section>
  )
}

/* ---------------- visit planner (useful feature) ---------------- */
const PL = [
  { k: 'Маникюр', g: 'nails' }, { k: 'Педикюр', g: 'nails' }, { k: 'Наращивание', g: 'nails' },
  { k: 'Брови', g: 'brows' }, { k: 'Ламинирование ресниц', g: 'brows' }, { k: 'Окрашивание ресниц', g: 'brows' },
  { k: 'Стрижка', g: 'hair' }, { k: 'Окрашивание волос', g: 'hair' }, { k: 'Уход / укладка', g: 'hair' },
]
const GC = { nails: '#e7a0a8', brows: '#6d4a3c', hair: '#c98a5b' }
const MASTERS = [
  { k: 'any', t: 'К кому свободно', d: 'самый быстрый вариант' },
  { k: 'Анна', t: 'Анна', d: 'маникюр — по отзывам', g: 'nails' },
  { k: 'Инна', t: 'Инна', d: 'стрижка и подбор цвета — по отзывам', g: 'hair' },
  { k: 'Арина', t: 'Арина', d: 'парикмахер, бережный уход — по отзывам', g: 'hair' },
]
const WHEN = [['Утро', 'до 12:00'], ['День', '12–17'], ['Вечер', 'после 17']]
function Chip({ on, onClick, children, color }) {
  return (
    <motion.button type="button" whileTap={{ scale: 0.95 }} onClick={onClick} aria-pressed={on}
      className={`inline-flex h-12 items-center gap-2 rounded-full border-2 px-4 text-[16px] font-semibold transition-colors ${on ? 'border-[#2b1d24] bg-[#2b1d24] text-white' : 'border-[#2b1d24]/15 bg-white hover:border-[#2b1d24]/40'}`}>
      {color && <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />}{children}{on && <Check size={16} strokeWidth={3} />}
    </motion.button>
  )
}
function Planner() {
  const [sel, setSel] = useState(['Маникюр', 'Брови'])
  const [m, setM] = useState('any')
  const [w, setW] = useState('День')
  const [copied, setCopied] = useState(false)
  const toggle = k => setSel(s => s.includes(k) ? s.filter(x => x !== k) : [...s, k])
  const groups = [...new Set(sel.map(k => PL.find(p => p.k === k).g))]
  const mm = MASTERS.find(x => x.k === m)
  const text = `Здравствуйте! Хочу записаться: ${sel.join(', ') || '—'}. Мастер: ${m === 'any' ? 'к кому свободно' : m}. Удобно: ${w.toLowerCase()}.`
  const copy = async () => { try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch (e) {} }
  return (
    <section id="plan" className="scroll-mt-20 bg-[#2b1d24] px-4 py-20 text-[#fbf3ee] md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#ff8fb0]">Полезное</p>
        <h2 className="mt-2 max-w-[900px] text-[clamp(38px,5.4vw,76px)] font-semibold leading-[0.98] tracking-[-0.045em]">Соберите визит — <span className={`${SERIF} text-[#ff8fb0]`}>несколько услуг за раз</span></h2>
        <p className="mt-4 max-w-[620px] text-[17px] leading-[1.5] text-white/70">Отметьте, что хотите сделать, выберите мастера и время дня. Готовый текст можно отправить в Telegram или оставить заявку — администратор подберёт окно.</p>
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_440px]">
          <div className="space-y-8 rounded-[32px] bg-[#fbf3ee] p-6 text-[#2b1d24] md:p-8">
            <fieldset><legend className="text-[15px] font-semibold text-[#2b1d24]/60">1 · Услуги</legend>
              <div className="mt-3 flex flex-wrap gap-2">{PL.map(p => <Chip key={p.k} on={sel.includes(p.k)} onClick={() => toggle(p.k)} color={GC[p.g]}>{p.k}</Chip>)}</div>
            </fieldset>
            <fieldset><legend className="text-[15px] font-semibold text-[#2b1d24]/60">2 · Мастер</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {MASTERS.map(x => (
                  <button key={x.k} type="button" onClick={() => setM(x.k)} aria-pressed={m === x.k}
                    className={`rounded-[20px] border-2 p-4 text-left transition-colors ${m === x.k ? 'border-[#ff4f86] bg-[#ffe9ef]' : 'border-[#2b1d24]/12 bg-white hover:border-[#2b1d24]/30'}`}>
                    <span className="block text-[17px] font-semibold">{x.t}</span><span className="block text-[14px] text-[#2b1d24]/60">{x.d}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset><legend className="text-[15px] font-semibold text-[#2b1d24]/60">3 · Когда удобнее</legend>
              <div className="mt-3 flex flex-wrap gap-2">{WHEN.map(([k, d]) => <Chip key={k} on={w === k} onClick={() => setW(k)}>{k} <span className="font-normal opacity-60">{d}</span></Chip>)}</div>
              {w === 'Вечер' && <p className="mt-3 text-[14px] text-[#2b1d24]/60">Подсказка: по данным Яндекса, больше всего гостей около 18:00 — вечерние окна лучше бронировать заранее.</p>}
            </fieldset>
          </div>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <motion.div layout transition={SPR} className="relative overflow-hidden rounded-[32px] bg-[#fbf3ee] p-6 text-[#2b1d24] md:p-7">
              <div className="flex items-center justify-between"><span className={`${SERIF} text-[34px] leading-none text-[#ff4f86]`}>ваш визит</span><span className="text-[14px] text-[#2b1d24]/50">{b.addr}</span></div>
              <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-[#2b1d24]/10">{groups.map(g => <motion.span layout key={g} className="h-full flex-1" style={{ background: GC[g] }} />)}</div>
              <ul className="mt-5 min-h-[120px] space-y-2">
                <AnimatePresence initial={false}>
                  {sel.map(k => <motion.li key={k} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex items-center justify-between rounded-[14px] bg-white px-4 py-3 text-[16px] font-medium">{k}<span className="h-2.5 w-2.5 rounded-full" style={{ background: GC[PL.find(p => p.k === k).g] }} /></motion.li>)}
                </AnimatePresence>
                {!sel.length && <li className="pt-6 text-center text-[16px] text-[#2b1d24]/50">Отметьте хотя бы одну услугу</li>}
              </ul>
              <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-dashed border-[#2b1d24]/20 pt-4 text-[15px]">
                <div><dt className="text-[#2b1d24]/50">Мастер</dt><dd className="font-semibold">{mm.t}</dd></div>
                <div><dt className="text-[#2b1d24]/50">Время</dt><dd className="font-semibold">{w}</dd></div>
              </dl>
              {groups.length > 1 && <p className="mt-3 rounded-[14px] bg-[#ffe9ef] p-3 text-[14px]">Несколько направлений — администратор подскажет, можно ли совместить их в один визит.</p>}
              <div className="mt-5 grid gap-2">
                <a href="#book" data-svc={sel.length ? sel.join(', ') + (m === 'any' ? '' : ' · мастер ' + m) + ' · ' + w.toLowerCase() : 'Консультация'} aria-disabled={!sel.length}
                  className={`flex h-13 min-h-[52px] items-center justify-center gap-2 rounded-full text-[16px] font-semibold ${sel.length ? 'bg-[#ff4f86] text-white' : 'pointer-events-none bg-[#2b1d24]/10 text-[#2b1d24]/40'}`}>Оставить заявку <ArrowRight size={17} /></a>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={copy} className="flex h-12 items-center justify-center gap-1.5 rounded-full border-2 border-[#2b1d24]/15 text-[15px] font-semibold">{copied ? <><Check size={16} />Скопировано</> : <><Copy size={16} />Копировать</>}</button>
                  <a href={b.tg} target="_blank" rel="noopener" className="flex h-12 items-center justify-center gap-1.5 rounded-full border-2 border-[#2b1d24]/15 text-[15px] font-semibold"><TG width={16} height={16} />Telegram</a>
                </div>
                <a href={b.dikidi} target="_blank" rel="noopener" className="flex h-11 items-center justify-center gap-1.5 text-[15px] font-semibold text-[#2b1d24]/70 underline underline-offset-4">Или выбрать время самой в DIKIDI <ArrowUpRight size={15} /></a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- telegram bot ---------------- */
const MSGS = [
  { me: false, t: 'Hey! Что делаем?', btn: ['Маникюр', 'Брови', 'Стрижка'] },
  { me: true, t: 'Маникюр' },
  { me: false, t: 'Свободно завтра:', btn: ['11:00', '15:30', '18:00'] },
  { me: true, t: '15:30' },
  { me: false, t: 'Готово! Напомню за 2 часа до визита.' },
]
function Bot() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  return (
    <section ref={ref} id="bot" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 overflow-hidden rounded-[40px] bg-[#f6d3da] p-6 md:grid-cols-[1.1fr_1fr] md:p-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[14px] font-semibold"><TG width={16} height={16} className="text-[#2aabee]" />Новое</span>
          <h2 className="mt-5 text-[clamp(36px,5vw,68px)] font-semibold leading-[0.98] tracking-[-0.045em]">Запись через <span className={`${SERIF} text-[#ff4f86]`}>Telegram-бот</span></h2>
          <p className="mt-4 max-w-[520px] text-[18px] leading-[1.5] text-[#2b1d24]/75">Запись в 3 касания, без звонков и приложений. Бот напомнит о визите за 2 часа, а салон сразу получит заявку в Telegram.</p>
          <ul className="mt-6 grid gap-2 text-[16px]">
            {[[Check, 'Услуга → время → подтвердить'], [Bell, 'Напоминание за 2 часа до визита'], [Send, 'Заявка сразу у администратора в Telegram']].map(([I, t]) => <li key={t} className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-white"><I size={16} /></span>{t}</li>)}
          </ul>
          <a href={BOT} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-[#2b1d24] px-7 text-[17px] font-semibold text-white transition-colors hover:bg-[#ff4f86]">Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="mx-auto w-full max-w-[360px] rounded-[36px] bg-[#2b1d24] p-3 shadow-[0_30px_60px_-24px_rgba(43,29,36,.7)]">
          <div className="rounded-[28px] bg-[#fff7f8] p-4">
            <div className="flex items-center gap-3 border-b border-[#2b1d24]/10 pb-3">
              <span className={`${SERIF} grid h-10 w-10 place-items-center rounded-full bg-[#ff4f86] text-[20px] text-white`}>h</span>
              <span><span className="block text-[15px] font-semibold">Hey beauty · запись</span><span className="block text-[13px] text-[#2b1d24]/50">бот</span></span>
            </div>
            <div className="mt-4 min-h-[300px] space-y-2.5">
              {MSGS.map((m, k) => (
                <motion.div key={k} initial={{ opacity: 0, y: 12, scale: 0.96 }} animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}} transition={{ delay: 0.3 + k * 0.55, ...SPR }} className={m.me ? 'flex justify-end' : ''}>
                  <div className={`max-w-[85%] rounded-[18px] px-3.5 py-2 text-[15px] ${m.me ? 'rounded-br-[6px] bg-[#ff4f86] text-white' : 'rounded-bl-[6px] bg-white shadow-sm'}`}>{m.t}</div>
                  {m.btn && <div className="mt-1.5 flex flex-wrap gap-1.5">{m.btn.map(x => <span key={x} className="rounded-[10px] border border-[#2b1d24]/10 bg-white px-3 py-1.5 text-[14px] font-medium">{x}</span>)}</div>}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const STEPS = [
  ['Выберите', 'Услугу онлайн в DIKIDI, в Telegram-боте, по телефону или в Viber.'],
  ['Мастер', 'Запишитесь к своему мастеру или «к кому свободно» — так быстрее.'],
  ['Подтверждение', 'Получите время визита. Если планы поменялись — просто напишите.'],
  ['Приходите', `${b.addr}, ${b.metro}. Ждём к назначенному времени.`],
]
function How() {
  return (
    <section id="how" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto max-w-[1320px]">
        <h2 className="text-[clamp(40px,6vw,84px)] font-semibold leading-[0.95] tracking-[-0.045em]">Как <span className={`${SERIF} text-[#ff4f86]`}>записаться</span></h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-4">
          {STEPS.map(([t, d], k) => (
            <Reveal as="li" key={t} delay={k * 0.08} className="relative rounded-[28px] border border-[#2b1d24]/10 bg-white p-6">
              <span className={`${SERIF} text-[64px] leading-none text-[#ff4f86]`}>{k + 1}</span>
              <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.02em]">{t}</h3>
              <p className="mt-2 text-[16px] leading-[1.5] text-[#2b1d24]/65">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- reviews ---------------- */
const FACTS = [
  ['Маникюр', 'Хвалят быстрый и качественный маникюр у мастера Анны: предложила более доступный вариант — и он получился даже лучше задуманного.'],
  ['Стрижка и цвет', 'Парикмахера Инну отмечают за стрижку и подбор цвета, Арину — за бережный уход без спешки.'],
  ['Атмосфера', 'Пишут про уютную атмосферу и возвращаются регулярно — кто к своему мастеру, кто «к кому свободно».'],
]
function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-white px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-10 lg:grid-cols-[440px_1fr]">
          <div>
            <h2 className="text-[clamp(40px,6vw,84px)] font-semibold leading-[0.95] tracking-[-0.045em]">Что <span className={`${SERIF} text-[#ff4f86]`}>говорят</span></h2>
            <div className="mt-8 flex items-end gap-4">
              <span className="text-[clamp(96px,12vw,160px)] font-semibold leading-[0.8] tracking-[-0.06em]">{b.rating}</span>
              <span className="pb-2"><Stars size={22} /><span className="mt-1 block text-[16px] font-medium">{b.marks} оценок</span><span className="block text-[16px] text-[#2b1d24]/60">{b.rev} отзывов на Яндекс Картах</span></span>
            </div>
            <a href={`https://yandex.by/maps/org/hey_beauty/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full border-2 border-[#2b1d24] px-5 text-[15px] font-semibold hover:bg-[#2b1d24] hover:text-white">Читать все отзывы <ArrowUpRight size={16} /></a>
          </div>
          <div className="grid gap-4">
            {FACTS.map(([t, d], k) => (
              <Reveal key={t} delay={k * 0.08} className="rounded-[28px] bg-[#fbf3ee] p-6 md:p-8">
                <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[#ff4f86]">{t}</p>
                <p className="mt-3 text-[clamp(19px,2vw,24px)] leading-[1.4] tracking-[-0.01em]">{d}</p>
              </Reveal>
            ))}
            <p className="text-[14px] text-[#2b1d24]/50">Пересказ отзывов с Яндекс Карт.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
const FAQ = [
  ['Можно записаться без конкретного мастера?', 'Да, выберите «к кому свободно» — так обычно получается быстрее. Если хотите к определённому мастеру, напишите это при записи.'],
  ['Как записаться онлайн?', 'Через DIKIDI — выбираете услугу, мастера и время сами. Также можно написать в Telegram, Viber или позвонить.'],
  ['Можно совместить несколько услуг за один визит?', 'Часто да, например брови и ресницы. Отметьте услуги в блоке «Соберите визит» — администратор подскажет, как лучше.'],
  ['Сколько длится процедура?', 'Зависит от услуги и сложности. Ориентировочное время подскажут при записи.'],
  ['Что если я опаздываю или не могу прийти?', 'Предупредите салон как можно раньше по телефону или в мессенджере — помогут перенести запись.'],
  ['Как оплатить?', 'Способы оплаты лучше уточнить у администратора при записи.'],
]
function FaqItem({ q, a, open, onClick, id }) {
  return (
    <div className="border-b border-[#2b1d24]/12">
      <h3>
        <button type="button" onClick={onClick} aria-expanded={open} aria-controls={id} className="flex w-full items-center justify-between gap-4 py-5 text-left text-[19px] font-semibold tracking-[-0.01em]">
          {q}<motion.span animate={{ rotate: open ? 45 : 0 }} transition={SPR} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${open ? 'bg-[#ff4f86] text-white' : 'bg-[#2b1d24]/5'}`}><Plus size={18} /></motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden"><p className="max-w-[720px] pb-6 text-[17px] leading-[1.55] text-[#2b1d24]/70">{a}</p></motion.div>}
      </AnimatePresence>
    </div>
  )
}
function Faq() {
  const [o, setO] = useState(0)
  return (
    <section id="faq" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-8 lg:grid-cols-[440px_1fr]">
        <div>
          <h2 className="text-[clamp(40px,6vw,84px)] font-semibold leading-[0.95] tracking-[-0.045em]">Вопросы</h2>
          <p className="mt-4 text-[17px] text-[#2b1d24]/70">Не нашли ответ? <a className="font-semibold text-[#ff4f86]" href={'tel:' + tel(b.phone)}>{b.phone}</a></p>
        </div>
        <div className="border-t border-[#2b1d24]/12">{FAQ.map(([q, a], k) => <FaqItem key={q} id={'hbfaq' + k} q={q} a={a} open={o === k} onClick={() => setO(o === k ? -1 : k)} />)}</div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const QUICK = ['Маникюр', 'Педикюр', 'Брови', 'Ресницы', 'Стрижка', 'Окрашивание', 'Другое']
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0)
  const [err, setErr] = useState('')
  const nameRef = useRef(null)
  useEffect(() => { if (step === 1) nameRef.current?.focus() }, [step])
  useEffect(() => { if (bk.s.svc && step === 0) setErr('') }, [bk.s.svc])
  const next = e => {
    e.preventDefault()
    if (step === 0) { if (!bk.s.svc) return setErr('Выберите услугу'); setErr(''); return setStep(1) }
    bk.submit()
  }
  return (
    <section id="book" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-5 overflow-hidden rounded-[40px] bg-[#2b1d24] p-6 text-white md:p-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="text-[clamp(40px,6vw,84px)] font-semibold leading-[0.95] tracking-[-0.045em]">Запись <span className={`${SERIF} text-[#ff8fb0]`}>в Hey</span></h2>
          <p className="mt-4 max-w-[440px] text-[17px] leading-[1.5] text-white/70">Оставьте заявку — администратор перезвонит и подберёт время. Или выберите окно сами в DIKIDI.</p>
          <a href={b.dikidi} target="_blank" rel="noopener" className="mt-7 inline-flex h-14 items-center gap-2 rounded-full bg-[#ff4f86] px-6 text-[17px] font-semibold">Записаться в DIKIDI <ArrowUpRight size={18} /></a>
          <div className="mt-6 flex flex-wrap gap-2">{SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-[15px] font-medium hover:bg-white/10"><s.Icon width={16} height={16} />{s.k}</a>)}</div>
        </div>
        <div className="rounded-[30px] bg-[#fbf3ee] p-6 text-[#2b1d24] md:p-8">
          {bk.s.sent ? (
            <div role="status" className="flex min-h-[320px] flex-col items-start justify-center">
              <CheckDraw className="text-[#ff4f86]" />
              <h3 className="mt-5 text-[34px] font-semibold tracking-[-0.03em]">Заявка отправлена</h3>
              <p className="mt-3 max-w-[420px] text-[17px] text-[#2b1d24]/70">Администратор перезвонит и предложит время. В готовом сайте заявка сразу придёт в Telegram салона.</p>
              <button type="button" onClick={() => { bk.reset(); setStep(0) }} className="mt-6 text-[15px] font-semibold text-[#ff4f86] underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex items-center justify-between"><h3 className="text-[24px] font-semibold tracking-[-0.02em]">{step === 0 ? 'Что делаем?' : 'Куда перезвонить?'}</h3><span className="text-[15px] text-[#2b1d24]/55">Шаг {step + 1} из 2</span></div>
              <div className="mt-3 grid grid-cols-2 gap-1.5">{[0, 1].map(k => <span key={k} className="h-1.5 overflow-hidden rounded-full bg-[#2b1d24]/10"><motion.span className="block h-full bg-[#ff4f86]" animate={{ width: step >= k ? '100%' : '0%' }} /></span>)}</div>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }} className="mt-6 min-h-[190px]">
                  {step === 0 ? (
                    <fieldset>
                      <legend className="sr-only">Услуга</legend>
                      <div className="flex flex-wrap gap-2">{QUICK.map(q => <Chip key={q} on={bk.s.svc === q} onClick={() => { bk.upd('svc', q); setErr('') }}>{q}</Chip>)}</div>
                      {bk.s.svc && !QUICK.includes(bk.s.svc) && <p className="mt-4 rounded-[14px] bg-[#ffe9ef] p-3 text-[15px]"><b>Выбрано:</b> {bk.s.svc}</p>}
                    </fieldset>
                  ) : (
                    <div className="space-y-4">
                      <label className="block"><span className="text-[15px] font-semibold">Имя</span>
                        <input ref={nameRef} value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className="mt-1.5 h-14 w-full rounded-[16px] border-2 border-[#2b1d24]/15 bg-white px-4 text-[17px] outline-none focus:border-[#ff4f86]" /></label>
                      <label className="block"><span className="text-[15px] font-semibold">Телефон *</span>
                        <input value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby="hb-perr"
                          className={`mt-1.5 h-14 w-full rounded-[16px] border-2 bg-white px-4 text-[17px] outline-none focus:border-[#ff4f86] ${bk.s.err ? 'border-[#c0392b]' : 'border-[#2b1d24]/15'}`} /></label>
                      {bk.s.err && <p id="hb-perr" className="text-[15px] font-semibold text-[#c0392b]">Проверьте номер: нужно 12 цифр с кодом +375.</p>}
                      <p className="text-[14px] text-[#2b1d24]/55">Услуга: {bk.s.svc}</p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
              {err && <p role="alert" className="text-[15px] font-semibold text-[#c0392b]">{err}</p>}
              <div className="mt-6 flex items-center justify-between gap-3">
                {step ? <button type="button" onClick={() => setStep(0)} className="h-12 px-2 text-[15px] font-semibold">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-14 items-center gap-2 rounded-full bg-[#2b1d24] px-6 text-[17px] font-semibold text-white disabled:opacity-60">{step === 0 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Отправить'} <ArrowRight size={18} /></button>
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
          <h2 className="text-[clamp(36px,4vw,56px)] font-semibold leading-[1] tracking-[-0.045em]">Контакты</h2>
          <dl className="mt-7 space-y-5 text-[17px]">
            <div><dt className="text-[14px] font-semibold text-[#2b1d24]/55">Адрес</dt><dd className="mt-1 font-semibold">{b.city}, {b.addr}</dd><dd className="text-[15px] text-[#2b1d24]/60">{b.metro}</dd></div>
            <div><dt className="text-[14px] font-semibold text-[#2b1d24]/55">Телефон, Viber</dt><dd className="mt-1"><a href={'tel:' + tel(b.phone)} className="text-[22px] font-semibold text-[#ff4f86]">{b.phone}</a></dd></div>
            <div><dt className="flex items-center gap-1.5 text-[14px] font-semibold text-[#2b1d24]/55"><Clock size={14} />Часы работы</dt><dd className="mt-1">Ежедневно, до 21:00 — точное время уточняйте</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">{SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-12 w-12 place-items-center rounded-full bg-[#2b1d24] text-white transition-colors hover:bg-[#ff4f86]"><s.Icon width={20} height={20} /></a>)}</div>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href={b.dikidi} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-full bg-[#ff4f86] px-5 text-[15px] font-semibold text-white">Записаться <ArrowUpRight size={16} /></a>
            <a href={`https://yandex.by/maps/?rtext=~${encodeURIComponent('Минск, ' + b.addr)}`} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-full border-2 border-[#2b1d24]/15 px-5 text-[15px] font-semibold">Маршрут <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[32px] md:h-auto md:min-h-[480px]"><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

function App() {
  useSmooth()
  const active = useSpy(['services', 'plan', 'bot', 'how', 'reviews', 'faq', 'book', 'contact'])
  return (
    <MotionConfig reducedMotion="user">
      <div className={`relative overflow-x-clip ${F}`} style={{ background: CREAM, color: INK }}>
        <Ribbon name={b.name} bg={INK} fg={CREAM} />
        <Header active={active} />
        <main>
          <Hero />
          <Services />
          <Film />
          <Planner />
          <Bot />
          <How />
          <Reviews />
          <Faq />
          <Book />
          <Contact />
        </main>
        <footer className="px-4 pb-10 md:px-8">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 border-t border-[#2b1d24]/15 pt-6 text-[15px] text-[#2b1d24]/65">
            <span>© 2026 {b.name} · Концепт сайта — Артём</span>
            <span>{b.city}, {b.addr} · <a href={'tel:' + tel(b.phone)}>{b.phone}</a></span>
          </div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#fbf3ee]/95 backdrop-blur border-t border-[#2b1d24]/10" callCls="rounded-full border-2 border-[#2b1d24] text-[16px]" bookCls="rounded-full bg-[#ff4f86] text-white text-[16px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
