import React, { useRef, useState, useEffect, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, AnimatePresence, MotionConfig, useScroll, useTransform, useSpring, useInView } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, MapPin, Clock, Star, Plus, Minus, Bell, Scissors, Baby } from 'lucide-react'
import '../lib/base.css'
import { useSmooth, Ribbon, LineReveal, Reveal, useBooking, phoneFocus, CheckDraw, MapFrame, CallBar, tel, useLite, useIsMobile, IG, TG } from '../lib/kit'

const RazorScene = lazy(() => import('./chernyus3d'))

const b = {
  name: 'Чёрный Ус', addr: 'просп. Дзержинского, 131', district: 'Малиновка', metro: 'м. Малиновка', city: 'Минск',
  phone: '+375 29 648-88-44', ig: 'https://instagram.com/barbershop_cherniy_us', tg: 'https://t.me/barbershopchernyus',
  rating: '5,0', marks: 366, rev: 113, oid: '221020439000', slug: 'chernyus',
}
const BLACK = '#0d0c0b', CHAR = '#171513', BONE = '#efe7da', BRASS = '#c8925a', LINE = 'rgba(239,231,218,.13)'
const SERIF = "font-['Playfair_Display',serif]", BODY = "font-['Onest',sans-serif]"
const go = id => { const el = document.querySelector(id); if (!el) return; window.__lenis ? window.__lenis.scrollTo(el, { offset: -72 }) : el.scrollIntoView({ behavior: 'smooth' }) }
const pick = detail => { window.dispatchEvent(new CustomEvent('cu-pick', { detail })); go('#book') }
const Eyebrow = ({ children, dark }) => <p className={`text-[13px] font-bold uppercase tracking-[.22em] ${dark ? 'text-[#0d0c0b]/60' : ''}`} style={dark ? undefined : { color: BRASS }}>{children}</p>
const Stache = ({ className = '', style }) => (
  <svg viewBox="0 0 120 40" className={className} style={style} aria-hidden="true" fill="currentColor"><path d="M60 14C52 4 38 4 30 12 24 18 16 22 6 18c4 10 16 16 30 12 10-3 18-8 24-10 6 2 14 7 24 10 14 4 26-2 30-12-10 4-18 0-24-6-8-8-22-8-30 2Z" /></svg>
)

/* ---------------- hero ---------------- */
function Hero({ lite }) {
  const ref = useRef(null)
  const mob = useIsMobile()
  const near = useInView(ref, { margin: '200px 0px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const sp = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  return (
    <section ref={ref} id="top" className="relative overflow-hidden" style={{ background: BLACK }}>
      <div aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(45% 55% at 72% 45%, rgba(200,146,90,.18), transparent 70%)' }} />
      <div className={`pointer-events-none absolute ${mob ? 'inset-x-0 top-0 h-[210px]' : 'inset-y-0 right-0 w-[62%]'}`}>
        {lite ? <div className="grid h-full place-items-center"><Stache className="w-[60%] text-[#c8925a]/70" /></div> : near && <Suspense fallback={null}><RazorScene progress={sp} active={near} mobile={mob} /></Suspense>}
      </div>
      <div className={`relative mx-auto max-w-[1320px] px-5 pb-16 md:px-10 md:pb-24 md:pt-24 ${mob ? 'pt-[180px]' : ''}`}>
        <div className="max-w-[640px]">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-bold uppercase tracking-[.2em] text-[#efe7da]/65">
            <span style={{ color: BRASS }}>Барбершоп</span><span aria-hidden="true">·</span><span>{b.district}, {b.addr}</span>
          </p>
          <h1 className={`${SERIF} mt-4 text-[clamp(44px,7vw,108px)] font-black leading-[.92] tracking-[-0.02em]`}>
            <LineReveal delay={0.05}>Стрижка.</LineReveal>
            <LineReveal delay={0.13}><i className="font-semibold" style={{ color: BRASS }}>Бритьё.</i></LineReveal>
            <LineReveal delay={0.21}>Усы и борода.</LineReveal>
          </h1>
          <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-7 inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-[17px] font-bold hover:underline">
            <span className="flex gap-0.5" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={18} fill={BRASS} stroke={BRASS} />)}</span>
            {b.rating} · {b.marks} оценок · {b.rev} отзывов на Яндекс Картах
          </a>
          <p className="mt-5 max-w-[520px] text-[18px] leading-relaxed text-[#efe7da]/75">Мужские и детские стрижки, бритьё опасной бритвой, камуфляж седины и моделирование бороды — у метро Малиновка.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#book" className="inline-flex h-16 items-center justify-center gap-2 rounded-full px-8 text-[18px] font-bold text-[#0d0c0b] hover:brightness-110" style={{ background: BRASS }}>Записаться <ArrowRight size={20} /></a>
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-16 items-center justify-center gap-3 rounded-full border border-[#efe7da]/25 px-7 text-[18px] font-bold hover:bg-[#efe7da] hover:text-[#0d0c0b]"><Phone size={19} />{b.phone}</a>
          </div>
          <p className="mt-5 text-[15px] text-[#efe7da]/55">До 21:00 · пик около 18:00 — вечер лучше бронировать заранее</p>
        </div>
      </div>
    </section>
  )
}

/* kinetic band: name + mustache draws with scroll */
function Band() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x1 = useTransform(scrollYProgress, [0, 1], ['8%', '-22%'])
  const x2 = useTransform(scrollYProgress, [0, 1], ['-26%', '4%'])
  const draw = useTransform(scrollYProgress, [0.15, 0.55], [0, 1])
  return (
    <section ref={ref} aria-hidden="true" className="relative overflow-hidden border-y py-10 md:py-16" style={{ background: BLACK, borderColor: LINE }}>
      <motion.p style={{ x: x1 }} className={`${SERIF} whitespace-nowrap text-[clamp(70px,13vw,210px)] font-black leading-[.9] tracking-[-0.03em]`}>Чёрный Ус · Чёрный Ус</motion.p>
      <motion.p style={{ x: x2, WebkitTextStroke: `1.5px ${BRASS}` }} className={`${SERIF} whitespace-nowrap text-[clamp(70px,13vw,210px)] font-black italic leading-[.9] tracking-[-0.03em] text-transparent`}>Малиновка · Барбершоп · Малиновка</motion.p>
      <svg viewBox="0 0 120 40" className="absolute left-1/2 top-1/2 w-[min(46vw,420px)] -translate-x-1/2 -translate-y-1/2" fill="none">
        <motion.path style={{ pathLength: draw }} d="M60 14C52 4 38 4 30 12 24 18 16 22 6 18c4 10 16 16 30 12 10-3 18-8 24-10 6 2 14 7 24 10 14 4 26-2 30-12-10 4-18 0-24-6-8-8-22-8-30 2Z" stroke={BONE} strokeWidth="1.6" />
      </svg>
    </section>
  )
}

/* ---------------- services: price board ---------------- */
const SVC = [
  { t: 'Мужская стрижка', d: 'Машинка, ножницы, укладка — по вашей задумке.', p: '30–60 BYN', time: 'около часа' },
  { t: 'Бритьё опасной бритвой', d: 'Горячее полотенце, пена, опасная бритва.', p: '45 BYN', time: 'около 40 мин' },
  { t: 'Моделирование усов и бороды', d: 'Форма, контур, длина — под тип лица.', p: '45 BYN', time: 'около 40 мин' },
  { t: 'Камуфляж седины', d: 'Естественно приглушим седину, без эффекта «покраски».', p: '45 BYN', time: 'около 30 мин' },
  { t: 'Детская стрижка', d: 'Для юных клиентов — спокойно и аккуратно.', p: 'уточняйте', time: 'около 40 мин', I: Baby },
]
function Services() {
  return (
    <section id="services" className="px-5 py-24 md:px-10 md:py-32" style={{ background: CHAR }}>
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[.75fr_1.25fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Услуги</Eyebrow>
          <h2 className={`${SERIF} mt-4 text-[clamp(40px,5vw,76px)] font-black leading-[.95]`}>Меню <i className="font-semibold" style={{ color: BRASS }}>барбершопа</i></h2>
          <p className="mt-6 max-w-[400px] text-[17px] leading-relaxed text-[#efe7da]/70">Цены — с карточки на Яндекс Картах, точную стоимость подтвердит администратор. Время ориентировочное.</p>
        </div>
        <ul className="border-t" style={{ borderColor: LINE }}>
          {SVC.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.04} className="group grid gap-x-6 gap-y-3 border-b py-7 sm:grid-cols-[1fr_auto]" style={{ borderColor: LINE }}>
              <div className="min-w-0">
                <div className="flex items-baseline gap-3">
                  <h3 className={`${SERIF} text-[clamp(24px,2.4vw,34px)] font-bold leading-tight`}>{s.t}</h3>
                  <span aria-hidden="true" className="hidden h-px flex-1 translate-y-[-6px] border-b border-dotted border-[#efe7da]/30 sm:block" />
                  <span className="hidden whitespace-nowrap text-[20px] font-bold sm:inline" style={{ color: BRASS }}>{s.p}</span>
                </div>
                <p className="mt-2 text-[16px] text-[#efe7da]/65">{s.d} <span className="text-[#efe7da]/45">· {s.time}</span></p>
                <p className="mt-2 text-[18px] font-bold sm:hidden" style={{ color: BRASS }}>{s.p}</p>
              </div>
              <button type="button" onClick={() => pick({ svc: s.t })} className="inline-flex h-12 items-center justify-center gap-2 self-center rounded-full border border-[#efe7da]/25 px-6 text-[16px] font-bold transition-colors hover:border-[#c8925a] hover:bg-[#c8925a] hover:text-[#0d0c0b]">Записаться</button>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- face-shape advisor ---------------- */
const FACES = {
  oval: { t: 'Овальное', el: <ellipse cx="100" cy="125" rx="64" ry="94" />, rec: ['handlebar', 'boxed'], why: 'Сбалансированные пропорции — подходит почти любая форма. Можно экспериментировать.' },
  round: { t: 'Круглое', el: <ellipse cx="100" cy="130" rx="78" ry="82" />, rec: ['goatee', 'full'], why: 'Вытягиваем лицо: длина на подбородке, бока короче.' },
  square: { t: 'Квадратное', el: <path d="M38 62Q38 30 100 30Q162 30 162 62L162 176Q160 214 100 218Q40 214 38 176Z" />, rec: ['full', 'chevron'], why: 'Смягчаем углы челюсти: скруглённый контур бороды или выразительные усы.' },
  long: { t: 'Вытянутое', el: <ellipse cx="100" cy="125" rx="55" ry="104" />, rec: ['chevron', 'boxed'], why: 'Не удлиняем: объём по бокам, подбородок короче.' },
  tri: { t: 'Узкий подбородок', el: <path d="M34 72Q38 28 100 28Q162 28 166 72L150 160Q130 214 100 222Q70 214 50 160Z" />, rec: ['full', 'boxed'], why: 'Добавляем массу внизу — борода уравновешивает широкий лоб.' },
}
const MOUSTACHE = {
  chevron: 'M76 167Q86 150 100 157Q114 150 124 167Q100 161 76 167Z',
  handlebar: 'M100 160Q86 151 73 161Q65 168 60 154Q63 173 78 169Q90 166 100 164Q110 166 122 169Q137 173 140 154Q135 168 127 161Q114 151 100 160Z',
  thin: 'M82 166Q92 157 100 161Q108 157 118 166Q100 163 82 166Z',
}
const STYLES = {
  handlebar: { t: 'Усы «руль»', m: 'handlebar' },
  boxed: { t: 'Короткая борода', m: 'chevron', beard: 'short' },
  goatee: { t: 'Эспаньолка', m: 'thin', chin: true },
  full: { t: 'Полная борода', m: 'chevron', beard: 'full' },
  chevron: { t: 'Усы «шеврон»', m: 'chevron' },
}
function FaceArt({ face, style }) {
  const F = FACES[face], S = STYLES[style]
  return (
    <svg viewBox="0 0 200 260" className="h-full w-full" aria-hidden="true">
      <defs><clipPath id="cu-face">{F.el}</clipPath></defs>
      <AnimatePresence mode="popLayout">
        <motion.g key={face} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} style={{ transformOrigin: '100px 130px' }}>
          <g fill="#f7f1e7" stroke={BLACK} strokeWidth="2">{F.el}</g>
        </motion.g>
      </AnimatePresence>
      <AnimatePresence mode="popLayout">
        <motion.g key={face + style} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          {S.beard && <g clipPath="url(#cu-face)"><path d={S.beard === 'full' ? 'M10 128L60 128Q68 176 100 182Q132 176 140 128L190 128L190 260L10 260Z' : 'M10 150L62 150Q74 186 100 190Q126 186 138 150L190 150L190 260L10 260Z'} fill={BLACK} /></g>}
          {S.beard === 'full' && <ellipse cx="100" cy={face === 'round' ? 214 : 222} rx="44" ry="26" fill={BLACK} />}
          {S.chin && <path d="M86 184Q100 179 114 184L111 208Q100 216 89 208Z" fill={BLACK} />}
          <path d={MOUSTACHE[S.m]} fill={BLACK} />
        </motion.g>
      </AnimatePresence>
      <g fill="none" stroke={S.beard ? BONE : BLACK} strokeWidth="2" strokeLinecap="round"><path d="M86 174Q100 178 114 174" /></g>
      <g fill={BLACK}><circle cx="76" cy="110" r="4" /><circle cx="124" cy="110" r="4" /></g>
      <g fill="none" stroke={BLACK} strokeWidth="2" strokeLinecap="round"><path d="M66 96Q76 90 86 95M114 95Q124 90 134 96M100 116L95 145Q100 149 106 146" /></g>
    </svg>
  )
}
function Advisor() {
  const [face, setFace] = useState('square')
  const [style, setStyle] = useState(FACES.square.rec[0])
  const F = FACES[face]
  const choose = k => { setFace(k); setStyle(FACES[k].rec[0]) }
  return (
    <section id="advisor" className="px-5 py-24 text-[#0d0c0b] md:px-10 md:py-32" style={{ background: BONE }}>
      <div className="mx-auto max-w-[1320px]">
        <Eyebrow dark>Полезное · подбор усов и бороды</Eyebrow>
        <div className="mt-4 grid gap-6 md:grid-cols-[1.2fr_.8fr] md:items-end">
          <h2 className={`${SERIF} text-[clamp(40px,5vw,76px)] font-black leading-[.95]`}>Какая борода <i className="font-semibold text-[#8a5a2b]">пойдёт вам?</i></h2>
          <p className="text-[17px] leading-relaxed text-[#0d0c0b]/70">Выберите форму лица — покажем, с чего обычно начинают. Финальную форму мастер подберёт вживую.</p>
        </div>
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div className="relative mx-auto aspect-[200/260] w-full max-w-[210px] lg:max-w-[340px]">
            <div aria-hidden="true" className="absolute inset-[-8%] rounded-full" style={{ background: 'radial-gradient(closest-side, rgba(200,146,90,.35), transparent)' }} />
            <div className="relative h-full"><FaceArt face={face} style={style} /></div>
          </div>
          <div>
            <p className="text-[16px] font-bold">1 · Форма лица</p>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Форма лица">
              {Object.entries(FACES).map(([k, f]) => (
                <button key={k} type="button" aria-pressed={face === k} onClick={() => choose(k)} className={`h-12 rounded-full border px-5 text-[16px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d0c0b] ${face === k ? 'border-[#0d0c0b] bg-[#0d0c0b] text-[#efe7da]' : 'border-[#0d0c0b]/20 hover:border-[#0d0c0b]'}`}>{f.t}</button>
              ))}
            </div>
            <p className="mt-6 text-[17px] leading-relaxed text-[#0d0c0b]/75">{F.why}</p>
            <p className="mt-6 text-[16px] font-bold">2 · Что попробовать</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {F.rec.map(k => (
                <button key={k} type="button" aria-pressed={style === k} onClick={() => setStyle(k)} className={`flex min-h-[64px] items-center justify-between gap-3 rounded-2xl border px-5 text-left text-[17px] font-bold transition-colors ${style === k ? 'border-[#0d0c0b] bg-white' : 'border-[#0d0c0b]/15 hover:border-[#0d0c0b]/50'}`}>
                  {STYLES[k].t}<span className={`h-4 w-4 shrink-0 rounded-full border-2 border-[#0d0c0b] ${style === k ? 'bg-[#c8925a]' : ''}`} />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => pick({ svc: 'Моделирование усов и бороды', note: `${STYLES[style].t} · лицо: ${F.t.toLowerCase()}` })} className="mt-8 inline-flex h-16 w-full items-center justify-center gap-2 rounded-full bg-[#0d0c0b] px-8 text-[18px] font-bold text-[#efe7da] hover:bg-[#2a2622] sm:w-auto">Записаться: {STYLES[style].t.toLowerCase()} <ArrowRight size={19} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- telegram bot ---------------- */
function Bot() {
  return (
    <section id="bot" className="px-5 py-20 md:px-10 md:py-24" style={{ background: BLACK }}>
      <div className="mx-auto grid max-w-[1320px] items-center gap-8 rounded-[32px] border p-7 md:grid-cols-[1.2fr_.8fr] md:p-12" style={{ borderColor: LINE, background: 'linear-gradient(135deg, #1c1916, #0d0c0b)' }}>
        <div>
          <Eyebrow>Новое</Eyebrow>
          <h2 className={`${SERIF} mt-3 text-[clamp(34px,4.2vw,62px)] font-black leading-[.95]`}>Запись через <i className="font-semibold" style={{ color: BRASS }}>Telegram-бот</i></h2>
          <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-[#efe7da]/75">Запись в 3 касания: услуга, мастер, время. Бот напомнит за 2 часа до стрижки, а барбершоп сразу получит запись в Telegram.</p>
          <a href={`/portfolio/bot/?b=${b.slug}`} target="_blank" rel="noopener" className="mt-7 inline-flex h-14 items-center gap-2 rounded-full px-7 text-[17px] font-bold text-white hover:brightness-110" style={{ background: '#2aa0da' }}><TG />Посмотреть бота <ArrowUpRight size={18} /></a>
        </div>
        <div className="space-y-2 rounded-3xl p-4" style={{ background: 'rgba(239,231,218,.05)' }}>
          {[['Выберите услугу', 'Мужская стрижка'], ['Мастер', 'Вячеслав'], ['Время', 'завтра, 19:00']].map(([q, a], i) => (
            <div key={q} className="flex justify-between gap-3 rounded-2xl px-4 py-3 text-[15px]" style={{ background: i % 2 ? 'rgba(42,160,218,.18)' : 'rgba(239,231,218,.07)' }}><span className="text-[#efe7da]/65">{q}</span><b>{a}</b></div>
          ))}
          <p className="flex items-center gap-2 px-2 pt-2 text-[14px] text-[#efe7da]/60"><Bell size={16} style={{ color: BRASS }} />Напомню за 2 часа · пример</p>
        </div>
      </div>
    </section>
  )
}

/* ---------------- how ---------------- */
const HOW = [
  { t: 'Запись', d: 'На сайте, в Telegram или по телефону. Можно выбрать мастера.' },
  { t: 'Разговор', d: 'Мастер уточнит, что хотите получить, — в отзывах это отмечают особо.' },
  { t: 'Работа', d: 'Стрижка, бритьё или борода — без спешки.' },
  { t: 'Следующий визит', d: 'Подскажем, через сколько недель освежить форму.' },
]
function How() {
  return (
    <section id="how" className="px-5 py-24 md:px-10 md:py-32" style={{ background: CHAR }}>
      <div className="mx-auto max-w-[1320px]">
        <Eyebrow>Как это работает</Eyebrow>
        <h2 className={`${SERIF} mt-4 text-[clamp(40px,5vw,76px)] font-black leading-[.95]`}>От записи <i className="font-semibold" style={{ color: BRASS }}>до зеркала</i></h2>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-[28px] border md:grid-cols-4" style={{ borderColor: LINE, background: LINE }}>
          {HOW.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.07} className="p-7 md:p-8" style={{ background: CHAR }}>
              <span className={`${SERIF} block text-[60px] font-black italic leading-none`} style={{ color: BRASS }}>0{i + 1}</span>
              <h3 className="mt-6 text-[21px] font-bold">{s.t}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-[#efe7da]/65">{s.d}</p>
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
    <section id="reviews" className="px-5 py-24 md:px-10 md:py-32" style={{ background: BLACK }}>
      <div className="mx-auto max-w-[1320px]">
        <Eyebrow>Отзывы</Eyebrow>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Reveal className="rounded-[28px] p-8 text-[#0d0c0b] md:row-span-2 md:p-10" style={{ background: BRASS }}>
            <p className="text-[15px] font-bold">Яндекс Карты</p>
            <p className={`${SERIF} mt-3 text-[clamp(110px,12vw,180px)] font-black leading-[.8]`}>{b.rating}</p>
            <div className="mt-5 flex gap-1" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Star key={i} size={24} fill={BLACK} stroke={BLACK} />)}</div>
            <p className="mt-4 text-[19px] font-bold">{b.marks} оценок · {b.rev} отзывов</p>
            <a href={`https://yandex.by/maps/org/${b.oid}/reviews/`} target="_blank" rel="noopener" className="mt-8 inline-flex h-14 items-center gap-2 rounded-full border-2 border-[#0d0c0b] px-6 text-[17px] font-bold hover:bg-[#0d0c0b] hover:text-[#c8925a]">Читать отзывы <ArrowUpRight size={18} /></a>
          </Reveal>
          <Reveal delay={0.05} className="rounded-[28px] border p-8 md:col-span-2" style={{ borderColor: LINE, background: CHAR }}>
            <p className={`${SERIF} text-[clamp(26px,2.8vw,40px)] font-bold italic leading-snug`}>«Внимательны к пожеланиям, вежливый сервис — от ресепшена до мастеров».</p>
            <p className="mt-4 text-[15px] text-[#efe7da]/55">Так клиенты описывают визит в отзывах. Мастер Вячеслав упоминается в нескольких из них.</p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[28px] border p-8" style={{ borderColor: LINE, background: CHAR }}>
            <p className={`${SERIF} text-[64px] font-black leading-none`} style={{ color: BRASS }}>100%</p>
            <p className="mt-2 text-[16px] text-[#efe7da]/75">положительных упоминаний компетентности</p>
          </Reveal>
          <Reveal delay={0.15} className="rounded-[28px] border p-8" style={{ borderColor: LINE, background: CHAR }}>
            <p className={`${SERIF} text-[64px] font-black leading-none`} style={{ color: BRASS }}>96%</p>
            <p className="mt-2 text-[16px] text-[#efe7da]/75">положительных — о персонале</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- booking ---------------- */
const MASTERS = ['Любой мастер', 'Вячеслав']
const WHEN = [{ t: 'Сегодня–завтра', d: 'ближайшее окно' }, { t: 'Будни днём', d: 'свободнее' }, { t: 'Вечер / выходные', d: 'бронируйте заранее' }]
function Chip({ on, onClick, children, className = '' }) {
  return <button type="button" aria-pressed={!!on} onClick={onClick} className={`min-h-[56px] rounded-2xl border px-4 py-3 text-left text-[16px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8925a] ${on ? 'border-[#c8925a] bg-[#c8925a] text-[#0d0c0b]' : 'border-[#efe7da]/15 hover:border-[#efe7da]/50'} ${className}`}>{children}</button>
}
const inputCls = 'mt-2 h-16 w-full rounded-2xl border bg-white/[.04] px-5 text-[18px] text-[#efe7da] outline-none placeholder:text-[#efe7da]/35 focus:border-[#c8925a]'
function Book() {
  const bk = useBooking()
  const [step, setStep] = useState(0), [master, setMaster] = useState(MASTERS[0]), [when, setWhen] = useState(''), [note, setNote] = useState(''), [err, setErr] = useState('')
  const head = useRef(null)
  useEffect(() => { if (step) head.current?.focus() }, [step])
  useEffect(() => {
    const h = e => { if (e.detail.svc) bk.upd('svc', e.detail.svc); setNote(e.detail.note || ''); setStep(0); setErr('') }
    window.addEventListener('cu-pick', h); return () => window.removeEventListener('cu-pick', h)
  }, [])
  const next = e => {
    e.preventDefault()
    if (step === 0 && !bk.s.svc) return setErr('Выберите услугу')
    if (step === 1 && !when) return setErr('Выберите, когда удобно')
    setErr('')
    if (step < 2) setStep(step + 1); else bk.submit()
  }
  const titles = ['Услуга', 'Мастер и время', 'Контакты']
  return (
    <section id="book" className="px-5 py-24 md:px-10 md:py-32" style={{ background: CHAR }}>
      <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Eyebrow>Запись</Eyebrow>
          <h2 className={`${SERIF} mt-4 text-[clamp(40px,5vw,72px)] font-black leading-[.95]`}>Займите <i className="font-semibold" style={{ color: BRASS }}>кресло</i></h2>
          <p className="mt-6 max-w-[420px] text-[17px] leading-relaxed text-[#efe7da]/70">Три шага — администратор подтвердит время. Вечер около 18:00 разбирают первым. Или сразу:</p>
          <a href={'tel:' + tel(b.phone)} className="mt-8 flex items-center gap-5 rounded-[24px] border p-5 hover:border-[#c8925a]" style={{ borderColor: LINE }}>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full text-[#0d0c0b]" style={{ background: BRASS }}><Phone size={22} /></span>
            <span><span className="block text-[14px] font-semibold text-[#efe7da]/60">Позвонить</span><span className="block text-[23px] font-extrabold">{b.phone}</span></span>
          </a>
          <a href={b.tg} target="_blank" rel="noopener" className="mt-3 inline-flex h-12 items-center gap-2 rounded-full border px-5 text-[15px] font-bold hover:border-[#efe7da]/60" style={{ borderColor: LINE }}><TG />Написать в Telegram</a>
        </div>
        <div className="rounded-[32px] border p-6 md:p-10" style={{ borderColor: LINE, background: BLACK }}>
          {bk.s.sent ? (
            <div className="py-10 text-center" role="status">
              <CheckDraw className="mx-auto text-[#c8925a]" size={84} />
              <p className={`${SERIF} mt-6 text-[40px] font-black`}>Заявка принята</p>
              <p className="mx-auto mt-3 max-w-[440px] text-[17px] leading-relaxed text-[#efe7da]/75">Подтвердим время звонком или в мессенджере. В готовом сайте заявка сразу придёт вам в Telegram.</p>
              <button type="button" onClick={() => { bk.reset(); setStep(0); setWhen(''); setNote('') }} className="mt-8 h-12 text-[16px] font-bold underline underline-offset-4">Новая заявка</button>
            </div>
          ) : (
            <form onSubmit={next} noValidate>
              <div className="flex gap-2" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} className="h-1.5 flex-1 rounded-full" style={{ background: i <= step ? BRASS : 'rgba(239,231,218,.12)' }} />)}</div>
              <p className="mt-4 text-[14px] font-semibold text-[#efe7da]/60">Шаг {step + 1} из 3</p>
              <h3 ref={head} tabIndex={-1} className={`${SERIF} mb-6 mt-1 text-[34px] font-black outline-none`}>{titles[step]}</h3>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.2 }}>
                  {step === 0 && (<>
                    <div className="grid gap-2 sm:grid-cols-2">{SVC.map(s => <Chip key={s.t} on={bk.s.svc === s.t} onClick={() => { bk.upd('svc', s.t); setErr('') }}><span className="block">{s.t}</span><span className="block text-[14px] font-normal opacity-75">{s.p}</span></Chip>)}</div>
                    {note && <p className="mt-4 rounded-2xl bg-white/[.05] p-4 text-[15px] text-[#efe7da]/80">Из подбора: {note}</p>}
                  </>)}
                  {step === 1 && (<>
                    <p className="text-[16px] font-bold">Мастер</p>
                    <div className="mt-2 grid grid-cols-2 gap-2">{MASTERS.map(m => <Chip key={m} on={master === m} onClick={() => setMaster(m)} className="text-center"><span className="inline-flex items-center gap-2"><Scissors size={17} />{m}</span></Chip>)}</div>
                    <p className="mt-6 text-[16px] font-bold">Когда удобно</p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">{WHEN.map(w => <Chip key={w.t} on={when === w.t} onClick={() => { setWhen(w.t); setErr('') }}><span className="block">{w.t}</span><span className="block text-[14px] font-normal opacity-75">{w.d}</span></Chip>)}</div>
                  </>)}
                  {step === 2 && (<div className="space-y-5">
                    <div><label htmlFor="cu-name" className="text-[16px] font-bold">Имя</label><input id="cu-name" value={bk.s.name} onChange={e => bk.upd('name', e.target.value)} autoComplete="name" className={inputCls + ' border-[#efe7da]/15'} /></div>
                    <div><label htmlFor="cu-phone" className="text-[16px] font-bold">Телефон</label>
                      <input id="cu-phone" value={bk.s.phone} onChange={e => bk.upd('phone', e.target.value)} onFocus={phoneFocus(bk)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+375 __ ___-__-__" aria-invalid={bk.s.err} aria-describedby={bk.s.err ? 'cu-perr' : undefined} className={inputCls + (bk.s.err ? ' border-[#ff7b6b]' : ' border-[#efe7da]/15')} /></div>
                    {bk.s.err && <p id="cu-perr" className="text-[15px] font-semibold text-[#ff9a8a]">Проверьте номер: 12 цифр, начиная с +375.</p>}
                    <p className="rounded-2xl bg-white/[.05] p-4 text-[15px] text-[#efe7da]/85">{bk.s.svc}{note ? ' (' + note + ')' : ''} · {master} · {when}</p>
                  </div>)}
                </motion.div>
              </AnimatePresence>
              {err && <p className="mt-4 text-[15px] font-semibold text-[#ff9a8a]" role="alert">{err}</p>}
              <div className="mt-8 flex items-center justify-between gap-4">
                {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="h-14 px-2 text-[16px] font-bold text-[#efe7da]/65 hover:text-[#efe7da]">← Назад</button> : <span />}
                <button type="submit" disabled={bk.s.loading} className="inline-flex h-16 items-center gap-2 rounded-full px-8 text-[18px] font-bold text-[#0d0c0b] hover:brightness-110 disabled:opacity-60" style={{ background: BRASS }}>{step < 2 ? 'Дальше' : bk.s.loading ? 'Отправляем…' : 'Записаться'} <ArrowRight size={19} /></button>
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
  ['Сколько длится стрижка?', 'Обычно около часа вместе с мытьём и укладкой. Точное время зависит от стрижки.'],
  ['Можно привести ребёнка?', 'Да, детские стрижки есть. Возраст и стоимость уточните при записи.'],
  ['Можно выбрать мастера?', 'Да. В форме записи выберите мастера или «любой» — подберём ближайшее время.'],
  ['Когда проще попасть?', 'Пик — вечером около 18:00. Днём в будни обычно свободнее; вечер бронируйте заранее.'],
  ['Сколько стоит?', 'По карточке на Яндекс Картах: стрижка 30–60 BYN, бритьё опасной бритвой, камуфляж седины и моделирование бороды — 45 BYN. Актуальную цену подтвердит администратор.'],
  ['Где припарковаться?', `${b.addr}, рядом с ${b.metro}. Парковку уточните по телефону.`],
]
function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="px-5 py-24 md:px-10 md:py-28" style={{ background: BLACK }}>
      <div className="mx-auto grid max-w-[1320px] gap-10 md:grid-cols-[.8fr_1.2fr]">
        <div><Eyebrow>Вопросы</Eyebrow><h2 className={`${SERIF} mt-4 text-[clamp(40px,5vw,72px)] font-black leading-[.95]`}>Частые <i className="font-semibold" style={{ color: BRASS }}>вопросы</i></h2></div>
        <div className="border-t" style={{ borderColor: LINE }}>
          {FAQ.map(([q, a], i) => (
            <div key={q} className="border-b" style={{ borderColor: LINE }}>
              <h3><button type="button" aria-expanded={open === i} aria-controls={'cuf-' + i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-[72px] w-full items-center justify-between gap-4 py-4 text-left text-[18px] font-bold">
                {q}<span className="grid h-10 w-10 shrink-0 place-items-center rounded-full" style={{ background: open === i ? BRASS : 'rgba(239,231,218,.07)', color: open === i ? BLACK : BONE }}>{open === i ? <Minus size={18} /> : <Plus size={18} />}</span>
              </button></h3>
              <AnimatePresence initial={false}>{open === i && <motion.div id={'cuf-' + i} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><p className="pb-6 text-[17px] leading-relaxed text-[#efe7da]/70">{a}</p></motion.div>}</AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- contacts ---------------- */
function Contact() {
  return (
    <section id="contact" className="px-5 py-24 md:px-10 md:py-28" style={{ background: CHAR }}>
      <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Eyebrow>Контакты</Eyebrow>
          <h2 className={`${SERIF} mt-4 text-[clamp(36px,4.4vw,64px)] font-black leading-[.95]`}>Малиновка, <i className="font-semibold" style={{ color: BRASS }}>Дзержинского, 131</i></h2>
          <ul className="mt-8 space-y-5 text-[17px]">
            <li className="flex items-start gap-3"><MapPin className="mt-1 shrink-0" size={21} style={{ color: BRASS }} /><span>{b.addr}<br /><span className="text-[#efe7da]/60">{b.district}, {b.metro}</span></span></li>
            <li className="flex items-start gap-3"><Clock className="mt-1 shrink-0" size={21} style={{ color: BRASS }} />До 21:00 — полный график уточняйте</li>
            <li><a href={'tel:' + tel(b.phone)} className="flex items-center gap-3 text-[25px] font-extrabold"><Phone size={21} style={{ color: BRASS }} />{b.phone}</a></li>
            <li className="flex flex-wrap gap-x-5 gap-y-2 font-semibold">
              <a href={b.tg} target="_blank" rel="noopener" className="flex items-center gap-2 hover:underline"><TG style={{ color: BRASS }} />Telegram</a>
              <a href={b.ig} target="_blank" rel="noopener" className="flex items-center gap-2 hover:underline"><IG style={{ color: BRASS }} />Instagram</a>
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={'tel:' + tel(b.phone)} className="inline-flex h-14 items-center gap-2 rounded-full px-7 text-[17px] font-bold text-[#0d0c0b]" style={{ background: BRASS }}><Phone size={18} />Позвонить</a>
            <a href={`https://yandex.by/maps/org/${b.oid}/`} target="_blank" rel="noopener" className="inline-flex h-14 items-center gap-2 rounded-full border border-[#efe7da]/25 px-6 text-[17px] font-bold hover:bg-[#efe7da] hover:text-[#0d0c0b]">Маршрут <ArrowUpRight size={18} /></a>
          </div>
        </div>
        <div className="h-[380px] overflow-hidden rounded-[32px] border md:h-[480px]" style={{ borderColor: LINE }}><MapFrame oid={b.oid} dark /></div>
      </div>
    </section>
  )
}

/* ---------------- header ---------------- */
const NAV = [['#services', 'Услуги'], ['#advisor', 'Подбор бороды'], ['#how', 'Как это работает'], ['#reviews', 'Отзывы'], ['#contact', 'Контакты']]
function useActive() {
  const [a, setA] = useState('')
  useEffect(() => {
    const els = ['#services', '#advisor', '#bot', '#how', '#reviews', '#book', '#faq', '#contact'].map(h => document.querySelector(h)).filter(Boolean)
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setA('#' + e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [])
  return { '#bot': '#advisor', '#book': '#reviews', '#faq': '#contact' }[a] || a
}
function Header() {
  const active = useActive()
  return (
    <header className="sticky top-0 z-50 border-b bg-[#0d0c0b]/85 backdrop-blur-md" style={{ borderColor: LINE }}>
      <div className="mx-auto flex h-[64px] max-w-[1360px] items-center justify-between gap-4 px-4 md:h-[72px] md:px-10">
        <a href="#top" className="flex min-w-0 items-center gap-3 leading-none" aria-label="Чёрный Ус — наверх">
          <Stache className="w-11 shrink-0" style={{ color: BRASS }} />
          <span><span className={`${SERIF} block text-[21px] font-black`}>Чёрный Ус</span><span className="mt-0.5 block text-[11px] font-bold uppercase tracking-[.18em] text-[#efe7da]/55">барбершоп · Малиновка</span></span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map(([h, t]) => <a key={h} href={h} aria-current={active === h ? 'true' : undefined} className={`relative px-3.5 py-2 text-[15px] font-semibold transition-colors ${active === h ? 'text-[#efe7da]' : 'text-[#efe7da]/60 hover:text-[#efe7da]'}`}>{t}{active === h && <motion.span layoutId="cu-nav" className="absolute inset-x-3.5 -bottom-[2px] h-[2px]" style={{ background: BRASS }} />}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <a href={'tel:' + tel(b.phone)} className="hidden text-[16px] font-bold xl:inline">{b.phone}</a>
          <a href={'tel:' + tel(b.phone)} className="grid h-11 w-11 place-items-center rounded-full border border-[#efe7da]/25 sm:hidden" aria-label="Позвонить"><Phone size={18} /></a>
          <a href="#book" className="hidden h-11 items-center rounded-full px-5 text-[15px] font-bold text-[#0d0c0b] sm:inline-flex hover:brightness-110" style={{ background: BRASS }}>Записаться</a>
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
      <div className={`${BODY} text-[17px]`} style={{ background: BLACK, color: BONE, '--sel': BRASS, '--selc': BLACK }}>
        <Ribbon name={b.name} bg={BRASS} fg={BLACK} />
        <Header />
        <main>
          <Hero lite={lite} />
          <Band />
          <Services />
          <Advisor />
          <Bot />
          <How />
          <Reviews />
          <Book />
          <Faq />
          <Contact />
        </main>
        <footer className="border-t px-5 py-10 text-[15px] md:px-10" style={{ borderColor: LINE, color: 'rgba(239,231,218,.55)' }}>
          <div className="mx-auto flex max-w-[1320px] flex-wrap justify-between gap-4"><span>© 2026 {b.name} · Концепт сайта — Артём</span><span>{b.addr}, {b.city}</span></div>
        </footer>
        <CallBar phone={b.phone} barCls="bg-[#0d0c0b]/95 backdrop-blur border-t border-white/10" callCls="rounded-full border border-[#efe7da]/25 text-[#efe7da] text-[17px]" bookCls="rounded-full bg-[#c8925a] text-[#0d0c0b] text-[17px]" />
        <div className="h-[76px] sm:hidden" />
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
