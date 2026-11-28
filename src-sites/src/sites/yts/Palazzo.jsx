import React, { useRef, useState } from 'react'
import { useLang } from './i18n'
import { T, PALAZZO } from './data'
import { D, S, Display, Eyebrow, Pill, Video, CineStyle, ask } from './cine'
import { useChapter, useScrub, PH, CountTo, DUR, EASE } from './choreo'

/* PALAZZO (V9) — two filmed loops (Volterra rooftops → frescoed rooms), a giant "PALAZZO *Campani*",
   the lead + restoration credit, an espresso chapter with the residences table (data.js m² only),
   the shared extras (no floor assignment) and the technical-archive CTA. DOM + <video> only.
   Motion (choreo): opening film = curtain clip-wipe scrub + title phrase fired mid-wipe; rooms film =
   clip scrub; residences = one timeline where the m² count in apartment order (Ap.1 → Ap.6), total last. */

const ESP = '#2a1a12'
const xl = id => `/portfolio/yts/img/${id}-xl.webp`
const FLOORS = PALAZZO.floors.filter(f => f.units.length).slice().reverse() // attic → ground, as you read a section drawing
const MAX = Math.max(...PALAZZO.floors.flatMap(f => f.units.map(u => u.m2)))

const CARD = 'inset(26% 6% 0% 6% round 18px)', FULL = 'inset(0% 0% 0% 0% round 0px)'

function Opening() {
  const { t, lang } = useLang()
  const enter = useRef(null), frame = useRef(null)
  // curtain: the film rises open from the bottom of the frame as it comes up; the film de-zooms with it
  useScrub(enter, (tl, $) => {
    tl.add($('frame'), { clipPath: [CARD, FULL], duration: 1000, ease: EASE.inOut }, 0)
      .add($('zoom-in'), { scale: [1.16, 1], duration: 1000, ease: 'linear' }, 0)
  }, { enter: 'bottom top', leave: 'top top' })
  useScrub(frame, (tl, $) => {
    tl.add($('copy'), { y: ['0%', '-30%'], duration: 1000, ease: 'linear' }, 0)
      .add($('copy'), { opacity: [1, 0], duration: 800, ease: 'linear' }, 0)
  }, { enter: 'top top', leave: 'top bottom' })
  useChapter(frame, (tl, $) => {
    PH.mask(tl, $('title-char'), 0, { each: 34, dur: DUR.l })
    PH.rise(tl, $('kicker'), 120)
    PH.rise(tl, $('place'), 640)
    PH.rise(tl, $('cta'), 800)
  }, { enter: '40% top', deps: [lang] })
  return (
    <div ref={enter}>
      <div ref={frame} data-ch="frame" className="relative h-[100svh] min-h-[600px] overflow-hidden">
        <div data-ch="zoom-in" className="absolute inset-0 will-change-transform">
          <Video name="volterra" fallback={xl(145)} alt={t({ en: 'The rooftops of Volterra', it: 'I tetti di Volterra' })} className="h-full w-full" pos="50% 60%" />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,10,8,.95)_0%,rgba(11,10,8,.25)_26%,rgba(42,26,18,.25)_60%,rgba(42,26,18,1)_100%)]" />
        <div data-ch="copy" className="relative flex h-full flex-col items-center justify-center px-5 pt-14 text-center">
          <div data-ch="kicker"><Eyebrow center tone="text-[#efe8dc]/85">{t({ en: 'YTS Group · Tuscany', it: 'YTS Group · Toscana' })}</Eyebrow></div>
          <Display center cTone="text-[#f0d79e]" className="mt-5 text-[clamp(62px,19vw,92px)] [text-shadow:0_4px_40px_rgba(0,0,0,.35)] md:text-[clamp(96px,12.5vw,210px)]"
            lines={[['PALAZZO'], [{ i: 'Campani' }]]} />
          <p data-ch="place" className={`${T.sans} mt-5 text-[12px] font-semibold uppercase tracking-[.26em] text-[#efe8dc]/85`}>{t(PALAZZO.place)}</p>
          <div data-ch="cta" className="mt-8">
            <Pill href="#palazzo-homes">{t({ en: 'The six residences', it: 'Le sei residenze' })}</Pill>
          </div>
        </div>
      </div>
    </div>
  )
}

function Rooms() {
  const { t, lang } = useLang()
  const ref = useRef(null)
  useScrub(ref, (tl, $) => {
    tl.add($('rclip'), { clipPath: ['inset(14% 10% 14% 10% round 18px)', 'inset(0% 0% 0% 0% round 14px)'], duration: 450, ease: EASE.inOut }, 0)
      .add($('rpar'), { y: ['-5%', '5%'], scale: [1.12, 1.12], duration: 1000, ease: 'linear' }, 0)
  })
  useChapter(ref, (tl, $) => {
    PH.mask(tl, $('rt-line'), 0, { each: 120 })
    PH.fade(tl, $('rcap'), 400)
  }, { enter: '60% top', deps: [lang] })
  return (
    <div ref={ref} className="relative">
      <div data-ch="rclip" className="relative aspect-[4/5] overflow-hidden rounded-[14px] md:aspect-[21/10]">
        <div data-ch="rpar" className="absolute inset-0 scale-[1.12] will-change-transform">
          <Video name="frescoes" fallback={xl(148)} alt={t({ en: 'A frescoed room in Palazzo Campani', it: 'Una sala affrescata di Palazzo Campani' })} className="h-full w-full" pos="50% 45%" />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/10" />
        <div className="absolute inset-x-5 bottom-5 flex flex-col gap-3 md:inset-x-9 md:bottom-8 md:flex-row md:items-end md:justify-between">
          <p className={`${D} yts-d overflow-hidden pb-[.06em] text-[40px] md:text-[72px]`}><span data-ch="rt-line" className="inline-block">{t({ en: 'THE ROOMS', it: 'LE SALE' })} <span className={`${S} block text-[.5em] normal-case italic text-[#f0d79e] md:inline md:text-[.42em]`}>{t({ en: 'as they were painted', it: 'come furono dipinte' })}</span></span></p>
          <span data-ch="rcap" className="text-[10.5px] font-semibold uppercase tracking-[.2em] text-[#efe8dc]/70">{t({ en: 'Photo · Palazzo Campani', it: 'Foto · Palazzo Campani' })}</span>
        </div>
      </div>
    </div>
  )
}

function UnitRow({ u, f, hover, setHover }) {
  const { t } = useLang()
  const on = hover === u.n
  return (
    <li data-ch="row" data-n={u.n}
      onPointerEnter={() => setHover(u.n)} onPointerLeave={() => setHover(null)}
      className={`grid grid-cols-[52px_1fr_auto] items-center gap-4 border-b border-[#efe8dc]/12 py-4 transition-colors duration-500 md:grid-cols-[80px_1fr_220px_auto] md:gap-8 md:py-5 ${on ? 'bg-[#efe8dc]/[.04]' : ''}`}>
      <span className={`${D} text-[22px] font-[500] tabular-nums text-[#c3a15e] md:text-[26px]`}>{t({ en: 'AP.', it: 'APP.' })}{u.n}</span>
      <span>
        <span className={`${S} block text-[20px] leading-tight md:text-[24px]`}>{t(f.t)}</span>
        {u.r && <span className="mt-0.5 block text-[12.5px] text-[#efe8dc]/55">{t(u.r)}</span>}
      </span>
      <span className="relative hidden h-px bg-[#efe8dc]/12 md:block">
        <span data-ch="bar" data-n={u.n} className="absolute inset-y-[-1px] left-0 block origin-left bg-[#c3a15e]" style={{ width: `${(u.m2 / MAX) * 100}%` }} />
      </span>
      <span className={`${D} yts-d text-right text-[40px] tabular-nums md:text-[56px]`}><span data-ch="m2" data-n={u.n}><CountTo name="m2-n" to={u.m2} /></span><span className={`${S} ml-1 align-[.6em] text-[.34em] normal-case italic text-[#d9bf86]`}>m²</span></span>
    </li>
  )
}

function Table() {
  const { t } = useLang()
  const [hover, setHover] = useState(null)
  return (
    <div>
      <ul className="border-t border-[#efe8dc]/15">
        {FLOORS.map(f => f.units.map(u => <UnitRow key={u.n} u={u} f={f} hover={hover} setHover={setHover} />))}
      </ul>
      <div className="flex items-end justify-between gap-4 pt-6">
        <span data-ch="total-l" className="text-[11px] font-semibold uppercase tracking-[.26em] text-[#efe8dc]/60">{t({ en: 'Six residences · total', it: 'Sei residenze · totale' })}</span>
        <span className={`${D} yts-d text-[64px] tabular-nums text-[#f0d79e] md:text-[96px]`}><CountTo name="total" to={PALAZZO.total} /><span className={`${S} ml-1.5 align-[.6em] text-[.32em] normal-case italic text-[#d9bf86]`}>m²</span></span>
      </div>
    </div>
  )
}

const byN = els => els.slice().sort((a, b) => +a.dataset.n - +b.dataset.n)

export default function Palazzo() {
  const { t, lang } = useLang()
  const lead = useRef(null), homes = useRef(null), table = useRef(null), arch = useRef(null)
  useChapter(lead, (tl, $) => {
    PH.rise(tl, $('lead'), 0, { y: 24, dur: DUR.m })
    PH.rise(tl, $('credit'), 320)
  }, { deps: [lang] })
  // the residences phrase: kicker → title chars → extras → rows (reading order) → bars + m² in apartment
  // order Ap.1…Ap.6 (each count starts as its bar starts) → the total counts last
  useChapter(homes, (tl, $) => {
    PH.rise(tl, $('kicker'), 0)
    PH.mask(tl, $('title-char'), 100, { each: 20 })
    PH.rise(tl, $('label'), 420)
    PH.rise(tl, $('chip'), 480, { each: 40, y: 10, dur: DUR.xs })
  }, { deps: [lang] })
  useChapter(table, (tl, $) => {
    PH.rise(tl, $('row'), 0, { each: 70 })
    PH.line(tl, byN($('bar')), 400, { each: 160, dur: DUR.m })
    PH.count(tl, byN($('m2-n')), 400, { each: 160, dur: DUR.m })
    PH.rise(tl, $('total-l'), '<<+=700')
    PH.count(tl, $('total'), '<<', { dur: DUR.l })
  }, { deps: [lang] })
  useChapter(arch, (tl, $) => {
    PH.draw(tl, $('arch-svg'), 0, { dur: DUR.l })
    PH.rise(tl, $('arch'), 200, { each: 120 })
  }, { deps: [lang] })
  return (
    <section id="palazzo" className={`relative isolate overflow-x-clip text-[#efe8dc] ${T.sans}`} style={{ background: ESP }} aria-label={PALAZZO.name}>
      <CineStyle />
      <Opening />
      <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-12 md:px-10 md:pb-28 md:pt-16">
        <div ref={lead} className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <p data-ch="lead" className={`${S} text-[27px] leading-[1.14] md:text-[38px] lg:col-span-8`}>{t(PALAZZO.lead)}</p>
          <p data-ch="credit" className="max-w-[36ch] border-l border-[#c3a15e]/50 pl-4 text-[13.5px] leading-relaxed text-[#efe8dc]/65 lg:col-span-4">{t(PALAZZO.credit)}</p>
        </div>
        <div className="mt-14 md:mt-20"><Rooms /></div>
        <div id="palazzo-homes" className="mt-16 grid scroll-mt-24 gap-12 md:mt-24 lg:grid-cols-12 lg:gap-12">
          <div ref={homes} className="lg:col-span-4">
            <div data-ch="kicker"><Eyebrow tone="text-[#c3a15e]">{t({ en: 'The residences', it: 'Le residenze' })}</Eyebrow></div>
            <Display cTone="text-[#f0d79e]" className="mt-5 text-[clamp(48px,13vw,64px)] md:text-[clamp(60px,5.4vw,92px)]"
              lines={t({ en: [['SIX HOMES'], [{ c: 'in' }, 'ONE PALAZZO']], it: [['SEI CASE'], [{ c: 'in' }, 'UN PALAZZO']] })} />
            <div className="mt-10">
              <p data-ch="label" className="text-[11px] font-semibold uppercase tracking-[.28em] text-[#c3a15e]">{t({ en: 'Shared in the palazzo', it: 'Spazi del palazzo' })}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {t(PALAZZO.extras).map((x, i) => (
                  <li key={i} data-ch="chip" className="rounded-full border border-[#efe8dc]/20 px-4 py-2 text-[13.5px] text-[#efe8dc]/85">{x}</li>
                ))}
              </ul>
            </div>
          </div>
          <div ref={table} className="lg:col-span-8"><Table /></div>
        </div>
        <div ref={arch} className="relative mt-16 flex flex-col gap-6 rounded-[14px] border border-[#efe8dc]/12 bg-[#0b0a08]/25 p-6 md:mt-20 md:flex-row md:items-center md:justify-between md:p-9">
          <div className="flex items-start gap-5">
            <svg aria-hidden width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="#c3a15e" strokeWidth="1" className="mt-1 shrink-0"><path data-ch="arch-svg" d="M6 10h32v26H6z M6 16h32 M12 22h14 M12 27h20 M12 32h10" /></svg>
            <p data-ch="arch" className={`${S} max-w-[52ch] text-[21px] leading-[1.25] md:text-[25px]`}>{t(PALAZZO.archive)}</p>
          </div>
          <div data-ch="arch" className="shrink-0 self-start md:self-auto"><Pill href="#contact" onClick={() => ask('palazzo')}>{t({ en: 'Request the archive', it: 'Richiedi l’archivio' })}</Pill></div>
        </div>
      </div>
      {/* hand-off into the dark Works chapter: no edge */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[28vh] bg-gradient-to-b from-[#2a1a12]/0 to-[#0b0a08]" />
    </section>
  )
}
