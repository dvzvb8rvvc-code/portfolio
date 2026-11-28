import React, { useRef } from 'react'
import { useLang } from './i18n'
import { T, COMO, img } from './data'
import { D, S, Display, Eyebrow, Pill, Video, CineStyle, ask } from './cine'
import { useChapter, useScrub, PH, CountTo, DUR, EASE } from './choreo'

/* COMO (V9) — Delta's "THE FIRST PORTUGUESE COFFEE" block: a full-bleed filmed loop of the lake,
   a giant centred condensed title, place line and a pill CTA; then an olive chapter with the facts
   strip, the every-home list and a second film card (the terraces render). DOM + <video> only.
   Motion (choreo only): the film frame clip-wipes open with the scroll (scrub) while the title's
   chars rise as one phrase when the wipe is ~60% open; facts and film card = one timeline each. */

const OLIVE = '#1e2618'
const CARD = 'inset(9% 7% 0% 7% round 22px)', FULL = 'inset(0% 0% 0% 0% round 0px)'

function Hero() {
  const { t, lang } = useLang()
  const enter = useRef(null), frame = useRef(null)
  // curtain: the framed card wipes to full-bleed as it scrolls up to the top; the film de-zooms with it
  useScrub(enter, (tl, $) => {
    tl.add($('frame'), { clipPath: [CARD, FULL], duration: 1000, ease: EASE.inOut }, 0)
      .add($('zoom-in'), { scale: [1.16, 1], duration: 1000, ease: 'linear' }, 0)
  }, { enter: 'bottom top', leave: 'top top' })
  // exit: the copy drifts up and fades, the film pushes in (separate wrappers → no shared property)
  useScrub(frame, (tl, $) => {
    tl.add($('copy'), { y: ['0%', '-22%'], duration: 1000, ease: 'linear' }, 0)
      .add($('copy'), { opacity: [1, 0], duration: 700, ease: 'linear' }, 0)
      .add($('zoom-out'), { scale: [1, 1.12], duration: 1000, ease: 'linear' }, 0)
  }, { enter: 'top top', leave: 'top bottom' })
  // the title phrase, synced to the wipe: fires when the frame top reaches 40% of the viewport
  useChapter(frame, (tl, $) => {
    PH.mask(tl, $('title-char'), 0, { each: 26 })
    PH.rise(tl, $('kicker'), 120)
    PH.rise(tl, $('place'), 520)
    PH.rise(tl, $('cta'), 680)
    PH.fade(tl, $('cap'), 800)
  }, { enter: '40% top', deps: [lang] })
  return (
    <div ref={enter}>
      <div ref={frame} data-ch="frame" className="relative h-[100svh] min-h-[600px] overflow-hidden">
        <div data-ch="zoom-in" className="absolute inset-0 will-change-transform">
          <div data-ch="zoom-out" className="absolute inset-0 will-change-transform">
            <Video name="lake" fallback={img(129)} alt={t({ en: 'Lake Como seen from the hillside above Varenna', it: 'Il Lago di Como visto dalla collina sopra Varenna' })} className="h-full w-full" pos="50% 55%" />
          </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,10,8,.55)_0%,rgba(11,10,8,.12)_34%,rgba(11,10,8,.2)_62%,rgba(30,38,24,.95)_100%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_52%,rgba(0,0,0,.32),transparent_75%)]" />
        <div data-ch="copy" className="relative flex h-full flex-col items-center justify-center px-5 pt-16 text-center">
          <div data-ch="kicker"><Eyebrow center tone="text-[#efe8dc]/85">{t({ en: 'YTS Group · Lake Como', it: 'YTS Group · Lago di Como' })}</Eyebrow></div>
          <Display center className="mt-5 text-[clamp(52px,15vw,76px)] [text-shadow:0_4px_40px_rgba(0,0,0,.35)] md:text-[clamp(84px,10.4vw,176px)]" cTone="text-[#f0d79e]"
            lines={[['IL GIARDINO'], [{ c: 'di' }, 'TEODOLINDA']]} />
          <p data-ch="place" className={`${T.sans} mt-5 text-[12px] font-semibold uppercase tracking-[.26em] text-[#efe8dc]/85`}>{t(COMO.place)}</p>
          <div data-ch="cta" className="mt-8 flex flex-wrap justify-center gap-3">
            <Pill href="#como-facts">{t({ en: 'The residences', it: 'Le residenze' })}</Pill>
          </div>
        </div>
        <span data-ch="cap" className={`${T.sans} absolute bottom-6 left-5 text-[10.5px] font-semibold uppercase tracking-[.22em] text-[#efe8dc]/55 md:left-10`}>{t({ en: 'View from the site · Perledo', it: 'Vista dal cantiere · Perledo' })}</span>
      </div>
    </div>
  )
}

/* '35–95' → two counters joined by the dash; plain numbers count; anything else stays text */
function Value({ v }) {
  const parts = String(v).split('–')
  if (!parts.every(x => /^\d+$/.test(x))) return v
  return parts.map((x, i) => <React.Fragment key={i}>{i ? '–' : ''}<CountTo to={+x} /></React.Fragment>)
}

function Facts() {
  const { t } = useLang()
  return (
    <dl className="grid grid-cols-2 border-t border-[#efe8dc]/15 lg:grid-cols-4">
      {COMO.facts.map((f, i) => (
        <div key={i} data-ch="fact"
          className={`border-b border-[#efe8dc]/15 py-6 pr-4 md:py-9 ${i % 2 ? 'pl-4 md:pl-8' : ''} ${i > 0 ? 'lg:border-l lg:border-[#efe8dc]/15 lg:pl-8' : ''}`}>
          <dd className={`${D} yts-d whitespace-nowrap text-[clamp(44px,12.5vw,60px)] tabular-nums text-[#efe8dc] md:text-[clamp(64px,6vw,96px)]`}>
            <Value v={f.v} />{f.u && <span className={`${S} ml-1.5 align-[.5em] text-[.32em] normal-case italic text-[#d9bf86]`}>{f.u}</span>}
          </dd>
          <dt className="mt-3 text-[13px] leading-snug text-[#efe8dc]/65 md:text-[14px]">{t(f.l)}</dt>
        </div>
      ))}
    </dl>
  )
}

function Every() {
  const { t } = useLang()
  return (
    <div>
      <p data-ch="label" className="text-[11px] font-semibold uppercase tracking-[.28em] text-[#c3a15e]">{t({ en: 'Every home includes', it: 'Ogni casa comprende' })}</p>
      <ul className="mt-4">
        {t(COMO.every).map((x, i) => (
          <li key={i} data-ch="item" className="group flex items-baseline gap-4 border-b border-[#efe8dc]/12 py-3.5">
            <span className="w-6 shrink-0 text-[11px] font-semibold tabular-nums text-[#c3a15e]/80">0{i + 1}</span>
            <span className={`${S} text-[21px] leading-[1.15] transition-transform duration-500 group-hover:translate-x-1 md:text-[24px]`}>{x}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function FilmCard() {
  const { t } = useLang()
  const ref = useRef(null)
  // slow parallax drift inside the wiped frame (own wrapper; the wipe's de-zoom lives on data-ch-in)
  useScrub(ref, (tl, $) => { tl.add($('par'), { y: ['-6%', '6%'], scale: [1.14, 1.14], duration: 1000, ease: 'linear' }, 0) })
  return (
    <figure ref={ref} className="relative">
      <div data-ch="film" className="relative aspect-[4/5] overflow-hidden rounded-[14px] md:aspect-[16/11]">
        <div data-ch-in className="absolute inset-0 will-change-transform">
          <div data-ch="par" className="absolute inset-0 scale-[1.14] will-change-transform">
            <Video name="como" fallback={img(5)} alt={t({ en: 'Render — terraced homes stepping down the hillside', it: 'Render — case a terrazze lungo la collina' })} className="h-full w-full" pos="50% 40%" />
          </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        <figcaption data-ch="filmcap" className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 md:inset-x-7 md:bottom-6">
          <span className={`${D} yts-d text-[34px] md:text-[48px]`}>{t({ en: 'Terraces', it: 'Terrazze' })} <span className={`${S} text-[.5em] normal-case italic text-[#f0d79e]`}>{t({ en: 'facing the lake', it: 'sul lago' })}</span></span>
          <span className="shrink-0 text-[10.5px] font-semibold uppercase tracking-[.2em] text-[#efe8dc]/70">Render</span>
        </figcaption>
      </div>
    </figure>
  )
}

export default function Como() {
  const { t, lang } = useLang()
  const facts = useRef(null), film = useRef(null), list = useRef(null)
  // phrase 1: lead → note → hairlines → numbers count in reading order → fact labels
  useChapter(facts, (tl, $) => {
    PH.rise(tl, $('lead'), 0, { y: 24, dur: DUR.m })
    PH.rise(tl, $('note'), 220)
    PH.rise(tl, $('fact'), 360, { each: 90 })
    PH.count(tl, $('count'), 460, { each: 110 })
  }, { deps: [lang] })
  // phrase 2: film card wipes open → caption; phrase 3: list label → items → model copy → CTA
  useChapter(film, (tl, $) => {
    PH.wipe(tl, $('film'), 0)
    PH.fade(tl, $('filmcap'), 700)
  }, { deps: [lang] })
  // the list column: own phrase (beside the film on desktop, below it on mobile)
  useChapter(list, (tl, $) => {
    PH.rise(tl, $('label'), 160)
    PH.rise(tl, $('item'), 360)
    PH.rise(tl, $('copy2'), 700)
    PH.rise(tl, $('cta2'), 900)
  }, { deps: [lang] })
  return (
    <section id="como" className={`relative isolate overflow-x-clip text-[#efe8dc] ${T.sans}`} style={{ background: OLIVE }} aria-label={COMO.name}>
      <CineStyle />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[30vh] bg-[#0b0a08]" />
      <Hero />
      <div id="como-facts" className="relative mx-auto max-w-[1440px] scroll-mt-20 px-5 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20">
        <div ref={facts}>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <p data-ch="lead" className={`${S} text-[27px] leading-[1.14] md:text-[38px] lg:col-span-8`}>{t(COMO.lead)}</p>
            <p data-ch="note" className="max-w-[40ch] text-[14.5px] leading-relaxed text-[#efe8dc]/65 lg:col-span-4">{t(COMO.views)}</p>
          </div>
          <div className="mt-10 md:mt-14"><Facts /></div>
        </div>
        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-12">
          <div ref={film} className="lg:col-span-7"><FilmCard /></div>
          <div ref={list} className="flex flex-col justify-between gap-10 lg:col-span-5">
            <Every />
            <div>
              <div data-ch="copy2">
                <p className="max-w-[44ch] text-[14.5px] leading-relaxed text-[#efe8dc]/65">{t(COMO.model)}</p>
                <p className="mt-3 max-w-[44ch] text-[13px] leading-relaxed text-[#efe8dc]/50">{t(COMO.phasesNote)}</p>
              </div>
              <div data-ch="cta2" className="mt-6"><Pill href="#contact" onClick={() => ask('como')}>{t({ en: 'Ask about a home', it: 'Chiedi di una casa' })}</Pill></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
