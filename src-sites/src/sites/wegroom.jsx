import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useInView, AnimatePresence, MotionConfig } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, Check, Plus, Star, MapPin, Clock, Send, Bell, Heart, Dog, Cat, Search, Droplets, Wind, Scissors, Sparkles } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, IG, TG, WA, PORTFOLIO } from '../lib/kit'

const Scene = lazy(() => import('./wegroom3d'))

const b = {
  slug: 'wegroom', name: 'Wegroom', addr: 'ул. Михаила Савицкого, 12', city: 'Минск', district: 'Чижовка', near: 'ост. «Брестская» — ~240 м',
  phone: '+375 29 306-55-12', rating: '5,0', marks: 240, rev: 167, oid: '183815497790',
  ig: 'https://instagram.com/wegroom_minsk', tg: 'https://t.me/+375293065512', viber: 'viber://chat?number=%2B375293065512', wa: 'https://wa.me/375293065512',
}
const BG = '#fbf6ef', INK = '#1d1b3a', CORAL = '#ff5c39', LILAC = '#e7e0ff', MINT = '#d4f3e3', PEACH = '#ffe2cf'
const DISP = "font-['Unbounded',sans-serif]"
const BODY = "font-['Nunito',sans-serif]"
const SPR = { type: 'spring', stiffness: 380, damping: 22 }
const BOT = PORTFOLIO + 'bot/?b=' + b.slug
const VB = p => (<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...p}><path d="M12 2.2c-5 0-9 3.3-9 8.3 0 2.8 1.3 4.8 3.4 6.1V21l3.4-2.4c.7.1 1.4.2 2.2.2 5 0 9-3.3 9-8.3S17 2.2 12 2.2Zm4.6 11.9-.8.8c-.5.4-1.3.2-2.6-.5a12 12 0 0 1-4.9-5.1c-.3-.8-.3-1.4.1-1.8l.7-.7c.3-.3.8-.2 1 .1l1 1.5c.2.3.1.7-.1.9l-.4.4c.5 1.2 1.5 2.2 2.8 2.8l.4-.4c.3-.2.6-.3.9-.1l1.5 1c.4.3.5.8.4 1.1Z" /></svg>)
const SOC = [{ k: 'Telegram', href: b.tg, Icon: TG }, { k: 'Instagram', href: b.ig, Icon: IG }, { k: 'Viber', href: b.viber, Icon: VB }, { k: 'WhatsApp', href: b.wa, Icon: WA }]
const go = id => { const el = document.querySelector(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { offset: -70 }) : el.scrollIntoView({ behavior: 'smooth' }) }
const pick = (svc, pet) => { window.dispatchEvent(new CustomEvent('wg-pick', { detail: { svc, pet } })); go('#book') }

function useSpy(ids) {
  const [a, setA] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setA(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return a
}

/* bouncy letters: drop in like a puppy jumping off the sofa, wiggle on hover */
function Bouncy({ text, className = '', delay = 0 }) {
  return (
    <span className={'block ' + className} aria-label={text}>
      {text.split(' ').map((w, wi, arr) => (
        <span key={wi} aria-hidden="true" className="inline-block whitespace-nowrap">
          {[...w].map((ch, ci) => (
            <motion.span key={ci} className="inline-block origin-bottom"
              initial={{ y: -80, opacity: 0, rotate: (ci % 2 ? 12 : -12) }} animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 520, damping: 13, delay: delay + (wi * 5 + ci) * 0.035 }}
              whileHover={{ y: -10, rotate: ci % 2 ? 8 : -8, transition: { type: 'spring', stiffness: 600, damping: 8 } }}>{ch}</motion.span>
          ))}
          {wi < arr.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  )
}

/* ---------------- header ---------------- */
const NAV = [['services', 'Услуги'], ['price', 'Цена по породе'], ['how', 'Как проходит'], ['reviews', 'Отзывы'], ['contact', 'Контакты']]
function Logo() {
  return <span className={`${DISP} flex items-center gap-2 text-[20px] font-bold`}><span className="grid h-9 w-9 place-items-center rounded-[12px] bg-[#ff5c39] text-white"><Dog size={20} /></span>wegroom</span>
}
function Header({ active }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#1d1b3a]/10 bg-[#fbf6ef]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 md:px-8">
        <a href="#top" aria-label="Wegroom — наверх"><Logo /></a>
        <nav className="hidden items-center gap-1 rounded-full bg-white/70 p-1 lg:flex" aria-label="Разделы">
          {NAV.map(([id, t]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined} className="relative rounded-full px-3.5 py-2 text-[15px] font-bold">
              {active === id && <motion.span layoutId="wg-nav" transition={SPR} className="absolute inset-0 rounded-full bg-[#1d1b3a]" />}
              <span className={`relative ${active === id ? 'text-white' : ''}`}>{t}</span>
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={'tel:' + tel(b.phone)} className="hidden items-center gap-2 px-2 text-[15px] font-extrabold md:flex"><Phone size={16} />{b.phone}</a>
          <a href="#book" className="inline-flex h-10 items-center rounded-full bg-[#ff5c39] px-5 text-[15px] font-extrabold text-white transition-transform hover:-rotate-2">Записаться</a>
        </div>
      </div>
    </header>
  )
}

/* ---------------- hero ---------------- */
const STAGES = [
  { t: 'Пришёл', Icon: Dog, c: 'Пёсик приехал лохматым. Погладьте его — проведите по нему курсором или пальцем.' },
  { t: 'Мытьё', Icon: Droplets, c: 'Мытьё с подходящей косметикой — шерсть ложится, грязь уходит.' },
  { t: 'Сушка', Icon: Wind, c: 'Сушка и вычёсывание: шерсть становится пышной, колтуны разбираются.' },
  { t: 'Стрижка', Icon: Scissors, c: 'Стрижка по породе или по вашему пожеланию. Готово — «мягкая и блестит», как пишут в отзывах.' },
]
function Hero() {
  const lite = useLite()
  const box = useRef(null)
  const inView = useInView(box, { margin: '100px' })
  const [ready, setReady] = useState(false)
  const [stage, setStage] = useState(0)
  const [happy, setHappy] = useState(0)
  const [boops, setBoops] = useState(0)
  useEffect(() => { const t = setTimeout(() => setReady(true), 250); return () => clearTimeout(t) }, [])
  return (
    <section id="top" className="relative px-4 pb-16 pt-8 md:px-8 md:pb-24 md:pt-12">
      <div className="mx-auto grid max-w-[1320px] items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        <div>
          <div className="flex flex-wrap gap-2">
            <a href="#contact" className="inline-flex items-center gap-1.5 rounded-full bg-[#d4f3e3] px-3 py-1.5 text-[14px] font-bold"><MapPin size={15} className="text-[#ff5c39]" />{b.district} · {b.addr}</a>
            <a href="#reviews" className="inline-flex items-center gap-1.5 rounded-full bg-[#1d1b3a] px-3 py-1.5 text-[14px] font-extrabold text-white"><Star size={14} fill="#ffc94a" strokeWidth={0} />{b.rating} · {b.marks} оценок</a>
          </div>
          <h1 className={`${DISP} mt-6 text-[clamp(38px,5.6vw,84px)] font-bold leading-[1.02] tracking-[-0.03em]`}>
            <Bouncy text="Груминг" />
            <span className="block"><Bouncy text="для собак" className="inline-block" delay={0.2} /> <span className="relative inline-block"><Bouncy text="и кошек" className="inline-block text-[#ff5c39]" delay={0.4} />
              <svg viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-[0.25em] w-full" aria-hidden="true"><motion.path d="M4 14 Q 80 2 150 10 T 296 8" fill="none" stroke="#ffc94a" strokeWidth="6" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1, duration: 0.8 }} /></svg>
            </span></span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-6 max-w-[500px] text-[17px] leading-[1.55] text-[#1d1b3a]/75 md:text-[19px]">
            Комплексная стрижка, мытьё, экспресс-линька, когти — на Чижовке. Распутывают шерсть, за которую не брались другие салоны, — так пишут в отзывах.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...SPR }} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#book" className="inline-flex h-14 items-center gap-2 rounded-full bg-[#ff5c39] px-7 text-[17px] font-extrabold text-white shadow-[0_6px_0_#c23d1f] transition-transform active:translate-y-[4px] active:shadow-none">Записать питомца <ArrowRight size={18} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-full border-2 border-[#1d1b3a] px-6 text-[17px] font-extrabold"><Phone size={18} />{b.phone}</a>
          </motion.div>
          <p className="mt-3 text-[15px] text-[#1d1b3a]/60">Telegram, Viber, WhatsApp или звонок · работаем до 20:00</p>
        </div>

        <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-[#e7e0ff] via-[#ffe2cf] to-[#d4f3e3]">
          <div className="absolute left-4 right-4 top-4 z-10 flex items-start justify-between gap-3 md:left-6 md:right-6 md:top-6">
            <div className="rounded-[18px] bg-white/80 px-3 py-2 backdrop-blur">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#1d1b3a]/55">Довольство</p>
              <div className="mt-1 flex gap-0.5" aria-label={`Довольство ${Math.ceil(happy / 2)} из 5`}>{[0, 1, 2, 3, 4].map(i => <motion.span key={i} animate={{ scale: happy / 2 > i ? 1.15 : 1 }} transition={SPR}><Heart size={20} fill={happy / 2 > i ? '#ff5c39' : 'transparent'} color="#ff5c39" /></motion.span>)}</div>
            </div>
            <AnimatePresence>{boops > 0 && <motion.span key={boops} initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: -6 }} exit={{ opacity: 0 }} transition={SPR} className={`${DISP} rounded-[16px] bg-[#1d1b3a] px-3 py-2 text-[16px] font-bold text-white`}>Гав!</motion.span>}</AnimatePresence>
          </div>
          <div ref={box} className="relative h-[380px] sm:h-[440px] lg:h-[520px]">
            {ready && !lite && <Suspense fallback={null}><div className="absolute inset-0 cursor-grab"><Scene active={inView} stage={stage} onHappy={setHappy} onBoop={() => setBoops(n => n + 1)} /></div></Suspense>}
            {lite && <div className="grid h-full place-items-center text-[#ff5c39]"><Dog size={180} strokeWidth={1.3} /></div>}
          </div>
          <div className="relative z-10 px-4 pb-4 md:px-6 md:pb-6">
            <AnimatePresence mode="wait"><motion.p key={stage} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-3 min-h-[48px] text-[15px] font-bold leading-snug">{STAGES[stage].c}</motion.p></AnimatePresence>
            <div className="grid grid-cols-4 gap-1.5 rounded-[22px] bg-white/80 p-1.5 backdrop-blur" role="group" aria-label="Этапы груминга">
              {STAGES.map((s, i) => (
                <button key={s.t} type="button" aria-pressed={stage === i} onClick={() => setStage(i)} className="relative flex h-14 flex-col items-center justify-center gap-0.5 rounded-[16px] text-[13px] font-extrabold sm:text-[14px]">
                  {stage === i && <motion.span layoutId="wg-stage" transition={SPR} className="absolute inset-0 rounded-[16px] bg-[#1d1b3a]" />}
                  <span className={`relative flex flex-col items-center gap-0.5 ${stage === i ? 'text-white' : ''}`}><s.Icon size={18} />{s.t}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
const SV = [
  { t: 'Комплексная стрижка', d: 'Мытьё, сушка, вычёсывание, стрижка по породе, когти и уши. Цена зависит от породы.', p: 'от породы', bg: LILAC, Icon: Scissors },
  { t: 'Экспресс-линька', d: 'Вычёсываем подшёрсток, чтобы шерсти дома стало заметно меньше.', p: 'от породы', bg: MINT, Icon: Wind },
  { t: 'Мытьё и сушка', d: 'Гигиеническое мытьё с подходящей косметикой и аккуратной сушкой.', p: '', bg: PEACH, Icon: Droplets },
  { t: 'Распутывание колтунов', d: 'Бережно разбираем сложную шерсть — по отзывам, даже ту, за которую не брались другие.', p: '', bg: MINT, Icon: Sparkles },
  { t: 'Стрижка когтей кошкам', d: 'Быстро и спокойно — в отзыве пишут: «за 2–3 минуты, без сильного стресса».', p: '', bg: PEACH, Icon: Cat },
  { t: 'Груминг кошек', d: 'Мытьё и уход для кошек — формат подберёт мастер по характеру питомца.', p: '', bg: LILAC, Icon: Cat },
]
function Services() {
  return (
    <section id="services" className="scroll-mt-20 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className={`${DISP} text-[clamp(40px,6vw,88px)] font-bold leading-[0.95] tracking-[-0.03em]`}>Что делаем</h2>
          <p className="max-w-[420px] text-[16px] leading-[1.55] text-[#1d1b3a]/65">Стоимость груминга зависит от породы, размера и состояния шерсти — посчитайте ниже или уточните у мастера.</p>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SV.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.05}>
              <motion.div whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }} transition={SPR} className="flex h-full flex-col justify-between gap-6 rounded-[32px] p-7" style={{ background: s.bg }}>
                <div>
                  <span className="grid h-12 w-12 place-items-center rounded-[16px] bg-white"><s.Icon size={22} className="text-[#ff5c39]" /></span>
                  <h3 className={`${DISP} mt-5 text-[22px] font-bold leading-[1.15]`}>{s.t}</h3>
                  <p className="mt-2 text-[16px] leading-[1.5] text-[#1d1b3a]/70">{s.d}</p>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[14px] font-bold text-[#1d1b3a]/55">{s.p ? 'цена ' + s.p : 'цена — уточняйте'}</span>
                  <button type="button" onClick={() => pick(s.t, s.Icon === Cat ? 'cat' : undefined)} className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[#1d1b3a] px-5 text-[15px] font-extrabold text-white transition-colors hover:bg-[#ff5c39]">Записаться <ArrowRight size={16} /></button>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- breed price finder (useful feature) ---------------- */
const BREEDS = [
  { n: 'Австралийский шелковистый терьер', p: '64 BYN', svc: 'Комплексная стрижка под машинку' },
  { n: 'Американский кокер-спаниель', p: '72 BYN', svc: 'Комплексная стрижка под машинку' },
  { n: 'Американский бульдог', p: '72 BYN', svc: 'Комплекс с экспресс-линькой' },
  { n: 'Померанский шпиц' }, { n: 'Йоркширский терьер' }, { n: 'Мальтипу' }, { n: 'Той-пудель' }, { n: 'Пудель' }, { n: 'Ши-тцу' }, { n: 'Бишон фризе' },
  { n: 'Мальтийская болонка' }, { n: 'Самоед' }, { n: 'Хаски' }, { n: 'Вельш-корги' }, { n: 'Лабрадор' }, { n: 'Золотистый ретривер' }, { n: 'Джек-рассел-терьер' },
  { n: 'Цвергшнауцер' }, { n: 'Французский бульдог' }, { n: 'Метис' },
]
const CATS = [{ n: 'Стрижка когтей', svc: 'Стрижка когтей кошкам' }, { n: 'Мытьё кошки', svc: 'Груминг кошек' }, { n: 'Стрижка кошки', svc: 'Груминг кошек' }]
const COAT = [
  { k: 'tangle', t: 'Есть колтуны', note: 'В отзывах мастера Кристину хвалят за то, что распутала шерсть, за которую не брались другие салоны.' },
  { k: 'nervous', t: 'Волнуется, капризничает', note: 'Мастер Лариса, по отзывам, справилась с капризным шпицем. Скажите о характере при записи.' },
  { k: 'first', t: 'Первый груминг', note: 'Расскажите об этом администратору — мастер начнёт спокойно и без спешки.' },
]
function PriceFinder() {
  const [pet, setPet] = useState('dog')
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(BREEDS[0])
  const [coat, setCoat] = useState([])
  const list = (pet === 'dog' ? BREEDS : CATS).filter(x => x.n.toLowerCase().includes(q.trim().toLowerCase()))
  const switchPet = p => { setPet(p); setQ(''); setSel(p === 'dog' ? BREEDS[0] : CATS[0]) }
  const svc = sel?.svc || (pet === 'dog' ? 'Комплексная стрижка' : 'Груминг кошек')
  const label = pet === 'dog' ? `${svc} · ${sel?.n}` : sel?.svc
  return (
    <section id="price" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto max-w-[1320px] rounded-[44px] bg-[#1d1b3a] p-6 text-white md:p-12">
        <p className="text-[14px] font-extrabold uppercase tracking-[0.16em] text-[#ffc94a]">Полезное</p>
        <h2 className={`${DISP} mt-3 max-w-[900px] text-[clamp(34px,5vw,72px)] font-bold leading-[1] tracking-[-0.03em]`}>Сколько стоит груминг <span className="text-[#ff5c39]">вашей породы?</span></h2>
        <p className="mt-4 max-w-[600px] text-[17px] leading-[1.55] text-white/70">Выберите питомца и породу. Если цены нет на карточке салона — честно скажем, что её назовёт мастер: она зависит от размера и шерсти.</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-[32px] bg-white p-5 text-[#1d1b3a] md:p-7">
            <div className="grid grid-cols-2 gap-1.5 rounded-[20px] bg-[#fbf6ef] p-1.5" role="group" aria-label="Питомец">
              {[['dog', 'Собака', Dog], ['cat', 'Кошка', Cat]].map(([k, t, I]) => (
                <button key={k} type="button" aria-pressed={pet === k} onClick={() => switchPet(k)} className="relative flex h-12 items-center justify-center gap-2 rounded-[14px] text-[16px] font-extrabold">
                  {pet === k && <motion.span layoutId="wg-pet" transition={SPR} className="absolute inset-0 rounded-[14px] bg-[#ff5c39]" />}
                  <span className={`relative flex items-center gap-2 ${pet === k ? 'text-white' : ''}`}><I size={18} />{t}</span>
                </button>
              ))}
            </div>
            <label className="relative mt-4 block">
              <span className="sr-only">{pet === 'dog' ? 'Порода' : 'Услуга'}</span>
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1d1b3a]/40" />
              <input value={q} onChange={e => setQ(e.target.value)} placeholder={pet === 'dog' ? 'Найти породу: шпиц, йорк, пудель…' : 'Найти услугу'} className="h-14 w-full rounded-[16px] border-2 border-[#1d1b3a]/12 pl-11 pr-4 text-[17px] font-semibold outline-none focus:border-[#ff5c39]" />
            </label>
            <div className="mt-3 flex max-h-[232px] flex-wrap gap-2 overflow-y-auto pr-1" data-lenis-prevent>
              {list.map(x => (
                <button key={x.n} type="button" aria-pressed={sel?.n === x.n} onClick={() => setSel(x)} className={`min-h-[44px] rounded-full border-2 px-4 py-2 text-left text-[15px] font-bold transition-colors ${sel?.n === x.n ? 'border-[#1d1b3a] bg-[#1d1b3a] text-white' : 'border-[#1d1b3a]/12 hover:border-[#1d1b3a]/40'}`}>{x.n}{x.p && <span className="ml-1.5 text-[#ff5c39]">•</span>}</button>
              ))}
              {!list.length && <p className="py-2 text-[15px] text-[#1d1b3a]/60">Нет в списке — не страшно: напишите породу при записи, мастер назовёт цену.</p>}
            </div>
            <fieldset className="mt-5 border-t border-[#1d1b3a]/10 pt-4">
              <legend className="text-[14px] font-extrabold text-[#1d1b3a]/55">Особенности (по желанию)</legend>
              <div className="mt-2 flex flex-wrap gap-2">{COAT.map(c => { const on = coat.includes(c.k); return <button key={c.k} type="button" aria-pressed={on} onClick={() => setCoat(s => on ? s.filter(x => x !== c.k) : [...s, c.k])} className={`min-h-[44px] rounded-full px-4 text-[15px] font-bold ${on ? 'bg-[#ffc94a]' : 'bg-[#fbf6ef]'}`}>{on && <Check size={14} className="mr-1 inline" strokeWidth={3} />}{c.t}</button> })}</div>
            </fieldset>
          </div>
          <div className="flex flex-col rounded-[32px] bg-[#ff5c39] p-6 md:p-8" aria-live="polite">
            <p className="text-[14px] font-extrabold uppercase tracking-[0.12em] text-white/75">{pet === 'dog' ? 'Порода' : 'Услуга'}</p>
            <p className={`${DISP} mt-1 text-[24px] font-bold leading-tight`}>{sel?.n || '—'}</p>
            <AnimatePresence mode="wait">
              <motion.div key={(sel?.n || '') + pet} initial={{ opacity: 0, scale: 0.85, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={SPR} className="mt-5 rounded-[24px] bg-white p-5 text-[#1d1b3a]">
                {sel?.p ? <>
                  <p className="text-[15px] font-bold text-[#1d1b3a]/60">{sel.svc}</p>
                  <p className={`${DISP} mt-1 text-[clamp(48px,6vw,72px)] font-bold leading-none text-[#ff5c39]`}>{sel.p}</p>
                  <p className="mt-2 text-[14px] text-[#1d1b3a]/55">Цена с карточки салона на Яндекс Картах. Итог зависит от состояния шерсти.</p>
                </> : <>
                  <p className={`${DISP} text-[26px] font-bold leading-tight`}>Цену назовёт мастер</p>
                  <p className="mt-2 text-[15px] leading-[1.5] text-[#1d1b3a]/65">Для этой {pet === 'dog' ? 'породы' : 'услуги'} цены нет на карточке салона. Оставьте заявку — администратор посчитает по размеру и шерсти.</p>
                </>}
              </motion.div>
            </AnimatePresence>
            {coat.length > 0 && <ul className="mt-4 space-y-2">{COAT.filter(c => coat.includes(c.k)).map(c => <li key={c.k} className="rounded-[18px] bg-white/15 p-3 text-[15px] leading-snug">{c.note}</li>)}</ul>}
            <button type="button" onClick={() => pick(label + (coat.length ? ' · ' + COAT.filter(c => coat.includes(c.k)).map(c => c.t.toLowerCase()).join(', ') : ''), pet)} className="mt-6 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#1d1b3a] px-6 text-[17px] font-extrabold text-white lg:mt-auto">Записать с этим <ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- bot ---------------- */
const MSGS = [
  { me: false, t: 'Привет! Это Wegroom. Кто к нам едет?', btn: ['Собака', 'Кошка'] },
  { me: true, t: 'Собака, кокер-спаниель' },
  { me: false, t: 'Комплекс — 72 BYN. Свободно:', btn: ['Пт 10:00', 'Сб 14:00'] },
  { me: true, t: 'Сб 14:00' },
  { me: false, t: 'Записали! Напомню за 2 часа.' },
]
function Bot() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  return (
    <section ref={ref} id="bot" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 rounded-[44px] bg-[#e7e0ff] p-6 md:grid-cols-[1.1fr_1fr] md:p-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#1d1b3a] px-3 py-1.5 text-[14px] font-extrabold text-white"><TG width={16} height={16} />Telegram</span>
          <h2 className={`${DISP} mt-5 text-[clamp(34px,4.6vw,66px)] font-bold leading-[1] tracking-[-0.03em]`}>Запись через Telegram-бот</h2>
          <p className="mt-4 max-w-[520px] text-[18px] leading-[1.55] text-[#1d1b3a]/75">Запись в 3 касания: питомец, порода, время — бот сразу покажет цену, если она известна. Напомнит за 2 часа, а салон получит запись в Telegram.</p>
          <ul className="mt-6 grid gap-2 text-[16px] font-bold">
            {[[Check, 'Порода → цена без звонка'], [Bell, 'Напоминание за 2 часа'], [Send, 'Запись сразу у мастера в Telegram']].map(([I, t]) => <li key={t} className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#ff5c39] text-white"><I size={16} /></span>{t}</li>)}
          </ul>
          <a href={BOT} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-[#1d1b3a] px-7 text-[17px] font-extrabold text-white transition-colors hover:bg-[#ff5c39]">Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="mx-auto w-full max-w-[360px] rotate-[2deg] rounded-[36px] bg-[#1d1b3a] p-3">
          <div className="rounded-[28px] bg-white p-4">
            <div className="flex items-center gap-3 border-b border-[#1d1b3a]/10 pb-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#ff5c39] text-white"><Dog size={20} /></span>
              <span><span className="block text-[15px] font-extrabold">Wegroom · запись</span><span className="block text-[13px] text-[#1d1b3a]/50">бот</span></span>
            </div>
            <div className="mt-4 min-h-[290px] space-y-2.5">
              {MSGS.map((m, k) => (
                <motion.div key={k} initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}} transition={{ delay: 0.3 + k * 0.55, ...SPR }} className={m.me ? 'flex justify-end' : ''}>
                  <div className={`max-w-[85%] rounded-[18px] px-3.5 py-2 text-[15px] ${m.me ? 'rounded-br-[6px] bg-[#ff5c39] text-white' : 'rounded-bl-[6px] bg-[#f2eff9]'}`}>{m.t}</div>
                  {m.btn && <div className="mt-1.5 flex flex-wrap gap-1.5">{m.btn.map(x => <span key={x} className="rounded-[10px] border border-[#1d1b3a]/10 bg-white px-3 py-1.5 text-[14px] font-bold">{x}</span>)}</div>}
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
  ['Запись', 'Сайт, Telegram-бот, Viber, WhatsApp или звонок. Скажите породу и особенности.', MINT],
  ['Знакомство', 'Мастер осмотрит шерсть и обсудит с вами стрижку и пожелания.', PEACH],
  ['Груминг', 'Мытьё, сушка, стрижка, когти — спокойно, с перерывами, если питомец волнуется.', LILAC],
  ['Домой', 'Забираете чистого и пушистого. Подскажем, когда приходить в следующий раз.', '#fff1b8'],
]
function How() {
  return (
    <section id="how" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto max-w-[1320px]">
        <h2 className={`${DISP} text-[clamp(40px,6vw,88px)] font-bold leading-[0.95] tracking-[-0.03em]`}>Как проходит</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([t, d, bg], i) => (
            <motion.li key={t} initial={{ opacity: 0, y: 60, rotate: i % 2 ? 4 : -4 }} whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.2 : -1.2 }} viewport={{ once: true, margin: '-10%' }} transition={{ ...SPR, delay: i * 0.08 }} className="rounded-[32px] p-7" style={{ background: bg }}>
              <span className={`${DISP} grid h-12 w-12 place-items-center rounded-full bg-[#1d1b3a] text-[20px] font-bold text-white`}>{i + 1}</span>
              <h3 className={`${DISP} mt-6 text-[24px] font-bold`}>{t}</h3>
              <p className="mt-2 text-[16px] leading-[1.5] text-[#1d1b3a]/70">{d}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- reviews ---------------- */
function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-4 lg:grid-cols-[1fr_1.5fr]">
        <Reveal className="rounded-[40px] bg-[#ff5c39] p-8 text-white md:p-10">
          <p className="text-[15px] font-extrabold text-white/80">Яндекс Карты</p>
          <p className={`${DISP} mt-3 text-[clamp(96px,12vw,170px)] font-bold leading-[0.85] tracking-[-0.05em]`}>{b.rating}</p>
          <div className="mt-3 flex gap-1">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={24} fill="#fff" strokeWidth={0} />)}</div>
          <p className="mt-5 text-[19px] font-extrabold">{b.marks} оценок · {b.rev} отзывов</p>
          <a href={`https://yandex.by/maps/org/wegroom/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-extrabold text-[#ff5c39]">Читать отзывы <ArrowUpRight size={16} /></a>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ['Мастер Кристина', 'Нашла подход к собаке, шерсть «мягкая, блестит». Распутала шерсть, за которую не брались другие салоны.', MINT],
            ['Мастер Лариса', 'Справилась с капризным шпицем — хозяйка осталась довольна.', LILAC],
            ['Кошке — когти', 'Подстригли за 2–3 минуты и помыли без сильного стресса.', PEACH],
            ['Пересказ отзывов', 'Цитаты и детали — из отзывов на Яндекс Картах. Полные тексты — по кнопке слева.', '#fff1b8'],
          ].map(([t, d, bg], k) => (
            <Reveal key={t} delay={k * 0.05} className="rounded-[32px] p-6 md:p-7" style={{ background: bg }}>
              <p className={`${DISP} text-[20px] font-bold`}>{t}</p>
              <p className="mt-2 text-[16px] leading-[1.55] text-[#1d1b3a]/75">{d}</p>
              {k < 2 && <button type="button" onClick={() => { window.dispatchEvent(new CustomEvent('wg-master', { detail: t.replace('Мастер ', '') })); go('#book') }} className="mt-4 inline-flex h-10 items-center gap-1.5 rounded-full bg-[#1d1b3a] px-4 text-[14px] font-extrabold text-white">Записаться к мастеру <ArrowRight size={15} /></button>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
const FAQ = [
  ['Сколько длится груминг?', 'Зависит от породы, размера и состояния шерсти. Ориентир по времени назовёт администратор при записи.'],
  ['Можно остаться рядом с питомцем?', 'Уточните у мастера: иногда питомцу спокойнее без хозяина, иногда — наоборот.'],
  ['Что, если собака кусается или очень боится?', 'Скажите об этом при записи. Мастер будет работать спокойно и с перерывами; по отзывам, с капризным шпицем справились.'],
  ['Нужны ли прививки?', 'Требования к прививкам и здоровью питомца уточните у администратора до визита.'],
  ['Как подготовить питомца?', 'Выгуляйте собаку перед визитом и не кормите плотно за пару часов. Если есть колтуны — не пытайтесь срезать их сами.'],
  ['Как оплатить?', 'Способы оплаты уточните у администратора.'],
]
function FaqItem({ q, a, open, onClick, id }) {
  return (
    <div className={`rounded-[24px] transition-colors ${open ? 'bg-white' : 'bg-white/50'}`}>
      <h3>
        <button type="button" onClick={onClick} aria-expanded={open} aria-controls={id} className="flex w-full items-center justify-between gap-4 p-5 text-left text-[18px] font-extrabold md:px-6">
          {q}<motion.span animate={{ rotate: open ? 45 : 0 }} transition={SPR} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${open ? 'bg-[#ff5c39] text-white' : 'bg-[#1d1b3a]/5'}`}><Plus size={18} /></motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden"><p className="px-5 pb-5 text-[16px] leading-[1.6] text-[#1d1b3a]/70 md:px-6">{a}</p></motion.div>}
      </AnimatePresence>
    </div>
  )
}
function Faq() {
  const [o, setO] = useState(0)
  return (
    <section id="faq" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-8 rounded-[44px] bg-[#d4f3e3] p-6 md:p-12 lg:grid-cols-[380px_1fr]">
        <div>
          <h2 className={`${DISP} text-[clamp(40px,5vw,72px)] font-bold leading-[0.95] tracking-[-0.03em]`}>Вопросы</h2>
          <p className="mt-4 text-[17px] text-[#1d1b3a]/70">Не нашли ответ? <a className="font-extrabold text-[#ff5c39]" href={'tel:' + tel(b.phone)}>{b.phone}</a></p>
        </div>
        <div className="space-y-2">{FAQ.map(([q, a], k) => <FaqItem key={q} id={'wgfaq' + k} q={q} a={a} open={o === k} onClick={() => setO(o === k ? -1 : k)} />)}</div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const WHO = ['Любой мастер', 'Кристина', 'Лариса']
const DOG_SVC = ['Комплексная стрижка', 'Экспресс-линька', 'Мытьё и сушка', 'Распутывание колтунов']
const CAT_SVC = ['Стрижка когтей кошкам', 'Груминг кошек']
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0)
  const [pet, setPet] = useState('dog')
  const [breed, setBreed] = useState('')
  const [who, setWho] = useState('Любой мастер')
  const [err, setErr] = useState('')
  const nameRef = useRef(null)
  useEffect(() => { if (step === 2) nameRef.current?.focus() }, [step])
  useEffect(() => {
    const h = e => { bk.upd('svc', e.detail.svc); if (e.detail.pet) setPet(e.detail.pet); setStep(0); setErr('') }
    const m = e => setWho(e.detail)
    window.addEventListener('wg-pick', h); window.addEventListener('wg-master', m)
    return () => { window.removeEventListener('wg-pick', h); window.removeEventListener('wg-master', m) }
  }, [])
  const next = e => {
    e.preventDefault()
    if (step === 0) { if (!bk.s.svc) return setErr('Выберите услугу'); setErr(''); return setStep(1) }
    if (step === 1) return setStep(2)
    bk.submit()
  }
  const chip = on => `min-h-[48px] rounded-full border-2 px-4 py-2 text-left text-[16px] font-extrabold transition-colors ${on ? 'border-[#1d1b3a] bg-[#1d1b3a] text-white' : 'border-[#1d1b3a]/12 bg-white hover:border-[#1d1b3a]/40'}`
  const opts = pet === 'dog' ? DOG_SVC : CAT_SVC
  return (
    <section id="book" className="scroll-mt-20 px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col rounded-[40px] bg-[#ff5c39] p-7 text-white md:p-10">
          <h2 className={`${DISP} text-[clamp(44px,6vw,88px)] font-bold leading-[0.95] tracking-[-0.03em]`}>Записать питомца</h2>
          <p className="mt-4 max-w-[420px] text-[17px] leading-[1.55] text-white/90">Три шага: кто и что делаем, мастер, контакты. Администратор перезвонит и подтвердит время.</p>
          <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto">
            {SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-[52px] w-[52px] place-items-center rounded-full border-2 border-white/40 hover:bg-white/10"><s.Icon width={20} height={20} /></a>)}
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-[52px] items-center gap-2 rounded-full bg-white px-5 text-[16px] font-extrabold text-[#ff5c39]"><Phone size={17} />{b.phone}</a>
          </div>
        </div>
        <div className="rounded-[40px] bg-white p-6 md:p-9">
          {bk.s.sent ? (
            <div role="status" className="flex min-h-[360px] flex-col items-start justify-center">
              <CheckDraw className="text-[#ff5c39]" />
              <h3 className={`${DISP} mt-5 text-[32px] font-bold`}>Заявка принята</h3>
              <p className="mt-2 max-w-[440px] text-[17px] text-[#1d1b3a]/70">Администратор перезвонит, уточнит цену и время. В готовом сайте заявка сразу придёт в Telegram салона.</p>
              <button type="button" onClick={() => { bk.reset(); setBreed(''); setWho('Любой мастер'); setStep(0) }} className="mt-6 text-[15px] font-extrabold text-[#ff5c39] underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex items-center justify-between"><h3 className="text-[22px] font-extrabold">{['Кто и что делаем?', 'К какому мастеру?', 'Куда перезвонить?'][step]}</h3><span className="text-[15px] text-[#1d1b3a]/50">Шаг {step + 1} из 3</span></div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">{[0, 1, 2].map(k => <span key={k} className="h-2 overflow-hidden rounded-full bg-[#1d1b3a]/10"><motion.span className="block h-full rounded-full bg-[#ff5c39]" animate={{ width: step >= k ? '100%' : '0%' }} /></span>)}</div>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }} className="mt-6 min-h-[230px]">
                  {step === 0 && <div className="space-y-4">
                    <div className="flex gap-2">{[['dog', 'Собака', Dog], ['cat', 'Кошка', Cat]].map(([k, t, I]) => <button key={k} type="button" aria-pressed={pet === k} onClick={() => { setPet(k); if (!bk.s.svc.includes('·')) bk.upd('svc', '') }} className={chip(pet === k) + ' inline-flex items-center gap-2'}><I size={18} />{t}</button>)}</div>
                    <fieldset><legend className="sr-only">Услуга</legend>
                      <div className="flex flex-wrap gap-2">{opts.map(q => <button key={q} type="button" aria-pressed={bk.s.svc === q} onClick={() => { bk.upd('svc', q); setErr('') }} className={chip(bk.s.svc === q)}>{q}</button>)}</div>
                      {bk.s.svc && !opts.includes(bk.s.svc) && <p className="mt-3 rounded-[14px] bg-[#fbf6ef] p-3 text-[15px]"><b>Выбрано:</b> {bk.s.svc}</p>}
                    </fieldset>
                    {pet === 'dog' && <label className="block"><span className="text-[15px] font-bold text-[#1d1b3a]/60">Порода и примерный вес</span>
                      <input value={breed} onChange={e => setBreed(e.target.value)} placeholder="Например: шпиц, 3 кг" className="mt-1.5 h-14 w-full rounded-[16px] border-2 border-[#1d1b3a]/12 px-4 text-[17px] outline-none focus:border-[#ff5c39]" /></label>}
                  </div>}
                  {step === 1 && <fieldset><legend className="sr-only">Мастер</legend>
                    <div className="grid gap-2 sm:grid-cols-3">{WHO.map(q => <button key={q} type="button" aria-pressed={who === q} onClick={() => setWho(q)} className={`flex h-16 items-center justify-between rounded-[18px] border-2 px-4 text-left text-[16px] font-extrabold ${who === q ? 'border-[#ff5c39] bg-[#ff5c39]/10' : 'border-[#1d1b3a]/12'}`}>{q}{who === q && <Check size={18} className="text-[#ff5c39]" />}</button>)}</div>
                    <p className="mt-4 text-[15px] leading-[1.5] text-[#1d1b3a]/60">Кристину хвалят за сложную шерсть и колтуны, Ларису — за подход к капризным питомцам.</p>
                  </fieldset>}
                  {step === 2 && <div className="space-y-4">
                    <label className="block"><span className="text-[15px] font-bold">Имя</span>
                      <input ref={nameRef} value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className="mt-1.5 h-14 w-full rounded-[16px] border-2 border-[#1d1b3a]/12 px-4 text-[17px] outline-none focus:border-[#ff5c39]" /></label>
                    <label className="block"><span className="text-[15px] font-bold">Телефон *</span>
                      <input value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby="wg-perr"
                        className={`mt-1.5 h-14 w-full rounded-[16px] border-2 px-4 text-[17px] outline-none focus:border-[#ff5c39] ${bk.s.err ? 'border-[#c0392b]' : 'border-[#1d1b3a]/12'}`} /></label>
                    {bk.s.err && <p id="wg-perr" className="text-[15px] font-bold text-[#c0392b]">Проверьте номер: нужно 12 цифр с кодом +375.</p>}
                    <p className="text-[14px] text-[#1d1b3a]/55">{pet === 'dog' ? 'Собака' : 'Кошка'}{breed ? ' (' + breed + ')' : ''} · {bk.s.svc} · {who}</p>
                  </div>}
                </motion.div>
              </AnimatePresence>
              {err && <p role="alert" className="text-[15px] font-bold text-[#c0392b]">{err}</p>}
              <div className="mt-6 flex items-center justify-between gap-3">
                {step ? <button type="button" onClick={() => setStep(step - 1)} className="h-12 px-2 text-[15px] font-extrabold">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-14 items-center gap-2 rounded-full bg-[#1d1b3a] px-7 text-[17px] font-extrabold text-white disabled:opacity-60">{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Отправить'} <ArrowRight size={18} /></button>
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
        <div className="rounded-[36px] bg-[#ffe2cf] p-7 md:p-9">
          <h2 className={`${DISP} text-[clamp(36px,4vw,56px)] font-bold leading-[1] tracking-[-0.03em]`}>Контакты</h2>
          <dl className="mt-7 space-y-5 text-[17px]">
            <div><dt className="text-[14px] font-bold text-[#1d1b3a]/55">Адрес</dt><dd className="mt-1 font-extrabold">{b.city}, {b.addr}</dd><dd className="text-[15px] text-[#1d1b3a]/60">{b.district}, {b.near}</dd></div>
            <div><dt className="text-[14px] font-bold text-[#1d1b3a]/55">Телефон</dt><dd className="mt-1"><a href={'tel:' + tel(b.phone)} className="text-[24px] font-black text-[#ff5c39]">{b.phone}</a></dd></div>
            <div><dt className="flex items-center gap-1.5 text-[14px] font-bold text-[#1d1b3a]/55"><Clock size={14} />Часы работы</dt><dd className="mt-1">До 20:00 — точный график уточняйте</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">{SOC.map(s => <a key={s.k} href={s.href} target="_blank" rel="noopener" aria-label={s.k} className="grid h-12 w-12 place-items-center rounded-full bg-[#1d1b3a] text-white transition-colors hover:bg-[#ff5c39]"><s.Icon width={20} height={20} /></a>)}</div>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href="#book" className="inline-flex h-12 items-center gap-1.5 rounded-full bg-[#ff5c39] px-5 text-[15px] font-extrabold text-white">Записаться <ArrowRight size={16} /></a>
            <a href={`https://yandex.by/maps/?rtext=~${encodeURIComponent('Минск, ' + b.addr)}`} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-full border-2 border-[#1d1b3a]/20 px-5 text-[15px] font-extrabold">Маршрут <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[36px] md:h-auto md:min-h-[480px]"><MapFrame oid={b.oid} /></div>
      </div>
    </section>
  )
}

function App() {
  useSmooth()
  const active = useSpy(['services', 'price', 'bot', 'how', 'reviews', 'faq', 'book', 'contact'])
  return (
    <MotionConfig reducedMotion="user">
      <div className={`relative overflow-x-clip ${BODY}`} style={{ background: BG, color: INK }}>
        <Ribbon name={b.name} bg={INK} fg="#fff" />
        <Header active={active} />
        <main>
          <Hero />
          <Services />
          <PriceFinder />
          <Bot />
          <How />
          <Reviews />
          <Faq />
          <Book />
          <Contact />
        </main>
        <footer className="px-4 pb-10 md:px-8">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 border-t border-[#1d1b3a]/15 pt-6 text-[15px] text-[#1d1b3a]/65">
            <span>© 2026 Груминг-салон «{b.name}» · Концепт сайта — Артём</span>
            <span>{b.city}, {b.addr} · <a href={'tel:' + tel(b.phone)}>{b.phone}</a></span>
          </div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#fbf6ef]/95 backdrop-blur border-t border-[#1d1b3a]/10" callCls="rounded-full border-2 border-[#1d1b3a] text-[16px]" bookCls="rounded-full bg-[#ff5c39] text-white text-[16px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
