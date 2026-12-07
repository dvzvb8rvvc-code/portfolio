import React, { useRef, useState, useEffect, useCallback } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import '../lib/base.css'
import { tel, PORTFOLIO } from '../lib/kit'
import { getConfig } from './bot/configs'

/* ============================================================
   Демо Telegram-бота записи. /portfolio/bot/?b=<slug>[&theme=light]
   Без бэкенда: сценарий целиком в браузере.
   ============================================================ */

const Q = new URLSearchParams(location.search)
const SLUG = Q.get('b') || 'demo'
const C = getConfig(SLUG)
const AUTO = C.kind === 'auto'
const PET = C.kind === 'pet', STUDIO = C.kind === 'studio', FIT = C.kind === 'fitness', WASH = C.kind === 'wash'
/* Профили ниш: подписи, примеры ввода, тексты «как работает». kind из конфига; неизвестный → beauty */
const KINDS = {
  beauty: { ico: '💅', svcBtn: '💅 Услуги и цены', svcCmd: 'Услуги и цены', who: 'Мастер', anyWho: 'Любой свободный мастер', whoAsk: 'К кому записать?', name: 'Анна', wishBtn: '💬 Пожелание мастеру', wish: 'Чёлку не короче бровей, пожалуйста', ask: 'Можно прийти со своим дизайном?',
    info: 'выберите услугу, мастера и свободное время.', how: 'услуга → мастер → день → свободное время. Без звонков и переписки в директе.' },
  auto: { ico: '🔧', svcBtn: '🔧 Услуги', svcCmd: 'Услуги', who: 'Мастер', anyWho: 'Любой свободный мастер', whoAsk: 'К кому записать?', name: 'Сергей', wishBtn: '💬 Комментарий для мастера', wish: 'Колёса в багажнике, комплект R16', ask: 'Можно приехать без записи?',
    info: 'выберите услугу, укажите авто и удобное время. Можно прислать фото повреждения.', how: 'услуга → марка авто → день → свободное время. Без звонков в разгар работы.' },
  wash: { ico: '🧽', svcBtn: '🧽 Услуги и цены', svcCmd: 'Услуги и цены', who: 'Мастер', anyWho: 'Любой свободный мастер', whoAsk: 'К кому записать?', name: 'Сергей', wishBtn: '💬 Комментарий', wish: 'Особое внимание дискам и аркам', ask: 'Сколько по времени займёт комплексная уборка?',
    info: 'выберите мойку и свободный слот — без звонков и очереди на мойке.', how: 'вид мойки → день → свободный слот. Без звонков и очереди у ворот.' },
  pet: { ico: '🐾', svcBtn: '🐾 Услуги и цены', svcCmd: 'Услуги и цены', who: 'Грумер', anyWho: 'Любой свободный грумер', whoAsk: 'К какому грумеру записать?', name: 'Анна', wishBtn: '💬 Об особенностях питомца', wish: 'Боится фена, шерсть на ушах спутана', ask: 'Можно остаться рядом с собакой?',
    info: 'кто питомец и какая порода → услуга → грумер → время. Цену по породе подтвердит мастер.', how: 'питомец и порода → услуга → грумер → время. Цену по породе подтверждает мастер.' },
  studio: { ico: '📸', svcBtn: '📸 Залы и цены', svcCmd: 'Залы и цены', who: 'Администратор', anyWho: '', whoAsk: '', name: 'Анна', wishBtn: '💬 Комментарий к брони', wish: 'Съёмка вдвоём, нужен фотоаппарат в аренду', ask: 'Можно зайти на 10 минут раньше, чтобы переодеться?',
    info: 'зал → сколько часов → свободное окно. Напомню за 2 часа и пришлю, как пройти.', how: 'зал → сколько часов → свободное окно. Без переписки «а суббота свободна?».' },
  fitness: { ico: '🏋️', svcBtn: '🏋️ Занятия и цены', svcCmd: 'Занятия и цены', who: 'Тренер', anyWho: 'Любой свободный тренер', whoAsk: 'К какому тренеру записать?', name: 'Анна', wishBtn: '💬 Комментарий тренеру', wish: 'Первый раз в зале, побаливает колено', ask: 'Нужно ли брать своё полотенце?',
    info: 'выберите занятие, тренера и время. Новичку подскажу, что дальше.', how: 'занятие → тренер → время. Новичок приходит подготовленным, а не теряется у входа.' },
}
const K = KINDS[C.kind] || KINDS.beauty
const ARTEM = 'https://t.me/bezumniypasha8'
const UI = "font-['Inter',-apple-system,'SF_Pro_Text',Roboto,'Segoe_UI',sans-serif]"
const DISPLAY = "font-['Unbounded',sans-serif]"
const TG_FONT = { fontFamily: "-apple-system, 'SF Pro Text', 'Helvetica Neue', Roboto, 'Segoe UI', Inter, sans-serif" }
const DEMO_NAME = K.name
const DEMO_PHONE = '+375 29 123-45-67'
const sleep = ms => new Promise(r => setTimeout(r, ms))

/* ---------------- theme ---------------- */
const doodles = c => {
  const s = `<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220' fill='none' stroke='${c}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>
  <path d='M24 30l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z'/><path d='M150 24c6-8 18-2 12 8l-12 12-12-12c-6-10 6-16 12-8z'/>
  <circle cx='96' cy='52' r='9'/><path d='M180 92h22M191 81v22'/><path d='M40 112c10-10 24-10 34 0'/><rect x='118' y='96' width='26' height='18' rx='4'/><path d='M124 96v-5h14v5'/>
  <path d='M18 176l18-18M18 158l18 18'/><circle cx='86' cy='170' r='13'/><path d='M80 170h12M86 164v12'/><path d='M150 160q12-16 24 0t24 0'/>
  <path d='M196 196c-6 0-10-4-10-10'/><path d='M60 210h18'/><circle cx='200' cy='40' r='3'/><circle cx='120' cy='206' r='3'/><path d='M100 128l8 8 14-16'/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(s)}")`
}
const TH = {
  dark: {
    dark: true, page: '#0b1118', wall: 'radial-gradient(120% 80% at 20% 0%, #1b3045 0%, transparent 60%), radial-gradient(90% 70% at 100% 100%, #1d3a3a 0%, transparent 60%), #0f1a24', pat: doodles('rgba(255,255,255,0.05)'),
    head: 'rgba(23,31,41,0.9)', line: 'rgba(255,255,255,0.07)', title: '#fff', sub: '#8596a8', blue: '#6ab2f2',
    inBg: '#1e2c3a', outBg: '#2b5278', text: '#f1f5f9', inTime: '#7d8e9f', outTime: '#93b9e0', link: '#71b8f5',
    btn: 'rgba(52,74,98,0.62)', btnText: '#fff', picked: 'rgba(82,140,200,0.9)',
    bar: 'rgba(23,31,41,0.96)', field: '#0e161f', fieldLine: 'rgba(255,255,255,0.08)', icon: '#7b8a99',
    kbBg: '#161e27', kbBtn: '#26313d', kbText: '#f1f5f9', pill: 'rgba(0,0,0,0.35)', sheet: '#1a232d', ph: '#5d6b79',
  },
  light: {
    dark: false, page: '#e7ece9', wall: 'radial-gradient(90% 70% at 0% 0%, #e2e6b6 0%, transparent 60%), radial-gradient(90% 70% at 100% 30%, #9cc69d 0%, transparent 65%), radial-gradient(80% 60% at 30% 100%, #d1dca2 0%, transparent 60%), #b8d3a3', pat: doodles('rgba(40,80,40,0.13)'),
    head: 'rgba(248,248,248,0.92)', line: 'rgba(0,0,0,0.12)', title: '#000', sub: '#8e8e93', blue: '#3390ec',
    inBg: '#ffffff', outBg: '#e1fec6', text: '#000', inTime: '#a2abb4', outTime: '#4fae4e', link: '#1c89d4',
    btn: 'rgba(58,96,58,0.36)', btnText: '#fff', picked: 'rgba(51,144,236,0.9)',
    bar: 'rgba(248,248,248,0.97)', field: '#fff', fieldLine: 'rgba(0,0,0,0.13)', icon: '#8e8e93',
    kbBg: '#d3d7dd', kbBtn: '#fff', kbText: '#000', pill: 'rgba(48,82,48,0.38)', sheet: '#f2f2f7', ph: '#a3a3a8',
  },
}

/* ---------------- dates & fake slots ---------------- */
const WD = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб']
const MG = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
const MN = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь']
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const fromIso = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d) }
const fmtD = s => { const d = fromIso(s); return `${WD[d.getDay()]}, ${d.getDate()} ${MG[d.getMonth()]}` }
const hhmm = (d = new Date()) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
const isoDow = d => ((d.getDay() + 6) % 7) + 1
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) } return (h >>> 0) }
function slotsFor(s, who = '') {
  const d = fromIso(s), now = new Date(), [o, c] = C.work || [10, 20], out = []
  if (!(C.days || [1, 2, 3, 4, 5, 6, 7]).includes(isoDow(d))) return out
  for (let h = o; h < c; h++) {
    if (iso(d) === iso(now) && h <= now.getHours() + 1) continue
    if (hash(SLUG + s + h + who) % 10 < (who ? 5 : 4)) continue // ~40% «занято» — условно, для демо
    out.push(`${String(h).padStart(2, '0')}:00`)
  }
  return out
}
/* аренда: старт подходит, если свободны все часы брони и она заканчивается до закрытия */
const mins = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m }
const hm = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
function slotsLen(s, who, len) {
  const all = slotsFor(s, who)
  if (!len) return all
  const set = new Set(all), close = (C.work || [10, 20])[1] * 60
  return all.filter(x => { const st = mins(x); if (st + len > close) return false; for (let m = st; m < st + len; m += 60) if (!set.has(hm(m))) return false; return true })
}
const fmtLen = m => (m % 60 ? String(m / 60).replace('.', ',') : m / 60) + ' ч'
const span = b => b.len ? `${b.time}–${hm(mins(b.time) + b.len)}` : b.time
function calendarRows(len = 0, who = '') {
  const today = new Date(); today.setHours(0, 0, 0, 0)
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(today); d.setDate(d.getDate() + i); return d })
  const months = [...new Set(days.map(d => d.getMonth()))]
  const rows = [[{ t: months.map(m => MN[m]).join(' – ') + ' ' + days[6].getFullYear(), label: true }], ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map(t => ({ t, label: true, dim: true }))]
  const start = new Date(days[0]); start.setDate(start.getDate() - (isoDow(start) - 1))
  for (let w = 0; w < 2; w++) {
    const row = []
    for (let i = 0; i < 7; i++) {
      const d = new Date(start); d.setDate(start.getDate() + w * 7 + i)
      const inRange = d >= days[0] && d <= days[6]
      if (!inRange) row.push({ t: ' ', label: true, blank: true })
      else if (!slotsLen(iso(d), who, len).length) row.push({ t: '✕', label: true, dim: true })
      else row.push({ t: String(d.getDate()), cb: 'd:' + iso(d), today: iso(d) === iso(today) })
    }
    if (row.some(c => !c.blank)) rows.push(row)
  }
  return rows
}
const chunk = (a, n) => a.reduce((r, x, i) => (i % n ? r[r.length - 1].push(x) : r.push([x]), r), [])
const priceOf = it => it.price || 'цена у администратора'

/* ---------------- tiny formatter: **bold**, \n ---------------- */
function Fmt({ s }) {
  return String(s).split('\n').map((line, i) => (
    <React.Fragment key={i}>{i > 0 && <br />}{line.split(/(\*\*[^*]+\*\*)/).map((p, j) => p.startsWith('**') ? <b key={j} className="font-semibold">{p.slice(2, -2)}</b> : p)}</React.Fragment>
  ))
}

/* ---------------- illustrations ---------------- */
function CarPhoto({ v = 0, className = '' }) {
  const bg = [['#6b7684', '#2f3640'], ['#8a6f5a', '#3b2f27'], ['#4d6a7a', '#1f2c35']][v]
  const body = ['#c9ced6', '#1d4f8c', '#e6e6e6'][v]
  return (
    <svg viewBox="0 0 240 180" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id={'cg' + v} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={bg[0]} /><stop offset="1" stopColor={bg[1]} /></linearGradient>
        <linearGradient id={'cb' + v} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".45" stopColor={body} stopOpacity="0" /></linearGradient></defs>
      <rect width="240" height="180" fill={'url(#cg' + v + ')'} />
      {v === 0 && <>
        <path d="M-10 70 Q120 40 250 70 L250 150 Q120 170 -10 150Z" fill={body} /><path d="M-10 70 Q120 40 250 70 L250 150 Q120 170 -10 150Z" fill={'url(#cb' + v + ')'} />
        <rect x="20" y="120" width="200" height="16" rx="8" fill="#222a33" opacity=".85" /><rect x="88" y="88" width="64" height="22" rx="3" fill="#f4f4f4" stroke="#333" />
        <path d="M150 75 l46 22 M156 72 l40 30 M164 70 l28 26" stroke="#5a5a5a" strokeWidth="2.2" strokeLinecap="round" /><path d="M150 75 l46 22" stroke="#fff" strokeWidth=".8" opacity=".7" />
      </>}
      {v === 1 && <>
        <rect x="-10" y="40" width="260" height="120" fill={body} /><rect x="-10" y="40" width="260" height="120" fill={'url(#cb' + v + ')'} />
        <path d="M-10 96 H250" stroke="#0f2f57" strokeWidth="3" /><rect x="160" y="80" width="40" height="9" rx="4" fill="#bfc6cf" />
        <ellipse cx="96" cy="112" rx="38" ry="22" fill="#000" opacity=".22" /><ellipse cx="92" cy="106" rx="30" ry="14" fill="#fff" opacity=".12" />
      </>}
      {v === 2 && <>
        <circle cx="120" cy="96" r="70" fill="#1d2228" /><circle cx="120" cy="96" r="44" fill="#9aa3ad" /><circle cx="120" cy="96" r="12" fill="#4b545e" />
        {[0, 72, 144, 216, 288].map(a => <rect key={a} x="116" y="56" width="8" height="30" rx="3" fill="#6d7680" transform={`rotate(${a} 120 96)`} />)}
        <path d="M60 140 q20 10 40 4" stroke="#c7ccd2" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>}
    </svg>
  )
}
function MapPic({ t }) {
  const land = t.dark ? '#26323d' : '#eef0e8', road = t.dark ? '#3b4a58' : '#ffffff', park = t.dark ? '#24402f' : '#cfe6c3', water = t.dark ? '#1d3550' : '#b9d6ee'
  return (
    <svg viewBox="0 0 260 150" className="block h-[150px] w-full" aria-hidden="true">
      <rect width="260" height="150" fill={land} /><path d="M0 120 Q60 100 110 130 T260 112 V150 H0Z" fill={water} /><rect x="160" y="10" width="70" height="44" rx="8" fill={park} />
      <path d="M-5 70 H265 M70 -5 V155 M190 -5 V155 M0 30 L260 100" stroke={road} strokeWidth="7" /><path d="M-5 70 H265" stroke={t.dark ? '#5a4a2a' : '#f7d77a'} strokeWidth="4" />
      <g transform="translate(130 70)"><ellipse cy="14" rx="8" ry="3" fill="#000" opacity=".25" /><path d="M0 12 C-3 4 -12 -2 -12 -12 A12 12 0 1 1 12 -12 C12 -2 3 4 0 12Z" fill="#e5484d" /><circle cy="-12" r="4.5" fill="#fff" /></g>
    </svg>
  )
}
const Avatar = ({ size = 36, letter = C.avatarLetter, color = C.accent }) => (
  C.logo ? <img src={C.logo} alt="" className="shrink-0 rounded-full object-cover" style={{ width: size, height: size }} />
    : <span className="grid shrink-0 place-items-center rounded-full font-semibold text-white" style={{ width: size, height: size, fontSize: size * 0.42, background: `linear-gradient(160deg, ${color}, color-mix(in srgb, ${color} 60%, #000))` }}>{letter}</span>
)
const Ticks = ({ read, color }) => (
  <svg viewBox="0 0 18 11" width="17" height="11" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-label={read ? 'прочитано' : 'отправлено'}>
    <path d="M1 6l3.2 3.2L11 2" />{read && <path d="M7.6 9.2L14.8 2" />}
  </svg>
)
const Tail = ({ me, color }) => (
  <svg viewBox="0 0 9 18" width="9" height="18" className={'absolute bottom-0 ' + (me ? '-right-[8px] -scale-x-100' : '-left-[8px]')} aria-hidden="true"><path d="M9 0 V18 H1 C5 17 8.5 13.5 9 6 Z" fill={color} /></svg>
)

/* ---------------- chat pieces ---------------- */
function InlineKb({ m, t, onPress }) {
  return (
    <div className="mt-[3px] flex flex-col gap-[3px]">
      {m.kb.map((row, ri) => (
        <div key={ri} className="flex gap-[3px]">
          {row.map((b, bi) => {
            const picked = m.picked && m.picked === b.cb
            const dead = m.done && !picked && !b.url
            const cal = row.length === 7
            return (
              <button key={bi} type="button" disabled={b.label || dead} onClick={() => onPress(m, b)}
                className={'relative flex min-w-0 flex-1 items-center justify-center rounded-[9px] px-1.5 font-semibold backdrop-blur-md transition-[transform,background,opacity] duration-150 active:scale-[0.97] ' + (cal ? 'h-[34px] text-[14px]' : 'h-[38px] text-[14.5px]') + (b.blank ? ' opacity-0' : '')}
                style={{ background: picked ? t.picked : b.label && !b.dim ? 'transparent' : t.btn, color: t.btnText, opacity: dead ? 0.45 : b.dim ? 0.55 : 1, textShadow: b.label && !b.dim ? (t.dark ? 'none' : '0 1px 2px rgba(0,0,0,.25)') : 'none', cursor: b.label ? 'default' : 'pointer' }}>
                <span className="truncate">{picked && '✓ '}{b.t}</span>
                {b.today && <span className="absolute bottom-[3px] h-[3px] w-[3px] rounded-full bg-white" />}
                {b.url && <svg viewBox="0 0 10 10" width="8" height="8" className="absolute right-[6px] top-[6px]" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 1.5h5.5V7M8.5 1.5 1.5 8.5" /></svg>}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}

function Bubble({ m, t, last, onPress }) {
  const me = m.me
  if (m.kind === 'pill') return (
    <div className="my-1.5 flex justify-center"><span className="rounded-full px-2.5 py-[3px] text-center text-[12.5px] font-medium text-white backdrop-blur-md" style={{ background: t.pill }}>{m.text}</span></div>
  )
  const bg = me ? t.outBg : t.inBg
  const tc = me ? t.outTime : t.inTime
  const media = m.kind === 'photo' || m.kind === 'location'
  const time = (
    <span className={'pointer-events-none absolute bottom-[4px] right-[9px] flex items-center gap-[3px] text-[11.5px] leading-none ' + (media ? 'rounded-full bg-black/45 px-1.5 py-[3px] !text-white' : '')} style={media ? undefined : { color: tc }}>
      {m.time}{me && <Ticks read={m.read} color={media ? '#fff' : tc} />}
    </span>
  )
  return (
    <motion.div layout="position" initial={{ opacity: 0, y: 16, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 520, damping: 34 }}
      className={'flex flex-col ' + (me ? 'items-end' : 'items-start') + (last ? ' mb-2' : ' mb-[3px]')} style={{ transformOrigin: me ? '100% 100%' : '0% 100%' }}>
      <div className={'relative max-w-[84%] ' + (m.kb ? 'w-[84%]' : '')}>
        <div className={'relative ' + (media ? 'overflow-hidden rounded-[17px]' : 'rounded-[17px] px-[11px] pb-[6px] pt-[6px]') + (last && !media ? (me ? ' rounded-br-[5px]' : ' rounded-bl-[5px]') : '')}
          style={{ background: media ? 'transparent' : bg, color: t.text, boxShadow: t.dark ? 'none' : '0 1px 0.5px rgba(0,0,0,.13)' }}>
          {m.kind === 'photo' && <CarPhoto v={m.v} className="block h-[180px] w-[240px]" />}
          {m.kind === 'location' && <div className="w-[260px] overflow-hidden rounded-[17px]" style={{ background: bg }}><MapPic t={t} /><div className="px-3 py-2 pr-16 text-[14px]"><b className="font-semibold">{C.address}</b><div style={{ color: tc }} className="text-[13px]">{C.city}</div></div></div>}
          {m.kind === 'contact' && (
            <div className="flex items-center gap-2.5 py-1 pr-12">
              <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#72d5fd] to-[#2a9ef1] text-[17px] font-semibold text-white">{m.name[0]}</span>
              <span className="leading-tight"><b className="block text-[15.5px] font-semibold" style={{ color: t.dark ? '#fff' : '#1a7f2b' }}>{m.name}</b><span className="text-[14px] opacity-80">{m.phone}</span></span>
            </div>
          )}
          {m.kind === 'admin-photo' && <CarPhoto v={m.v} className="mb-1.5 block h-[120px] w-full rounded-[10px]" />}
          {m.text && m.kind !== 'location' && (
            <div className="text-[15.5px] leading-[20.5px] [overflow-wrap:anywhere]" style={TG_FONT}>
              <Fmt s={m.text} />
              <span className="inline-block" style={{ width: me ? 56 : 38 }} />
            </div>
          )}
          {time}
          {last && !media && <Tail me={me} color={bg} />}
        </div>
        {m.kb && <InlineKb m={m} t={t} onPress={onPress} />}
      </div>
    </motion.div>
  )
}

function TypingBubble({ t }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.18 }} className="mb-2 flex" style={{ transformOrigin: '0 100%' }}>
      <div className="relative flex h-[34px] items-center gap-[4px] rounded-[17px] rounded-bl-[5px] px-3.5" style={{ background: t.inBg }}>
        {[0, 1, 2].map(i => <motion.span key={i} className="h-[7px] w-[7px] rounded-full" style={{ background: t.inTime }} animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }} />)}
        <Tail me={false} color={t.inBg} />
      </div>
    </motion.div>
  )
}

function Dots() {
  return <span className="inline-flex w-[14px] gap-[2px]">{[0, 1, 2].map(i => <motion.span key={i} className="h-[3px] w-[3px] rounded-full bg-current" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} />)}</span>
}

function Header({ t, typing, admin }) {
  return (
    <div className="relative z-20 flex h-[52px] shrink-0 items-center px-2 backdrop-blur-xl" style={{ background: t.head, borderBottom: `0.5px solid ${t.line}` }}>
      <div className="flex w-[88px] items-center gap-0.5 text-[16.5px]" style={{ color: t.blue }}>
        <svg viewBox="0 0 12 20" width="11" height="19" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2 2 10l8 8" /></svg>
        <span className="ml-1">Чаты</span>
      </div>
      <div className="min-w-0 flex-1 text-center leading-tight" style={TG_FONT}>
        <div className="truncate text-[16.5px] font-semibold" style={{ color: t.title }}>{admin ? 'Записи · ' + (C.short || C.name) : C.name}</div>
        <div className="h-[16px] text-[13px]" style={{ color: typing ? t.blue : t.sub }}>
          {typing ? <span className="inline-flex items-center gap-1"><Dots />печатает</span> : admin ? 'уведомления владельцу' : 'бот'}
        </div>
      </div>
      <div className="flex w-[88px] justify-end pr-1"><Avatar size={37} /></div>
    </div>
  )
}

function BotInfo({ t }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="mx-auto mt-[18%] max-w-[290px] overflow-hidden rounded-[18px] text-center backdrop-blur-md" style={{ background: t.dark ? 'rgba(20,30,40,.7)' : 'rgba(255,255,255,.9)', color: t.text, ...TG_FONT }}>
      <div className="grid h-[120px] place-items-center" style={{ background: `linear-gradient(140deg, ${C.accent}, color-mix(in srgb, ${C.accent} 45%, #1b2a3a))` }}>
        <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white/20 text-[30px] font-bold text-white backdrop-blur">{C.avatarLetter}</div>
      </div>
      <div className="px-4 pb-4 pt-3 text-left">
        <div className="text-[15px] font-semibold">Что умеет этот бот?</div>
        <p className="mt-1 text-[14px] leading-[19px] opacity-85">
          Запись в «{C.short || C.name}» без звонков: {K.info} Напомню о визите за 2 часа, перенос и отмена — в два нажатия.
        </p>
      </div>
    </motion.div>
  )
}

const CMDS = [['/start', 'Перезапустить бота'], ['/book', 'Записаться'], ['/prices', K.svcCmd], ['/address', 'Адрес и часы работы'], ['/my', 'Мои записи'], ['/admin', 'Связаться с администратором']]
function CmdMenu({ t, onPick, onClose }) {
  return (
    <>
      <div className="absolute inset-0 z-30" onClick={onClose} />
      <motion.div initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.18 }}
        className="absolute bottom-[calc(100%+6px)] left-2 right-2 z-40 overflow-hidden rounded-[14px] shadow-2xl" style={{ background: t.sheet, ...TG_FONT }}>
        {CMDS.map(([c, d]) => (
          <button key={c} type="button" onClick={() => onPick(c)} className="flex w-full items-center gap-3 px-3 py-2 text-left" style={{ borderBottom: `0.5px solid ${t.line}` }}>
            <Avatar size={30} /><span className="min-w-0"><b className="block text-[15px] font-semibold" style={{ color: t.text }}>{c}</b><span className="text-[13px]" style={{ color: t.sub }}>{d}</span></span>
          </button>
        ))}
      </motion.div>
    </>
  )
}

function AttachSheet({ t, onPick, onClose }) {
  return (
    <>
      <motion.div className="absolute inset-0 z-30 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 420, damping: 40 }}
        className="absolute inset-x-0 bottom-0 z-40 rounded-t-[16px] px-3 pb-5 pt-2" style={{ background: t.sheet, ...TG_FONT }}>
        <div className="mx-auto mb-2 h-[5px] w-9 rounded-full" style={{ background: t.line }} />
        <div className="mb-2 flex items-center justify-between text-[15px]" style={{ color: t.text }}>
          <button type="button" onClick={onClose} style={{ color: t.blue }}>Отмена</button><b className="font-semibold">Недавние</b><span className="w-14" />
        </div>
        <div className="grid grid-cols-3 gap-1">
          {[0, 1, 2].map(v => <button key={v} type="button" onClick={() => onPick(v)} className="aspect-square overflow-hidden rounded-md active:opacity-80"><CarPhoto v={v} className="h-full w-full" /></button>)}
        </div>
        <p className="mt-2 text-center text-[12px]" style={{ color: t.sub }}>Демо-снимки. В настоящем боте — галерея телефона.</p>
      </motion.div>
    </>
  )
}

function ReplyKb({ rows, t, onPick }) {
  return (
    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }} className="overflow-hidden" style={{ background: t.kbBg }}>
      <div className="grid gap-[6px] p-[6px]">
        {rows.map((row, i) => (
          <div key={i} className="flex gap-[6px]">
            {row.map(b => (
              <button key={b} type="button" onClick={() => onPick(b)} className="h-[42px] min-w-0 flex-1 truncate rounded-[8px] px-2 text-[15px] active:opacity-70"
                style={{ background: t.kbBtn, color: t.kbText, boxShadow: t.dark ? 'none' : '0 1px 0 rgba(0,0,0,.25)', ...TG_FONT }}>{b}</button>
            ))}
          </div>
        ))}
      </div>
    </motion.div>
  )
}

function InputBar({ t, value, setValue, onSend, onMenu, onClip, clipHint, sendHint, kbToggle, onKbToggle, disabled }) {
  const has = value.trim().length > 0
  return (
    <form onSubmit={e => { e.preventDefault(); has && onSend(value) }} className="flex items-end gap-1.5 px-1.5 py-[7px]" style={TG_FONT}>
      <button type="button" onClick={onMenu} disabled={disabled} className="mb-[1px] flex h-[34px] shrink-0 items-center gap-1 rounded-full px-2.5 text-[14.5px] font-semibold text-white" style={{ background: t.blue }}>
        <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M2 4h12M2 8h12M2 12h8" /></svg>Меню
      </button>
      <button type="button" onClick={onClip} disabled={disabled} aria-label="Прикрепить" className="relative mb-[3px] grid h-[30px] w-[30px] shrink-0 place-items-center" style={{ color: clipHint ? t.blue : t.icon }}>
        {clipHint && <motion.span className="absolute inset-0 rounded-full" style={{ background: t.blue }} animate={{ opacity: [0.35, 0], scale: [0.8, 1.6] }} transition={{ duration: 1.3, repeat: Infinity }} />}
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.5 11.5 12.3 19.7a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7L9.9 17.3a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8" /></svg>
      </button>
      <div className="relative flex min-h-[34px] min-w-0 flex-1 items-center rounded-[18px] pl-3 pr-1" style={{ background: t.field, border: `0.5px solid ${t.fieldLine}` }}>
        <input value={value} onChange={e => setValue(e.target.value)} disabled={disabled} placeholder={disabled ? 'Только просмотр' : 'Сообщение'} aria-label="Сообщение"
          className="h-[34px] min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-[color:var(--ph)]" style={{ color: t.text, '--ph': t.ph }} />
        {kbToggle && <button type="button" onClick={onKbToggle} aria-label="Клавиатура бота" className="grid h-[28px] w-[28px] place-items-center" style={{ color: t.icon }}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="6" width="18" height="12" rx="2.5" /><path d="M7 10h1M11 10h1M15 10h1M8 14h8" strokeLinecap="round" /></svg>
        </button>}
      </div>
      <AnimatePresence mode="popLayout" initial={false}>
        {has ? (
          <motion.button key="send" type="submit" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} aria-label="Отправить" className="relative mb-[1px] grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full text-white" style={{ background: t.blue }}>
            {sendHint && <motion.span className="absolute inset-0 rounded-full" style={{ background: t.blue }} animate={{ opacity: [0.5, 0], scale: [1, 1.7] }} transition={{ duration: 1.2, repeat: Infinity }} />}
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="relative"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
          </motion.button>
        ) : (
          <motion.span key="mic" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} className="mb-[3px] grid h-[30px] w-[30px] shrink-0 place-items-center" style={{ color: t.icon }}>
            <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" /></svg>
          </motion.span>
        )}
      </AnimatePresence>
    </form>
  )
}

/* group helper: is m the last of a same-sender run */
const isLast = (list, i) => { const n = list[i + 1]; return !n || n.kind === 'pill' || n.me !== list[i].me }

function ChatScroll({ t, msgs, typing, onPress, empty, compact }) {
  const ref = useRef(null)
  useEffect(() => { const el = ref.current; if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }) }, [msgs, typing])
  return (
    <div ref={ref} className={'relative flex-1 overflow-y-auto overscroll-contain ' + (compact ? 'px-2 py-2' : 'px-[9px] pb-2 pt-2')} style={{ scrollbarWidth: 'none' }}>
      <div className="flex min-h-full flex-col justify-end">
        {empty}
        {msgs.map((m, i) => <Bubble key={m.id} m={m} t={t} last={isLast(msgs, i)} onPress={onPress} />)}
        <AnimatePresence>{typing && <TypingBubble key="typing" t={t} />}</AnimatePresence>
      </div>
    </div>
  )
}

function Wall({ t, children, className = '' }) {
  return (
    <div className={'relative flex min-h-0 flex-col overflow-hidden ' + className} style={{ background: t.wall }}>
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: t.pat, backgroundSize: '220px' }} />
      <div className="relative flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  )
}

function PushBanner({ n, onOpen }) {
  return (
    <motion.button type="button" onClick={onOpen} initial={{ y: -120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -120, opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      className="absolute inset-x-2 top-2 z-50 flex items-start gap-2.5 rounded-[20px] bg-[rgba(245,245,247,.86)] p-3 text-left text-black shadow-[0_10px_40px_rgba(0,0,0,.35)] backdrop-blur-xl" style={TG_FONT}>
      <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-[#2aabee] text-white"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.6-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2 1.8 11.7c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3Z" /></svg></span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="flex justify-between text-[14px]"><b className="font-semibold">Телефон владельца</b><span className="text-[12.5px] text-black/45">сейчас</span></span>
        <span className="mt-0.5 block text-[14px]">{n.push}</span>
        <span className="mt-1 block text-[12px] font-medium text-[#2a7fd4]">Нажмите — открыть чат администратора</span>
      </span>
    </motion.button>
  )
}

/* ============================================================
   Bot engine (scripted)
   ============================================================ */
let uid = 0
const MENU_ROWS = AUTO
  ? [['📅 Записаться', '📷 Фото-заявка'], ['🔧 Услуги', '📍 Адрес и часы'], ['💬 Администратор', '🗂 Мои записи']]
  : [['📅 Записаться', C.masters?.length ? '⚡ Кто свободен' : '⚡ Ближайшее время'], [K.svcBtn, '📍 Адрес и часы'], ['💬 Администратор', '🗂 Мои записи']]
const CONTACT_ROWS = [['📱 Отправить мой номер']]

function useBot() {
  const [msgs, setMsgs] = useState([])
  const [admin, setAdmin] = useState([])
  const [typing, setTyping] = useState(false)
  const [rk, setRk] = useState(null)
  const [rkOpen, setRkOpen] = useState(true)
  const [input, setInput] = useState('')
  const [expect, setExpectS] = useState(null)
  const [started, setStarted] = useState(false)
  const [banner, setBanner] = useState(null)
  const [bookings, setBookingsS] = useState([])
  const run = useRef(0), busy = useRef(false), bk = useRef({}), books = useRef([]), exp = useRef(null)
  const setExpect = v => { exp.current = v; setExpectS(v) }
  const setBookings = f => { books.current = typeof f === 'function' ? f(books.current) : f; setBookingsS(books.current) }

  const push = m => setMsgs(l => [...l, { id: ++uid, time: hhmm(), ...m }])
  const patch = (id, p) => setMsgs(l => l.map(m => m.id === id ? { ...m, ...p } : m))
  const markRead = () => setMsgs(l => l.some(m => m.me && !m.read) ? l.map(m => m.me ? { ...m, read: true } : m) : l)
  const userSay = (text, extra) => push({ me: true, text, read: false, ...extra })
  const say = async (...items) => {
    const my = run.current
    busy.current = true
    for (const it of items) {
      await sleep(260)
      if (run.current !== my) return
      markRead(); setTyping(true)
      await sleep(it.wait ?? Math.min(1150, 420 + String(it.text || '').length * 4))
      if (run.current !== my) return
      setTyping(false); push({ me: false, ...it })
    }
    busy.current = false
  }
  const notify = (m, push) => {
    setTimeout(() => {
      setAdmin(l => [...l, { id: ++uid, time: hhmm(), me: false, ...m }])
      setBanner({ push, k: uid })
    }, 900)
  }

  /* --- screens --- */
  const mainMenu = () => say({ text: 'Чем помочь? Кнопки меню — внизу 👇', kb: [[{ t: '📅 Записаться', cb: 'book' }]], sticky: true })
  const start = async () => {
    setStarted(true)
    userSay('/start')
    push({ kind: 'pill', text: 'Демо: запись никуда не отправляется' })
    await say({ text: `👋 ${C.greeting}\n\n📍 **${C.address}**, ${C.city}\n🕘 ${C.hours}`, kb: [[{ t: '📅 Записаться', cb: 'book' }], [{ t: C.masters?.length ? '⚡ Кто свободен сегодня' : '⚡ Ближайшее свободное время', cb: 'free' }], ...(C.quick || []).map((q, i) => [{ t: q.t, cb: 'q:' + i }]), [{ t: K.svcBtn, cb: 'prices' }, { t: '📍 Как добраться', cb: 'addr' }]], sticky: true })
    setRk(MENU_ROWS); setRkOpen(true)
  }
  const quickRows = () => (C.quick || []).map((q, i) => [{ t: q.t, cb: 'q:' + i }])
  const freeRow = () => [{ t: C.masters?.length ? '⚡ Кто свободен сегодня' : '⚡ Ближайшее свободное время', cb: 'free' }]
  /* категории с исходными индексами; у груминга — только для выбранного питомца */
  const catKb = () => chunk(C.services.map((s, i) => [s, i]).filter(([s]) => !PET || !s.pet || !bk.current.pet || s.pet === bk.current.pet).map(([s, i]) => ({ t: s.cat, cb: 'cat:' + i })), 2)
  const book = (intro = 'Выберите направление:') => {
    bk.current = {}; setExpect(null)
    if (PET) return askPet()
    return say({ text: `📅 **Запись**\n${intro}`, kb: [...(C.problem ? [[{ t: '🩺 Описать проблему', cb: 'pr' }]] : []), ...catKb(), ...quickRows(), freeRow()] })
  }
  const askPet = () => say({ text: '📅 **Запись**\nКого записываем?', kb: [[{ t: '🐕 Собака', cb: 'pet:dog' }, { t: '🐈 Кошка', cb: 'pet:cat' }], ...quickRows(), freeRow()] })
  const askBreed = () => {
    setExpect('breed'); setInput('Шпиц, 2 года')
    return say({ text: '🐕 **Какая порода?** Напишите сообщением (можно с возрастом) — грумер заранее поймёт объём работы.\n\nИли выберите размер:', kb: [[{ t: 'Маленькая', cb: 'br:маленькая' }, { t: 'Средняя', cb: 'br:средняя' }, { t: 'Крупная', cb: 'br:крупная' }]] })
  }
  const cat = i => {
    const s = C.services[i]; bk.current.cat = i
    const lines = s.items.map(it => `• ${it.n} — ${priceOf(it)}${it.dur ? ' · ' + it.dur : ''}`).join('\n')
    return say({ text: `**${s.cat}**\n${lines}${PET ? '\n\n💡 Цена зависит от породы — подтвердит мастер.' : ''}\n\n${STUDIO ? 'Какой зал бронируем?' : 'Какую услугу выбрать?'}`, kb: [...s.items.map((it, j) => [{ t: it.n, cb: `svc:${i}:${j}` }]), [{ t: '‹ Назад', cb: PET ? 'cats' : 'book' }]] })
  }
  const askDate = (text = 'Выберите день — показываю ближайшую неделю. ✕ — нет свободного времени.') => say({ text: `🗓 ${text}`, kb: calendarRows(bk.current.len, bk.current.master || '') })
  const svc = (i, j) => { bk.current.cat = i; bk.current.item = j; return setSvc(C.services[i].items[j].n) }
  const setSvc = name => { bk.current.svc = name; return next() }
  /* следующий незаполненный шаг записи — общий для всех ниш */
  const next = () => {
    const b = bk.current, s = C.services[b.cat], it = s?.items[b.item]
    if (PET && !b.pet) return askPet()
    if (PET && b.pet === 'dog' && !b.breed) return askBreed()
    if (!b.svc) return say({ text: PET ? `${b.pet === 'cat' ? '🐈' : '🐕'} Что делаем?` : 'Какую услугу?', kb: catKb() })
    if (AUTO && !b.car && !b.problem) {
      setExpect('car'); setInput('Volkswagen Passat B6, 2008')
      return say({ text: `🔧 ${b.svc} — записал.\n\nНапишите **марку и модель** авто (и год, если знаете) — мастер подготовится заранее.` })
    }
    if (it?.level && !b.level) return say({ text: '🎯 Какой у вас опыт тренировок? Тренер заранее подберёт нагрузку.', kb: [[{ t: '🌱 Новичок', cb: 'lv:Новичок' }, { t: '💪 Уже занимаюсь', cb: 'lv:Уже занимаюсь' }]] })
    if (STUDIO && !b.len && it?.fixed) b.len = it.fixed * 60
    if (STUDIO && !b.len) return say({ text: `⏳ **${b.svc}** — на сколько бронируем?${it?.price ? `\nОпубликованная цена: ${it.price}${it.dur ? ' / ' + it.dur : ''}. Стоимость другой длительности подтвердит администратор.` : ''}`, kb: chunk([60, 90, 120, 180, 240].map(m => ({ t: fmtLen(m), cb: 'ln:' + m })), 5) })
    const ms = s?.masters ?? C.masters
    if (ms?.length && b.master === undefined) return say({ text: K.whoAsk, kb: [...chunk(ms.map(n => ({ t: n, cb: 'm:' + n })), 2), [{ t: K.anyWho, cb: 'm:*' }]] })
    if (b.date && b.time) return !b.len || slotsLen(b.date, '', b.len).includes(b.time) ? time(b.time) : date(b.date, `С ${b.time} бронь на ${fmtLen(b.len)} не помещается. `)
    return askDate()
  }
  const freeNow = () => {
    bk.current = {}; setExpect(null)
    const today = new Date(); let day = null
    for (let i = 0; i < 7 && !day; i++) { const d = new Date(today); d.setDate(d.getDate() + i); if (slotsFor(iso(d)).length) day = iso(d) }
    if (!day) return askDate()
    const when = day === iso(today) ? 'сегодня' : fmtD(day)
    if (C.masters?.length) {
      const rows = C.masters.map(n => slotsFor(day, n).slice(0, 3).map(x => ({ t: `${n} · ${x}`, cb: `fm:${n}|${day}|${x}` }))).filter(r => r.length)
      if (!rows.length) return askDate()
      return say({ text: `⚡ **Кто свободен ${when}**
Ближайшие окна — нажмите, и останется выбрать услугу.

Демо: окна условные.`, kb: [...rows, [{ t: '🗓 Выбрать другой день', cb: 'redate' }]] })
    }
    return say({ text: `⚡ **Ближайшее свободное время — ${when}**
Нажмите на время, и останется выбрать услугу.

Демо: окна условные.`, kb: [...chunk(slotsFor(day).slice(0, 8).map(x => ({ t: x, cb: `fm:|${day}|${x}` })), 4), [{ t: '🗓 Другой день', cb: 'redate' }]] })
  }
  const freePick = v => {
    const [m, d, x] = v.split('|')
    bk.current = { master: m || null, date: d, time: x }
    if (PET) return say({ text: `Держу **${fmtD(d)}, ${x}**${m ? ` · ${K.who.toLowerCase()} ${m}` : ''}.` }).then(askPet)
    return say({ text: `Держу **${fmtD(d)}, ${x}**${m ? ` · ${K.who.toLowerCase()} ${m}` : ''}. ${STUDIO ? 'Какой зал?' : 'Какую услугу?'}`, kb: catKb() })
  }
  const date = (s, pre = '') => {
    bk.current.date = s
    const len = bk.current.len, sl = slotsLen(s, bk.current.master || '', len)
    if (!sl.length) return askDate(pre + (len ? `На этот день нет окна на ${fmtLen(len)}. Выберите другой:` : 'На этот день свободного времени нет. Выберите другой:'))
    return say({ text: `${pre}**${fmtD(s)}** — ${len ? `можно начать (бронь на ${fmtLen(len)})` : 'свободное время'}:\n\nДемо: окна условные. В настоящем боте — ваше реальное расписание.`, kb: [...chunk(sl.map(x => ({ t: x, cb: 't:' + x })), 4), [{ t: '‹ Другой день', cb: 'redate' }]] })
  }
  const time = async x => {
    bk.current.time = x
    if (bk.current.resched) return finishResched()
    setRk(CONTACT_ROWS); setRkOpen(true); setExpect('contact')
    await say({ text: `Почти готово! ⏱ **${fmtD(bk.current.date)}, ${span(bk.current)}**\n\nОставьте номер — нажмите **«📱 Отправить мой номер»** внизу или напишите имя и телефон сообщением. Номер нужен, только чтобы предупредить, если что-то изменится.` })
  }
  const details = b => [
    b.pet && `🐾 ${b.pet === 'cat' ? 'Кошка' : 'Собака'}${b.breed ? ' · ' + b.breed : ''}`,
    b.problem && `🩺 ${b.problem}`, b.photo != null && b.problem && '📷 Фото приложено',
    b.level && `🎯 Опыт: ${b.level}`, b.master && `👤 ${K.who}: ${b.master}`, b.car && `🚗 ${b.car}`,
  ].filter(Boolean)
  const summary = () => {
    const b = bk.current
    return say({ text: `**Проверьте запись**\n${K.ico} ${b.svc}\n${details(b).map(l => l + '\n').join('')}📅 ${fmtD(b.date)}, ${span(b)}${b.len ? ` (${fmtLen(b.len)})` : ''}\n📞 ${b.name}, ${b.phone}\n${b.wish ? `💬 «${b.wish}»\n` : ''}📍 ${C.address}${PET ? '\n\n💡 Цена зависит от породы — подтвердит мастер.' : ''}`, kb: [[{ t: '✅ Подтвердить', cb: 'ok' }, { t: '✏️ Изменить', cb: 'book' }], ...(b.wish ? [] : [[{ t: K.wishBtn, cb: 'wish' }]])] })
  }
  const gotContact = async (name, phone, typed) => {
    bk.current.name = name; bk.current.phone = phone
    setRk(MENU_ROWS); setExpect(null)
    if (!typed) push({ me: true, kind: 'contact', name, phone, read: false })
    await summary()
  }
  const confirm = async () => {
    const b = { ...bk.current, id: ++uid, status: 'active' }
    setBookings(l => [...l, b])
    const washes = books.current.filter(x => x.status === 'active').length
    const L = C.loyalty
    await say(
      { text: `✅ **Вы записаны!**\n${b.svc}${b.master ? ` · ${K.who.toLowerCase()} ${b.master}` : ''}\n📅 **${fmtD(b.date)}, ${span(b)}**\n📍 ${C.address}, ${C.city}${PET ? '\n\n💡 Точную цену по породе подтвердит мастер.' : ''}`, kb: bookingKb(b.id), sticky: true },
      ...(C.prepay ? [{ text: `💳 **Предоплата**\n${C.prepay}`, sticky: true }] : []),
      ...(L ? [{ text: `🎟 **Бонусная карта**\n${'●'.repeat(Math.min(washes, L.n))}${'○'.repeat(Math.max(0, L.n - washes))}  ${Math.min(washes, L.n)}/${L.n}\n${L.text}\n\nДемо: в настоящем боте счётчик ведётся сам — не нужно хранить карточку.`, sticky: true }] : []),
      ...(STUDIO && C.arrival ? [{ text: `🚪 **Как пройти**\n${C.arrival}`, kb: [[{ t: '🗺 Маршрут', url: C.mapUrl }]], sticky: true }] : []),
      ...(FIT && b.level === 'Новичок' && C.onboard ? [{ text: `🌱 **Первое занятие**\n${C.onboard}`, sticky: true }] : []),
      ...(C.pinMaster && b.master ? [{ text: `📌 Ходите по абонементу? Закреплю мастера ${b.master} за вами — следующие визиты бот будет предлагать сначала к этому мастеру.`, kb: [[{ t: `📌 Закрепить: ${b.master}`, cb: 'pin:' + b.id }]] }] : []),
      { text: `🔔 Напомню за 2 часа до ${STUDIO ? 'начала брони' : FIT ? 'занятия' : 'визита'}. Планы поменялись — нажмите «Перенести», это пара секунд.`, kb: [[{ t: '👀 Как выглядит напоминание', cb: 'remind' }]], sticky: true },
      ...(C.appNote ? [{ text: C.appNote, sticky: true }] : []),
      ...(C.bookingUrl ? [{ text: `Расписание ведётся в ${C.bookingName || 'онлайн-записи'} — бот может вести туда же, чтобы для администратора ничего не менялось.`, kb: [[{ t: `Открыть ${C.bookingName || 'онлайн-запись'}`, url: C.bookingUrl }]], sticky: true }] : []),
    )
    const photo = b.photo != null && b.problem
    notify({ ...(photo ? { kind: 'admin-photo', v: b.photo } : {}), text: `🆕 **Новая запись**\n${b.svc}\n${details(b).map(l => l + '\n').join('')}${b.wish ? '💬 «' + b.wish + '»\n' : ''}📅 ${fmtD(b.date)}, ${span(b)}\n👤 ${b.name}, ${b.phone}\nИсточник: Telegram-бот${STUDIO ? '\n⏰ Вам бот напомнит за час до начала брони.' : ''}`, kb: [[{ t: '✅ Подтвердить', cb: 'aok:' + b.id }, { t: '📞 Позвонить', url: 'tel:' + tel(b.phone) }]] },
      `Новая запись: ${b.svc}, ${fmtD(b.date)} в ${b.time}`)
  }
  const bookingKb = id => [[{ t: '🔁 Перенести', cb: 'rs:' + id }, { t: '✖️ Отменить', cb: 'cx:' + id }], [{ t: '📍 Как добраться', url: C.mapUrl }]]
  const findB = id => books.current.find(b => b.id === +id)
  const resched = id => { const b = findB(id); if (!b || b.status !== 'active') return say({ text: 'Эта запись уже неактуальна.' }); bk.current = { ...b, resched: b.id }; return askDate(`Перенос записи «${b.svc}». Выберите новый день:`) }
  const finishResched = async () => {
    const n = bk.current, old = findB(n.resched)
    setBookings(l => l.map(b => b.id === n.resched ? { ...b, date: n.date, time: n.time } : b))
    await say({ text: `🔁 Готово, перенёс.\nБыло: ${fmtD(old.date)}, ${old.time}\nСтало: **${fmtD(n.date)}, ${span(n)}**\n\nНапоминание тоже перенёс.`, kb: bookingKb(n.resched), sticky: true })
    notify({ text: `🔁 **Перенос записи**\n${old.svc} · ${old.name}\nБыло: ${fmtD(old.date)}, ${old.time}\nСтало: ${fmtD(n.date)}, ${n.time}` }, `Перенос: ${old.name} → ${fmtD(n.date)}, ${n.time}`)
    bk.current = {}
  }
  const cancelAsk = id => { const b = findB(id); if (!b || b.status !== 'active') return say({ text: 'Эта запись уже отменена.' }); return say({ text: `Отменить запись «${b.svc}» на ${fmtD(b.date)}, ${b.time}?`, kb: [[{ t: 'Да, отменить', cb: 'cy:' + id }, { t: 'Нет, оставить', cb: 'cn' }]] }) }
  const cancelYes = async id => {
    const b = findB(id)
    setBookings(l => l.map(x => x.id === b.id ? { ...x, status: 'cancelled' } : x))
    await say({ text: 'Запись отменена. Спасибо, что предупредили — время освободилось для других клиентов.', kb: [[{ t: '📅 Записаться на другое время', cb: 'book' }]] })
    notify({ text: `❌ **Отмена записи**\n${b.svc} · ${fmtD(b.date)}, ${b.time}\n👤 ${b.name}, ${b.phone}\nОкно снова свободно для записи.` }, `Отмена: ${b.name}, ${fmtD(b.date)} в ${b.time}`)
  }
  const prices = () => say({ text: `**${K.svcBtn}**\n\n` + C.services.map(s => `**${s.cat}**\n` + s.items.map(it => `• ${it.n} — ${priceOf(it)}${it.dur ? ' / ' + it.dur : ''}`).join('\n')).join('\n\n') + (C.priceNote ? '\n\n' + C.priceNote : '') + (PET ? '\n\n💡 Цена зависит от породы — подтвердит мастер.' : C.services.some(s => s.items.some(i => !i.price)) ? '\n\nТочную стоимость подскажет администратор — она зависит от объёма работы.' : ''), kb: [[{ t: '📅 Записаться', cb: 'book' }]], sticky: true })
  const addr = async () => {
    await say({ kind: 'location', wait: 600 })
    await say({ text: `📍 **${C.address}**, ${C.city}\n🕘 ${C.hours}`, kb: [[{ t: '🗺 Открыть в Яндекс Картах', url: C.mapUrl }], [{ t: '📅 Записаться', cb: 'book' }]], sticky: true })
  }
  const contact = () => {
    const kb = [[{ t: '📞 Позвонить', url: 'tel:' + tel(C.phone) }]]
    if (C.ig) kb[0].push({ t: 'Instagram', url: C.ig })
    if (C.tg) kb.push([{ t: 'Написать в Telegram', url: C.tg }])
    kb.push([{ t: '✍️ Задать вопрос здесь', cb: 'ask' }])
    return say({ text: `💬 **Администратор**\n📞 ${C.phone}\n🕘 ${C.hours}\n\nМожно позвонить или написать вопрос прямо сюда — бот перешлёт его администратору, ответ придёт в этот чат.`, kb, sticky: true })
  }
  const my = async () => {
    const act = books.current.filter(b => b.status === 'active')
    if (!act.length) return say({ text: '🗂 Активных записей пока нет.', kb: [[{ t: '📅 Записаться', cb: 'book' }]] })
    for (const b of act) await say({ text: `🗂 **${b.svc}**${b.master ? ' · ' + b.master : ''}\n📅 ${fmtD(b.date)}, ${span(b)}`, kb: bookingKb(b.id), sticky: true })
  }
  const photo = () => {
    if (!AUTO) return say({ text: 'Фото можно прислать администратору — нажмите «💬 Администратор».' })
    setExpect('photo')
    return say({ text: '📷 **Фото-заявка**\nСфотографируйте повреждение и отправьте сюда — нажмите 📎 внизу. Лучше 2–3 снимка: общий план и крупно.\n\nМастер посмотрит и напишет предварительную оценку в этот чат.' })
  }
  const gotPhoto = async v => {
    push({ me: true, kind: 'photo', v, read: false })
    setExpect('photoNote'); bk.current.photo = v
    setInput('Царапина на заднем бампере, Skoda Octavia')
    await say({ text: 'Фото получил 👍 Коротко опишите, что случилось и какая машина — и всё, заявка уйдёт мастеру.' })
  }
  const remind = async () => {
    const b = [...books.current].reverse().find(x => x.status === 'active')
    if (!b) return
    push({ kind: 'pill', text: `⏩ Перемотали время: ${fmtD(b.date)}, за 2 часа до визита` })
    const [h, mm] = b.time.split(':').map(Number)
    await say({ text: `⏰ **Напоминание**\nСегодня в **${span(b)}** — ${b.svc}${b.master ? `, ${K.who.toLowerCase()} ${b.master}` : ''}.\n📍 ${C.address}${STUDIO && C.arrival ? '\n🚪 ' + C.arrival : ''}\n\nВсё в силе?`, kb: [[{ t: '👍 Буду', cb: 'yes:' + b.id }, { t: '🔁 Перенести', cb: 'rs:' + b.id }], [{ t: '📍 Маршрут', url: C.mapUrl }]], time: hhmm(new Date(2000, 0, 1, h - 2, mm)) })
  }

  const route = key => {
    if (/Записаться|^\/book/.test(key)) return book()
    if (/Услуги|Залы|Занятия|^\/prices/.test(key)) return prices()
    if (/Адрес|^\/address/.test(key)) return addr()
    if (/Администратор|^\/admin/.test(key)) return contact()
    if (/Мои записи|^\/my/.test(key)) return my()
    if (/Фото-заявка/.test(key)) return photo()
    if (/свобод|Ближайшее/i.test(key)) return freeNow()
    if (/^\/start/.test(key)) return say({ text: `👋 ${C.greeting}`, kb: [[{ t: '📅 Записаться', cb: 'book' }]], sticky: true })
    return null
  }

  const act = cb => {
    const [k, a, b2] = cb.split(':')
    switch (k) {
      case 'book': return book()
      case 'prices': return prices()
      case 'addr': return addr()
      case 'cat': return cat(+a)
      case 'svc': return svc(+a, +b2)
      case 'm': bk.current.master = a === '*' ? null : a; return next()
      case 'cats': return next()
      case 'pet': bk.current.pet = a; return next()
      case 'br': if (exp.current !== 'breed') return null; setExpect(null); setInput(''); bk.current.breed = a + ' порода'; return next()
      case 'lv': bk.current.level = a; return next()
      case 'ln': bk.current.len = +a; return next()
      case 'pr': bk.current = {}; setExpect('problem'); setInput('Opel Zafira, 2008: пробуксовывает сцепление, педаль стала мягкой'); return say({ text: '🩺 Опишите, **что беспокоит и какая машина** — одним сообщением. Мастер прочитает до вашего приезда.' })
      case 'nophoto': if (exp.current !== 'problemPhoto') return null; setExpect(null); return next()
      case 'pin': { const b = findB(a); if (!b) return null; notify({ text: `📌 **Мастер закреплён**\n${b.name}: абонемент → ${b.master}` }, `${b.name} закрепил(а) мастера ${b.master}`); return say({ text: `📌 Готово: ваш мастер по абонементу — **${b.master}**. При следующей записи бот сразу покажет свободные окна этого мастера, а администратор видит отметку.` }) }
      case 'redate': return askDate()
      case 'free': return freeNow()
      case 'fm': return freePick(cb.slice(3))
      case 'q': { const q = C.quick[+a]; bk.current = {}; return say({ text: `${q.t.replace(/^\S+\s/, '')} — ${q.note || 'хорошо, подберём время.'}` }).then(() => setSvc(q.svc)) }
      case 'wish': setExpect('wish'); setInput(K.wish); return say({ text: STUDIO ? 'Напишите комментарий к брони — администратор увидит его заранее.' : 'Напишите комментарий — его увидят заранее, ещё до визита.' })
      case 'remind': return remind()
      case 'd': return date(cb.slice(2))
      case 't': return time(cb.slice(2))
      case 'ok': return confirm()
      case 'rs': return resched(a)
      case 'cx': return cancelAsk(a)
      case 'cy': return cancelYes(a)
      case 'cn': return say({ text: 'Оставил как есть 👌 Ждём вас!' })
      case 'ask': setExpect('q'); setInput(K.ask); return say({ text: 'Напишите вопрос одним сообщением — перешлю администратору.' })
      case 'yes': return say({ text: 'Отлично, ждём вас! 🙌' }).then(() => notify({ text: `👍 Клиент подтвердил визит\n${findB(a)?.name}, сегодня в ${findB(a)?.time}` }, `${findB(a)?.name} подтвердил(а) визит`))
      default: return null
    }
  }

  const press = (m, b) => {
    if (b.url) { window.open(b.url, b.url.startsWith('tel:') ? '_self' : '_blank', 'noopener'); return }
    if (!b.cb || busy.current || (m.done && !m.sticky)) return
    if (!m.sticky) patch(m.id, { done: true, picked: b.cb })
    act(b.cb)
  }
  const send = text => {
    if (busy.current) { setTimeout(() => send(text), 350); return }
    text = text.trim(); if (!text) return
    setInput('')
    const e = exp.current
    if (e === 'contact') { userSay(text); const ph = text.match(/\+?[\d\s()-]{7,}/); return gotContact(text.replace(ph?.[0] || '', '').replace(/[,;]/g, '').trim() || DEMO_NAME, ph ? ph[0].trim() : DEMO_PHONE, true) }
    userSay(text)
    if (e === 'car') { bk.current.car = text; setExpect(null); return say({ text: `🚗 ${text} — принял.` }).then(() => bk.current.time ? time(bk.current.time) : askDate()) }
    if (e === 'wish') { bk.current.wish = text; setExpect(null); return summary() }
    if (e === 'breed') { bk.current.breed = text; setExpect(null); return say({ text: `🐾 ${text} — принял.` }).then(next) }
    if (e === 'problem') { bk.current = { svc: 'Диагностика по описанию', problem: text }; setExpect('problemPhoto'); return say({ text: 'Принял 👍 Если можете — пришлите **фото** (📎 внизу): подтёк, ошибка на панели, повреждение. Так мастеру проще заранее оценить объём.', kb: [[{ t: 'Без фото → выбрать время', cb: 'nophoto' }]] }) }
    if (e === 'photoNote') {
      setExpect(null)
      notify({ kind: 'admin-photo', v: bk.current.photo, text: `📷 **Фото-заявка**\n«${text}»\nОтветьте клиенту прямо из этого чата — бот перешлёт.`, kb: [[{ t: '↩️ Ответить', cb: 'noop' }, { t: '📞 Позвонить', url: 'tel:' + tel(DEMO_PHONE) }]] }, `Фото-заявка: «${text.slice(0, 40)}»`)
      return say({ text: '✅ Заявка передана мастеру. Предварительная оценка придёт сюда, в этот чат. Точная стоимость — после осмотра.', kb: [[{ t: '📅 Записаться на осмотр', cb: 'book' }], [{ t: '📞 Позвонить', url: 'tel:' + tel(C.phone) }]], sticky: true })
    }
    if (e === 'q') {
      setExpect(null)
      notify({ text: `❓ **Вопрос от клиента**\n«${text}»\nОтветьте реплаем — бот перешлёт клиенту.` }, `Вопрос: «${text.slice(0, 40)}»`)
      return say({ text: '📨 Передал администратору. Ответ придёт сюда, в этот чат.' })
    }
    if (route(text) === null) return say({ text: 'Я бот записи и лучше всего понимаю кнопки 🙂 Выберите действие в меню ниже или напишите администратору.', kb: [[{ t: '📅 Записаться', cb: 'book' }, { t: '💬 Администратор', cb: 'ask' }]] })
  }
  const pickRk = text => {
    if (busy.current) { setTimeout(() => pickRk(text), 350); return }
    if (text.startsWith('📱')) return gotContact(DEMO_NAME, DEMO_PHONE)
    userSay(text); route(text)
  }
  const pickCmd = c => { if (busy.current) return; userSay(c); route(c) }
  const pickPhoto = v => {
    if (busy.current) return
    if (exp.current === 'problemPhoto') { push({ me: true, kind: 'photo', v, read: false }); bk.current.photo = v; setExpect(null); return say({ text: '📷 Фото приложил к заявке ✅' }).then(next) }
    if (exp.current !== 'photo') { setExpect('photo') } gotPhoto(v)
  }
  const adminPress = (m, b) => {
    if (b.url) { window.open(b.url, '_self'); return }
    if (m.done || !b.cb?.startsWith('aok')) return
    setAdmin(l => l.map(x => x.id === m.id ? { ...x, done: true, picked: b.cb } : x))
    const bb = findB(b.cb.split(':')[1])
    setTimeout(() => setAdmin(l => [...l, { id: ++uid, time: hhmm(), me: false, text: '✅ Подтверждено. Клиент получил уведомление.' }]), 400)
    if (bb) setTimeout(() => push({ me: false, text: `✅ Администратор подтвердил запись: **${fmtD(bb.date)}, ${bb.time}**. До встречи!` }), 900)
  }
  const reset = () => { run.current++; busy.current = false; uid = 0; setMsgs([]); setAdmin([]); setTyping(false); setRk(null); setInput(''); setExpect(null); setStarted(false); setBookings([]); setBanner(null); bk.current = {} }

  return { msgs, admin, typing, rk, rkOpen, setRkOpen, input, setInput, expect, started, banner, setBanner, bookings, start, press, send, pickRk, pickCmd, pickPhoto, adminPress, remind, reset }
}

/* ============================================================
   Layout
   ============================================================ */
function ClientChat({ bot, t, framed }) {
  const [menu, setMenu] = useState(false)
  const [attach, setAttach] = useState(false)
  const [shake, setShake] = useState(0)
  const onClip = () => { if (AUTO) setAttach(true); else setShake(s => s + 1) }
  return (
    <Wall t={t} className="h-full">
      <Header t={t} typing={bot.typing} />
      <ChatScroll t={t} msgs={bot.msgs} typing={bot.typing} onPress={bot.press} empty={!bot.started && <BotInfo t={t} />} />
      <div className="relative z-20 shrink-0 backdrop-blur-xl" style={{ background: t.bar, borderTop: `0.5px solid ${t.line}`, paddingBottom: framed ? 18 : 'env(safe-area-inset-bottom)' }}>
        {!bot.started ? (
          <button type="button" onClick={bot.start} className="relative h-[50px] w-full text-[16px] font-semibold tracking-[0.04em]" style={{ color: t.blue, ...TG_FONT }}>
            <motion.span className="absolute inset-x-[30%] inset-y-2 rounded-full" style={{ background: t.blue }} animate={{ opacity: [0.18, 0, 0.18] }} transition={{ duration: 1.8, repeat: Infinity }} />
            <span className="relative">СТАРТ</span>
          </button>
        ) : (
          <>
            <AnimatePresence>{menu && <CmdMenu t={t} onClose={() => setMenu(false)} onPick={c => { setMenu(false); bot.pickCmd(c) }} />}</AnimatePresence>
            <motion.div key={shake} animate={shake ? { x: [0, -5, 5, -3, 0] } : {}} transition={{ duration: 0.3 }}>
              <InputBar t={t} value={bot.input} setValue={bot.setInput} onSend={bot.send} onMenu={() => setMenu(v => !v)} onClip={onClip}
                clipHint={['photo', 'problemPhoto'].includes(bot.expect)} sendHint={['car', 'photoNote', 'q', 'breed', 'problem', 'wish'].includes(bot.expect)} kbToggle={!!bot.rk} onKbToggle={() => bot.setRkOpen(v => !v)} />
            </motion.div>
            <AnimatePresence initial={false}>{bot.rk && bot.rkOpen && <ReplyKb key={bot.rk[0][0]} rows={bot.rk} t={t} onPick={bot.pickRk} />}</AnimatePresence>
          </>
        )}
      </div>
      <AnimatePresence>{attach && <AttachSheet t={t} onClose={() => setAttach(false)} onPick={v => { setAttach(false); bot.pickPhoto(v) }} />}</AnimatePresence>
    </Wall>
  )
}

function AdminChat({ bot, t, framed }) {
  const empty = !bot.admin.length && (
    <div className="mx-auto mb-auto mt-[22%] max-w-[270px] rounded-[16px] px-4 py-3 text-center text-[14px] leading-[19px] text-white backdrop-blur-md" style={{ background: t.pill, ...TG_FONT }}>
      Сюда бот присылает владельцу каждую новую запись, перенос, отмену и фото-заявку.<br /><b className="font-semibold">Запишитесь в чате клиента</b> — уведомление появится здесь.
    </div>
  )
  return (
    <Wall t={t} className="h-full">
      <Header t={t} admin />
      <ChatScroll t={t} msgs={bot.admin} typing={false} onPress={bot.adminPress} empty={empty} />
      <div className="shrink-0" style={{ background: t.bar, borderTop: `0.5px solid ${t.line}`, paddingBottom: framed ? 18 : 'env(safe-area-inset-bottom)' }}>
        <div className="grid h-[48px] place-items-center text-[13.5px]" style={{ color: t.sub, ...TG_FONT }}>Чат владельца · только уведомления</div>
      </div>
    </Wall>
  )
}

function StatusBar({ dark }) {
  return (
    <div className="absolute inset-x-0 top-0 z-30 flex h-[46px] items-center justify-between px-7 pt-1 text-[15px] font-semibold" style={{ color: dark ? '#fff' : '#000', ...TG_FONT }}>
      <span>9:41</span>
      <span className="flex items-center gap-1.5">
        <svg viewBox="0 0 18 12" width="17" height="11" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
        <svg viewBox="0 0 16 12" width="15" height="11" fill="currentColor"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.2A10 10 0 0 0 8 .5 10 10 0 0 0 .8 3.4L2 4.6a8.4 8.4 0 0 1 6-2.4Zm0 3.4c1.4 0 2.6.5 3.6 1.4l1.2-1.2A6.8 6.8 0 0 0 8 3.9a6.8 6.8 0 0 0-4.8 1.9L4.4 7c1-.9 2.2-1.4 3.6-1.4ZM8 9l2.2-1.1A3.2 3.2 0 0 0 8 7.3c-.8 0-1.6.3-2.2.6Z" /><circle cx="8" cy="10.5" r="1.4" /></svg>
        <span className="relative h-[12px] w-[25px] rounded-[4px] border border-current opacity-90"><span className="absolute inset-[1.5px] right-[5px] rounded-[2px] bg-current" /></span>
      </span>
    </div>
  )
}

function Phone({ t, children }) {
  return (
    <div className="relative h-[min(812px,calc(100svh-96px))] w-[min(380px,calc((100svh-96px)*0.468))] shrink-0 rounded-[56px] bg-[#0a0a0b] p-[11px] shadow-[0_0_0_1.5px_#3a3d42,0_40px_120px_-20px_rgba(0,0,0,.7),inset_0_0_0_1px_#000]">
      <div className="relative h-full overflow-hidden rounded-[46px]" style={{ background: t.head }}>
        <StatusBar dark={t.dark} />
        <div className="absolute left-1/2 top-[10px] z-40 h-[30px] w-[108px] -translate-x-1/2 rounded-full bg-black" />
        <div className="absolute inset-0 flex flex-col pt-[46px]">{children}</div>
        <div className="pointer-events-none absolute bottom-[7px] left-1/2 z-40 h-[5px] w-[130px] -translate-x-1/2 rounded-full" style={{ background: t.dark ? '#fff' : '#000', opacity: 0.85 }} />
      </div>
    </div>
  )
}

const VERBS = ['записывает', 'напоминает', 'переносит', 'присылает вам']
function Kinetic() {
  const [i, setI] = useState(0)
  useEffect(() => { const id = setInterval(() => setI(v => (v + 1) % VERBS.length), 2200); return () => clearInterval(id) }, [])
  return (
    <h1 className={DISPLAY + ' text-[clamp(30px,3.2vw,46px)] font-bold leading-[1.08] tracking-[-0.03em] text-white'}>
      <motion.span className="block" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}>Бот, который</motion.span>
      <span className="relative block h-[1.16em] overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={i} className="absolute left-0 block whitespace-nowrap" style={{ color: C.accent }}
            initial={{ y: '100%', opacity: 0, filter: 'blur(6px)' }} animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }} exit={{ y: '-100%', opacity: 0, filter: 'blur(6px)' }} transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}>
            {VERBS[i]}
          </motion.span>
        </AnimatePresence>
      </span>
      <motion.span className="block" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.12, ease: [0.2, 0, 0, 1] }}>{VERBS[i] === 'присылает вам' ? 'каждую запись' : 'клиентов сам'}</motion.span>
    </h1>
  )
}

const HOW = [
  ['Клиент открывает бота', 'по ссылке или QR-коду из Instagram, с сайта, из карточки на картах.'],
  ['Записывается за минуту', K.how],
  ['Вам приходит уведомление', 'в Telegram: кто, на что, когда и номер. Клиенту — напоминание за 2 часа.'],
  ['Перенос и отмена — кнопкой', 'окно сразу освобождается, а вы узнаёте об этом первым.'],
]
function HowList({ dark = true }) {
  return (
    <ol className="space-y-3.5">
      {HOW.map(([h, p], i) => (
        <motion.li key={h} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.08 }} className="flex gap-3">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[13px] font-bold" style={{ background: C.accent + '26', color: C.accent }}>{i + 1}</span>
          <span className={'text-[15px] leading-[21px] ' + (dark ? 'text-white/65' : 'text-black/65')}><b className={'font-semibold ' + (dark ? 'text-white' : 'text-black')}>{h}</b> — {p}</span>
        </motion.li>
      ))}
    </ol>
  )
}
const Cta = ({ className = '' }) => (
  <a href={ARTEM} target="_blank" rel="noopener" className={'group inline-flex items-center justify-center gap-2 rounded-full bg-[#2aabee] px-6 font-semibold text-white shadow-[0_10px_30px_-8px_rgba(42,171,238,.7)] transition hover:bg-[#1e9ad8] ' + className}>
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.6-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2 1.8 11.7c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3Z" /></svg>
    Хочу такого бота
  </a>
)
function Seg({ value, onChange, badge, light, short }) {
  return (
    <div className={'relative flex rounded-full p-1 text-[13.5px] font-semibold ' + (light ? 'bg-black/5' : 'bg-white/[.07]')}>
      {[['client', short ? 'Клиент' : 'Чат клиента'], ['admin', short ? 'Владелец' : 'Чат владельца']].map(([k, l]) => (
        <button key={k} type="button" onClick={() => onChange(k)} className={'relative z-10 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ' + (value === k ? 'text-black' : light ? 'text-black/60' : 'text-white/70')}>
          {value === k && <motion.span layoutId="seg" className="absolute inset-0 -z-10 rounded-full bg-white shadow" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
          {l}{k === 'admin' && badge > 0 && <span className="grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#e5484d] px-1 text-[11px] text-white">{badge}</span>}
        </button>
      ))}
    </div>
  )
}
function ThemeBtn({ theme, setTheme }) {
  return (
    <button type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Сменить тему" className="grid h-9 w-9 place-items-center rounded-full bg-white/[.08] text-white/80 hover:bg-white/15">
      {theme === 'dark'
        ? <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
        : <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>}
    </button>
  )
}

function OwnerPanel({ bot, t }) {
  return (
    <div className="flex w-[330px] shrink-0 flex-col">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className={DISPLAY + ' text-[17px] font-bold text-white'}>Что получает владелец</h2>
        {bot.admin.length > 0 && <span className="rounded-full bg-[#e5484d] px-2 py-0.5 text-[12px] font-bold text-white">{bot.admin.length}</span>}
      </div>
      <p className="mb-3 text-[13.5px] leading-[19px] text-white/55">Ваш Telegram — уведомления от бота. Кнопки под сообщениями работают.</p>
      <div className="h-[min(560px,calc(100svh-260px))] overflow-hidden rounded-[26px] shadow-[0_0_0_1px_rgba(255,255,255,.08),0_30px_80px_-30px_rgba(0,0,0,.8)]">
        <AdminChat bot={bot} t={t} />
      </div>
    </div>
  )
}

function InfoSheet({ onClose, bot, theme, setTheme }) {
  return (
    <>
      <motion.div className="fixed inset-0 z-[80] bg-black/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 380, damping: 40 }}
        className="fixed inset-x-0 bottom-0 z-[90] max-h-[88svh] overflow-y-auto rounded-t-[24px] bg-[#111a23] px-5 pb-[calc(20px+env(safe-area-inset-bottom))] pt-3">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20" />
        <Kinetic />
        <p className="mb-5 mt-3 text-[14.5px] text-white/60">Демо для «{C.name}». Нажмите «Старт» в чате и пройдите запись — так её увидит ваш клиент.</p>
        <HowList />
        <Cta className="mt-6 h-[52px] w-full text-[16px]" />
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => { bot.reset(); onClose() }} className="h-11 rounded-full bg-white/[.08] text-[14px] font-semibold text-white">Начать заново</button>
          <button type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="h-11 rounded-full bg-white/[.08] text-[14px] font-semibold text-white">{theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}</button>
        </div>
        <p className="mt-4 text-center text-[12px] text-white/40">Демо: запись никуда не отправляется, свободное время условное.</p>
      </motion.div>
    </>
  )
}

function BotRibbon() {
  return (
    <div className="relative z-[70] bg-[#141d27] px-4 py-1.5 text-center text-[12px] font-semibold leading-snug text-white/75">
      Демо-концепт Telegram-бота для «{C.name}» · запись не отправляется ·{' '}<a className="underline underline-offset-2" href={PORTFOLIO} target="_blank" rel="noopener">автор — Артём</a>
    </div>
  )
}

function App() {
  const bot = useBot()
  const [theme, setTheme] = useState(() => Q.get('theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'))
  const [mode, setMode] = useState('client')
  const [seen, setSeen] = useState(0)
  const [info, setInfo] = useState(false)
  const [wide, setWide] = useState(() => matchMedia('(min-width: 1024px)').matches)
  const [xl, setXl] = useState(() => matchMedia('(min-width: 1280px)').matches)
  const t = TH[theme] || TH.dark
  useEffect(() => {
    const a = matchMedia('(min-width: 1024px)'), b = matchMedia('(min-width: 1280px)')
    const f = () => { setWide(a.matches); setXl(b.matches) }
    a.addEventListener('change', f); b.addEventListener('change', f); return () => { a.removeEventListener('change', f); b.removeEventListener('change', f) }
  }, [])
  useEffect(() => { document.title = `Демо Telegram-бота записи — ${C.name}` }, [])
  useEffect(() => { document.querySelector('meta[name=theme-color]')?.setAttribute('content', wide ? '#0b1118' : t.head.startsWith('rgba(248') ? '#f8f8f8' : '#17202a') }, [t, wide])
  useEffect(() => { if (mode === 'admin' || xl) setSeen(bot.admin.length) }, [mode, bot.admin.length, xl])
  useEffect(() => { if (!bot.banner) return; const id = setTimeout(() => bot.setBanner(null), 5000); return () => clearTimeout(id) }, [bot.banner])
  const unread = bot.admin.length - seen
  const hasBooking = bot.bookings.some(b => b.status === 'active')
  const showBanner = bot.banner && mode === 'client' && !xl
  const chat = mode === 'admin' && !xl ? <AdminChat bot={bot} t={t} framed={wide} /> : <ClientChat bot={bot} t={t} framed={wide} />

  return (
    <MotionConfig reducedMotion="user">
      <div className={UI + ' min-h-[100svh] bg-[#0b1118] text-white'}>
        {wide ? (
          <div className="flex min-h-[100svh] flex-col">
            <BotRibbon />
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
              <div className="absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full opacity-30 blur-[120px]" style={{ background: C.accent }} />
              <div className="absolute -right-20 bottom-0 h-[460px] w-[460px] rounded-full bg-[#2aabee] opacity-20 blur-[120px]" />
            </div>
            <main className="relative flex flex-1 items-center justify-center gap-[clamp(28px,4vw,64px)] px-8 py-6">
              <section className="w-[min(420px,34vw)] shrink-0">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/[.07] px-3 py-1.5 text-[12.5px] font-semibold text-white/75">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />Демо · Telegram-бот записи для «{C.short || C.name}»
                </div>
                <Kinetic />
                <p className="mb-6 mt-4 max-w-[380px] text-[15.5px] leading-[23px] text-white/60">Нажмите <b className="text-white">«Старт»</b> в телефоне и пройдите запись так, как её увидит ваш клиент. {xl ? 'Справа — что в этот момент приходит вам.' : 'Переключитесь на «Чат владельца», чтобы увидеть уведомление.'}</p>
                <HowList />
                <div className="mt-7 flex flex-wrap items-center gap-2.5">
                  <Cta className="h-[50px] text-[15.5px]" />
                  <button type="button" onClick={bot.reset} className="h-[50px] rounded-full bg-white/[.07] px-5 text-[14.5px] font-semibold text-white/85 hover:bg-white/[.12]">Начать заново</button>
                  <ThemeBtn theme={theme} setTheme={setTheme} />
                </div>
                <AnimatePresence>{hasBooking && (
                  <motion.button type="button" onClick={bot.remind} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[13.5px] font-semibold text-white/80 hover:bg-white/[.06]">
                    ⏩ Перемотать время — показать напоминание за 2 часа
                  </motion.button>
                )}</AnimatePresence>
                <p className="mt-5 text-[12.5px] text-white/40">Демо: запись никуда не отправляется, свободное время условное. Цены и мастера — только из открытых данных.</p>
              </section>
              <div className="flex flex-col items-center gap-3">
                {!xl && <Seg value={mode} onChange={setMode} badge={unread} />}
                <Phone t={t}>{chat}</Phone>
              </div>
              {xl && <OwnerPanel bot={bot} t={t} />}
            </main>
          </div>
        ) : (
          <div className="flex h-[100dvh] flex-col overflow-hidden">
            <BotRibbon />
            <div className="flex shrink-0 items-center justify-between gap-2 bg-[#0e151d] px-2.5 py-2">
              <Seg value={mode} onChange={setMode} badge={unread} short />
              <div className="flex items-center gap-1.5">
                {hasBooking && <button type="button" onClick={() => { setMode('client'); bot.remind() }} aria-label="Показать напоминание" className="grid h-9 w-9 place-items-center rounded-full bg-white/[.08] text-[15px]">⏩</button>}
                <button type="button" onClick={() => setInfo(true)} className="h-9 rounded-full bg-[#2aabee] px-3.5 text-[13.5px] font-semibold text-white">Хочу бота</button>
              </div>
            </div>
            <div className="relative min-h-0 flex-1">
              {chat}
              <AnimatePresence>{showBanner && <PushBanner key={bot.banner.k} n={bot.banner} onOpen={() => { bot.setBanner(null); setMode('admin') }} />}</AnimatePresence>
            </div>
          </div>
        )}
        <AnimatePresence>{info && <InfoSheet onClose={() => setInfo(false)} bot={bot} theme={theme} setTheme={setTheme} />}</AnimatePresence>
      </div>
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')).render(<App />)
