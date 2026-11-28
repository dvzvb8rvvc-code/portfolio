import React, { useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { useLang } from './i18n'
import { T, PERSON, COMPANIES, CLUB, img } from './data'
import { ChapterFlood, SOFT } from './motion'
import { useChapter, PH, CountTo, DUR, EASE as CE, utils } from './choreo'
import { D, Display, CineStyle } from './cine'

/* v3 Founder — pure DOM: portrait with CSS reveal + pointer tilt, timeline, ochre motto band, YTS Group, club line.
   V9 motion (choreo): intro = one timeline (portrait shutter lifts + de-zoom → name chars → kicker → role/body →
   timeline rule → years count up → b/w inset); Group and Club = one timeline each. Pointer tilt stays framer
   (own wrapper, no shared property); the motto band keeps its scroll drift. */
const EASE = [0.16, 1, 0.3, 1]
const pad = n => String(n).padStart(2, '0')

const TIMELINE = [
  { y: '2008', a: 'Politecnico di Milano', b: { en: 'Architecture', it: 'Architettura' } },
  { y: '2010', a: 'Technion', b: { en: 'Project management — Israel Institute of Technology', it: 'Project management — Israel Institute of Technology' } },
  { y: String(PERSON.studioSince), a: 'YTS Architects', b: { en: 'Own studio — Ramat Gan', it: 'Studio proprio — Ramat Gan' } },
]

const GROUP = [
  { k: { en: 'Architecture', it: 'Architettura' }, d: { en: 'Design studio', it: 'Studio di progettazione' }, c: [COMPANIES[0]] },
  { k: { en: 'Holdings', it: 'Holding' }, d: { en: 'Italy', it: 'Italia' }, c: [COMPANIES[1], COMPANIES[2]] },
  { k: { en: 'Project companies', it: 'Società di progetto' }, d: { en: 'Companies of the group', it: 'Società del gruppo' }, c: COMPANIES.slice(3) },
]

function Eyebrow({ children, className = '' }) {
  return <div className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.28em] ${className}`}><span className="h-px w-8 bg-[#c3a15e]" />{children}</div>
}

function Portrait() {
  const { t } = useLang()
  const mx = useMotionValue(0), my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.4 }), sy = useSpring(my, { stiffness: 120, damping: 18, mass: 0.4 })
  const rY = useTransform(sx, v => v * 7), rX = useTransform(sy, v => -v * 6)
  const ix = useTransform(sx, v => v * -18), iy = useTransform(sy, v => v * -14)
  const gx = useTransform(sx, v => `${50 + v * 30}%`)
  const move = e => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const leave = () => { mx.set(0); my.set(0) }
  return (
    <div onPointerMove={move} onPointerLeave={leave} className="relative mx-auto w-full max-w-[520px] [perspective:1100px]">
      <motion.div style={{ rotateX: rX, rotateY: rY }} className="relative [transform-style:preserve-3d]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-[#14120f]">
          <img data-ch="por" src={img(126)} alt={t({ en: 'Yehiel Tsubery, architect', it: 'Yehiel Tsubery, architetto' })} loading="lazy" decoding="async" width="900" height="1125"
            className="yts-grade h-full w-full scale-[1.04] object-cover object-[50%_40%]" />
          {/* ink shutter lifts to reveal (chapter timeline) */}
          <div aria-hidden data-ch="shutter" className="absolute inset-0 origin-top scale-y-0 bg-[#0b0a08]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0a08]/75 via-transparent to-transparent" />
          <motion.div aria-hidden style={{ left: gx }} className="pointer-events-none absolute top-0 h-full w-[60%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(217,191,134,.14),transparent)] mix-blend-screen" />
          <div data-ch="por-cap" className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[11px] font-semibold uppercase tracking-[.2em] text-[#efe8dc]/75">
            <span>Ramat Gan · {t({ en: 'Israel', it: 'Israele' })}</span><span className="tabular-nums">YTS</span>
          </div>
        </div>
        {/* b/w inset floats on its own depth */}
        <motion.div style={{ x: ix, y: iy, z: 60 }} className="absolute -bottom-8 right-2 w-[34%] md:-right-10">
          <div data-ch="por-inset" className="overflow-hidden rounded-[4px] shadow-[0_30px_60px_-20px_rgba(0,0,0,.8)] ring-4 ring-[#0b0a08]">
            <img src={img(1, true)} alt="" loading="lazy" decoding="async" width="480" height="720" className="aspect-[2/3] w-full object-cover grayscale" />
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

function Timeline() {
  const { t } = useLang()
  return (
    <ol className="relative mt-10 grid grid-cols-3 gap-4 pt-7 md:gap-8">
      <span aria-hidden data-ch="tl-rule" className="absolute left-0 right-0 top-0 h-px origin-left bg-[rgba(239,232,220,.16)]" />
      {TIMELINE.map(r => (
        <li key={r.y} data-ch="tl-item" className="relative">
          <span aria-hidden data-ch="tl-dot" className="absolute -top-[31px] left-0 h-[7px] w-[7px] rounded-full bg-[#c3a15e]" />
          <div className={`${D} yts-d text-[38px] tabular-nums text-[#d9bf86] md:text-[56px]`}><CountTo name="year" from={+r.y - 12} to={+r.y} /></div>
          <div className={`${T.serif} mt-2 text-[18px] leading-[1.1] md:text-[22px]`}>{r.a}</div>
          <div className="mt-1 text-[13px] leading-snug text-[#efe8dc]/55">{t(r.b)}</div>
        </li>
      ))}
    </ol>
  )
}

function MottoBand() {
  const { t } = useLang()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const a = useTransform(scrollYProgress, [0, 1], ['2%', '-7%'])
  const b = useTransform(scrollYProgress, [0, 1], ['-2%', '7%'])
  const sp = useSpring(scrollYProgress, SOFT)
  const glow = useTransform(sp, [0.05, 0.4, 0.6, 0.95], [0, 1, 1, 0])
  const wide = useTransform(sp, [0, 0.5, 1], [0.7, 1, 1.15])
  const [w1, ...rest] = t(PERSON.motto).split(' ')
  return (
    <div ref={ref} className="relative overflow-x-clip py-14 text-[#efe8dc] md:py-20">
      <motion.div aria-hidden style={{ opacity: glow, scaleX: wide }} className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_50%,rgba(98,58,24,.95),rgba(58,36,18,.7)_45%,rgba(58,36,18,0)_78%)]" />
      <span aria-hidden className="pointer-events-none absolute inset-x-[12%] top-[18%] h-px bg-gradient-to-r from-transparent via-[#c3a15e]/30 to-transparent" />
      <span aria-hidden className="pointer-events-none absolute inset-x-[12%] bottom-[18%] h-px bg-gradient-to-r from-transparent via-[#c3a15e]/30 to-transparent" />
      <div className="relative flex flex-col items-center justify-center whitespace-nowrap text-[clamp(34px,10.5vw,64px)] leading-[.92] md:flex-row md:gap-[.4em] md:text-[7.2vw] 2xl:text-[112px]">
        <motion.span style={{ x: a }} className={`${D} yts-d text-[1.12em] text-[#efe8dc]/90`}>{w1}</motion.span>
        <motion.span style={{ x: b }} className={`${T.serif} italic text-[#d9bf86]`}>{rest.join(' ')}.</motion.span>
      </div>
      <div className="relative mx-auto mt-3 flex max-w-[1440px] justify-between px-5 text-[11px] font-semibold uppercase tracking-[.28em] text-[#efe8dc]/55 md:px-10">
        <span>{t({ en: 'The studio motto', it: 'Il motto dello studio' })}</span><span>YTS</span>
      </div>
    </div>
  )
}

function Group() {
  const { t, lang } = useLang()
  const ref = useRef(null)
  useChapter(ref, (tl, $) => {
    PH.rise(tl, $('g-kicker'), 0)
    PH.mask(tl, $('title-char'), 80, { each: 18 })
    PH.rise(tl, $('g-body'), 420)
    PH.rise(tl, $('g-card'), 300, { each: 100, y: 24 })
    PH.count(tl, $('count'), 500, { each: 100, dur: DUR.m })
    PH.rise(tl, $('g-co'), 560, { each: 40, y: 10, dur: DUR.s })
  }, { deps: [lang] })
  return (
    <div ref={ref} className="mx-auto max-w-[1440px] px-5 pt-20 md:px-10 md:pt-24">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div data-ch="g-kicker"><Eyebrow className="text-[#c3a15e]">YTS Group</Eyebrow></div>
          <Display as="h3" className="mt-4 text-[48px] md:text-[64px]" lines={t({ en: [['ONE STUDIO,'], [{ c: 'and' }, 'EIGHT COMPANIES']], it: [['UNO STUDIO,'], [{ c: 'e' }, 'OTTO SOCIETÀ']] })} />
          <p data-ch="g-body" className="mt-4 max-w-[34ch] text-[14px] leading-relaxed text-[#efe8dc]/60">{t({ en: 'Design in Israel, development in Italy — carried by the companies of YTS Group.', it: 'Progettazione in Israele, sviluppo in Italia — attraverso le società di YTS Group.' })}</p>
        </div>
        <div className="grid gap-px overflow-hidden rounded-[6px] bg-[rgba(239,232,220,.12)] sm:grid-cols-3 lg:col-span-8">
          {GROUP.map((g, i) => (
            <div key={i} data-ch="g-card" className="bg-[#14120f] p-6 md:p-7">
              <div className="flex items-baseline justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[.26em] text-[#d9bf86]">{t(g.k)}</span>
                <CountTo to={g.c.length} pad={2} className="text-[11px] text-[#efe8dc]/35" />
              </div>
              <div className="mt-1 text-[12px] text-[#efe8dc]/45">{t(g.d)}</div>
              <ul className="mt-5 space-y-2.5">
                {g.c.map(c => (
                  <li key={c} data-ch="g-co" className={`${T.serif} group flex items-baseline gap-2 text-[20px] leading-[1.1] md:text-[22px]`}>
                    <span className="h-px w-3 shrink-0 translate-y-[-5px] bg-[rgba(239,232,220,.3)] transition-all duration-500 group-hover:w-6 group-hover:bg-[#c3a15e]" />{c}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Club() {
  const { t, lang } = useLang()
  const ref = useRef(null)
  useChapter(ref, (tl, $) => {
    PH.line(tl, $('c-rule'), 0, { dur: DUR.l })
    PH.rise(tl, $('c-head'), 150, { each: 100 })
    PH.rise(tl, $('c-item'), 450, { each: 80 })
  }, { deps: [lang] })
  const ask = () => window.dispatchEvent(new CustomEvent('yts:interest', { detail: 'club' }))
  return (
    <div ref={ref} id="club" className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10 md:pt-20">
      <div className="relative pt-8">
        <span aria-hidden data-ch="c-rule" className="absolute inset-x-0 top-0 h-px bg-[rgba(239,232,220,.12)]" />
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div data-ch="c-head">
            <Eyebrow className="text-[#c3a15e]">{t({ en: 'Club & events', it: 'Club ed eventi' })}</Eyebrow>
            <p className={`${T.serif} mt-3 max-w-[44ch] text-[24px] leading-[1.15] md:text-[28px]`}>{t(CLUB.lead)}</p>
          </div>
          <a data-ch="c-head" href="#contact" onClick={ask} className="inline-flex h-12 shrink-0 items-center gap-3 self-start rounded-full border border-[#c3a15e]/60 px-6 text-[11px] font-semibold uppercase tracking-[.2em] transition-colors duration-500 hover:bg-[#c3a15e] hover:text-[#0b0a08] lg:self-auto">
            {t({ en: 'Ask about the club', it: 'Informazioni sul club' })}
            <svg width="14" height="14" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 9h13M10 4l5 5-5 5" /></svg>
          </a>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4">
          {CLUB.items.map((it, i) => (
            <li key={i} data-ch="c-item"
              className="group border-l border-[rgba(239,232,220,.12)] pl-4 transition-colors hover:border-[#c3a15e]">
              <div className="text-[11px] tabular-nums text-[#efe8dc]/40">{pad(i + 1)}</div>
              <div className={`${D} yts-d mt-1.5 text-[26px] transition-transform duration-500 group-hover:translate-x-1 md:text-[32px]`}>{t(it.t)}</div>
              <div className="mt-1 text-[11px] font-semibold uppercase tracking-[.18em] text-[#c3a15e]">{t(it.p)}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Founder() {
  const { t, lang } = useLang()
  const intro = useRef(null), pic = useRef(null)
  // ONE phrase: shutter lifts off the portrait (de-zoom under it) → name chars → kicker → role/body →
  // timeline rule draws → dots + years count up in order → caption + b/w inset arrive last
  // (portrait and copy are separate roots: side by side on desktop they fire together; stacked on mobile
  // the copy plays when it arrives instead of off-screen)
  useChapter(pic, (tl, $) => {
    const sh = $('shutter'), por = $('por')
    if (sh.length) { utils.set(sh, { scaleY: 1 }); tl.add(sh, { scaleY: [1, 0], duration: DUR.m + 100, ease: CE.inOut }, 0) }
    if (por.length) { utils.set(por, { scale: 1.18 }); tl.add(por, { scale: [1.18, 1.04], duration: DUR.l + 200, ease: CE.out }, 0) }
    PH.fade(tl, $('por-cap'), 900)
    PH.rise(tl, $('por-inset'), 1000, { y: 30, dur: DUR.m })
  }, { deps: [lang] })
  useChapter(intro, (tl, $) => {
    PH.mask(tl, $('title-char'), 0, { each: 30 })
    PH.rise(tl, $('kicker'), 80, { y: 0 })
    PH.rise(tl, $('lede'), 320, { each: 90 })
    PH.line(tl, $('tl-rule'), 460, { dur: DUR.l })
    PH.rise(tl, $('tl-item'), 520, { each: 110 })
    PH.count(tl, $('year'), 560, { each: 110, dur: DUR.m })
    PH.rise(tl, $('meta'), 800, { each: 90 })
  }, { deps: [lang] })
  return (
    <section id="founder" className={`relative isolate overflow-x-clip bg-[#0b0a08] pb-20 text-[#efe8dc] md:pb-28 ${T.sans}`}>
      <CineStyle />
      <ChapterFlood tint="62,38,20" at="30% 40%" strength={0.85} />
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:gap-10">
        <div ref={pic} className="lg:col-span-5"><Portrait /></div>
        <div ref={intro} className="lg:col-span-6 lg:col-start-7">
          <div data-ch="kicker"><Eyebrow className="text-[#c3a15e]">{t({ en: 'Founder', it: 'Fondatore' })}</Eyebrow></div>
          <Display className="mt-5 text-[21vw] md:text-[9.4vw] 2xl:text-[140px]" lines={[['YEHIEL'], [{ i: 'Tsubery' }]]} />
          <div data-ch="lede" className="mt-4 text-[12px] font-semibold uppercase tracking-[.22em] text-[#efe8dc]/60">{t(PERSON.role)}</div>
          <p data-ch="lede" className="mt-6 max-w-[46ch] text-[16px] leading-relaxed text-[#efe8dc]/75">{t({ en: 'Trained in Milan and at the Technion, he has led his own studio in Ramat Gan since 2012 — commercial, public and residential work — and, through YTS Group, develops residences in Italy.', it: 'Formato a Milano e al Technion, dal 2012 guida il proprio studio a Ramat Gan — progetti commerciali, pubblici e residenziali — e, con YTS Group, sviluppa residenze in Italia.' })}</p>
          <Timeline />
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[rgba(239,232,220,.12)] pt-6">
            <div data-ch="meta">
              <div className="text-[11px] font-semibold uppercase tracking-[.2em] text-[#efe8dc]/45">{t({ en: 'Studio', it: 'Studio' })}</div>
              <div className={`${T.serif} mt-1 text-[22px]`}>Ramat Gan, {t({ en: 'Israel', it: 'Israele' })}</div>
            </div>
            <div data-ch="meta">
              <div className="text-[11px] font-semibold uppercase tracking-[.2em] text-[#efe8dc]/45">{t({ en: 'Works in', it: 'Lavora in' })}</div>
              <div className="mt-2 flex gap-2">
                {PERSON.tech.map(x => <span key={x} className="rounded-full border border-[#c3a15e]/50 px-3 py-1 text-[12px] font-bold tracking-[.12em] text-[#d9bf86]">{x}</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>
      <MottoBand />
      <Group />
      <Club />
    </section>
  )
}
