import React, { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useIsMobile } from '../../lib/kit'
import { useChapter, useScrub, SplitMask, PH, DUR, EASE, STAGGER, utils, isReduced } from './choreo'
import { useLang } from './i18n'
import { T, PERSON } from './data'

/* HERO v8 — "like deltacafes.com": one full-bleed filmed loop, a giant condensed name bottom-left,
   a two-part pill CTA and a row of three numbered teasers. Pure DOM, no WebGL.
   Shared bits exported for other sections: DISPLAY (font class), Clip (lazy video w/ still fallback), Pill. */

export const DISPLAY = "font-['Oswald',sans-serif]"

/* ---------- Clip: autoplay muted loop video with a still fallback ----------
   /portfolio/yts/video/<name>-1080.mp4 (desktop) · -720.mp4 (≤768px) · <name>.jpg poster.
   The still (`still`) is always underneath with a slow CSS push-in; the video fades in only once it is
   actually playing, so a missing file simply leaves the still. Plays only while on screen. */
const V = '/portfolio/yts/video/'
export function Clip({ name, still, pos = '50% 50%', className = '', eager = false, push = true }) {
  const box = useRef(null), vid = useRef(null)
  const reduce = useReducedMotion()
  const [src, setSrc] = useState(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (reduce) return
    const el = box.current
    const pick = () => setSrc(`${V}${name}-${window.innerWidth <= 768 ? 720 : 1080}.mp4`)
    if (eager) { pick(); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { pick(); io.disconnect() } }, { rootMargin: '60% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [name, reduce, eager])
  useEffect(() => {
    const v = vid.current, el = box.current
    if (!v || !src) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() }, { threshold: 0.01 })
    io.observe(el)
    return () => io.disconnect()
  }, [src])
  return (
    <div ref={box} aria-hidden className={`absolute inset-0 overflow-hidden ${className}`}>
      <img src={still} alt="" decoding="async" fetchpriority={eager ? 'high' : undefined} loading={eager ? 'eager' : 'lazy'} draggable={false}
        className={`yts-grade absolute inset-0 h-full w-full select-none object-cover ${push && !reduce ? 'yts-push' : ''}`} style={{ objectPosition: pos }} />
      {src && (
        <video ref={vid} key={src} src={src} poster={`${V}${name}.jpg`} muted playsInline loop autoPlay preload="metadata" disablePictureInPicture
          onPlaying={() => setOn(true)} onError={() => setOn(false)}
          className="yts-grade absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms]" style={{ opacity: on ? 1 : 0, objectPosition: pos }} />
      )}
    </div>
  )
}

/* Delta's two-part pill: a light label capsule + a separate dark circle with an arrow */
export function Pill({ href, children, dark = false, className = '' }) {
  return (
    <a href={href} className={`${T.sans} group inline-flex h-12 items-center ${className}`}>
      <span className={`inline-flex h-full items-center rounded-full px-6 text-[13.5px] font-medium tracking-[.01em] transition-colors duration-500 ${dark ? 'bg-[#2a1a12] text-[#efe0cc] group-hover:bg-[#3a2418]' : 'bg-[#efe0cc] text-[#2a1a12] group-hover:bg-white'}`}>{children}</span>
      <span className={`grid h-12 w-12 place-items-center rounded-full transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-1 ${dark ? 'bg-[#efe0cc] text-[#2a1a12]' : 'bg-[#4a2f22] text-[#efe0cc]'}`}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M1 7h12M8 2l5 5-5 5" /></svg>
      </span>
    </a>
  )
}

const S = {
  kick: { en: 'Architecture & development · Israel — Italy', it: 'Architettura e sviluppo · Israele — Italia' },
  kickM: { en: 'Architects · Israel — Italy', it: 'Architetti · Israele — Italia' },
  lead: { en: 'Commercial, public and residential architecture — and residences on Lake Como and in Volterra.', it: 'Architettura commerciale, pubblica e residenziale — e residenze sul Lago di Como e a Volterra.' },
  cta: { en: 'Explore residences', it: 'Scopri le residenze' },
  film: { en: 'Il Giardino di Teodolinda · Lake Como', it: 'Il Giardino di Teodolinda · Lago di Como' },
}

const TEASE = [
  { href: '#como', id: 5, pos: '50% 60%', t: { en: ['Il Giardino di Teodolinda,', 'Lake Como.'], it: ['Il Giardino di Teodolinda,', 'Lago di Como.'] } },
  { href: '#palazzo', id: 145, pos: '50% 50%', t: { en: ['Palazzo Campani,', 'Volterra.'], it: ['Palazzo Campani,', 'Volterra.'] } },
  { href: '#works', id: 40, pos: '50% 40%', t: { en: ['Selected works,', 'Israel — Italy.'], it: ['Progetti scelti,', 'Israele — Italia.'] } },
]

function Teaser({ x, i }) {
  const { t } = useLang()
  const [a, b] = t(x.t)
  return (
    <a href={x.href} data-ch="tease" className={`${T.sans} group relative flex min-w-[232px] shrink-0 snap-start items-start gap-3.5 pt-4 md:min-w-0 md:flex-1`}>
      <span data-ch="tease-rule" aria-hidden className="absolute inset-x-0 top-0 h-px bg-[#efe0cc]/30" />
      <span className="relative block h-[58px] w-[92px] shrink-0 overflow-hidden rounded-[3px] bg-[#1a120d] md:h-[62px] md:w-[102px]">
        <img src={`/portfolio/yts/img/${x.id}-s.webp`} alt="" loading="lazy" decoding="async" className="yts-grade h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110" style={{ objectPosition: x.pos }} />
      </span>
      <span className="block text-[13px] leading-[1.3] text-[#efe0cc]/90">
        <span className="mb-2.5 block text-[11px] tabular-nums tracking-[.12em] text-[#efe0cc]/60">0{i + 1}</span>
        <span className="block transition-colors group-hover:text-white">{a}</span>
        <span className="block text-[#efe0cc]/65">{b}</span>
      </span>
    </a>
  )
}

/* HERO choreography (V9, one anime timeline + one scroll scrub):
   load  → the film opens from a framed card to full-bleed (clip-path, inner de-zoom) · name chars rise in
           their masks while the frame is still settling · kicker, lead + pill, teasers, nav follow on one beat.
   scroll → the film recedes back into a rounded card over the espresso Story chapter, text lifts away. */
// wait for the display font + the hero still to be decoded (cap 1.6 s) so the opening runs on quiet frames
const heroReady = root => Promise.race([
  Promise.all([document.fonts?.ready, root.querySelector('img')?.decode?.()].map(p => Promise.resolve(p).catch(() => {}))),
  new Promise(r => setTimeout(r, 1600)),
])
export default function Hero() {
  const { t, lang } = useLang()
  const ref = useRef(null)
  const mob = useIsMobile()

  useChapter(ref, (tl, $) => {
    const card = mob ? 'inset(16% 5% 34% 5% round 14px)' : 'inset(13% 8% 22% 8% round 20px)'
    utils.set($('frame'), { clipPath: card }); utils.set($('frame-in'), { scale: 1.22 })
    tl.add($('frame'), { clipPath: [card, 'inset(0% 0% 0% 0% round 0px)'], duration: DUR.l, ease: EASE.inOut }, 150)
      .add($('frame-in'), { scale: [1.22, 1], duration: DUR.l + DUR.s, ease: EASE.out }, '<<')
    PH.fade(tl, $('veil'), 550, { dur: DUR.m })
    PH.mask(tl, $('title-char'), 750, { each: 34, dur: DUR.m + 200 })
    PH.line(tl, $('kick-line'), 1050, { dur: DUR.s })
    PH.rise(tl, $('kick'), 1100, { dur: DUR.s })
    PH.rise(tl, $('lead'), 1250, { each: 110 })
    PH.line(tl, $('tease-rule'), 1450, { each: STAGGER * 1.5 })
    PH.rise(tl, $('tease'), 1500, { each: STAGGER * 1.5, y: 12 })
    PH.fade(tl, [document.querySelector('#top > header')].filter(Boolean), 1300, { dur: DUR.m })
    // signal for heavy work (WebGL precompile etc.) to start after the opening, not during it
    tl.call(() => { window.__ytsIntro = true; window.dispatchEvent(new Event('yts:intro')) }, tl.duration)
  }, { deps: [mob], ready: heroReady })

  useEffect(() => { if (isReduced()) { window.__ytsIntro = true; window.dispatchEvent(new Event('yts:intro')) } }, [])

  useScrub(ref, (tl, $) => {
    tl.add($('recede'), { clipPath: ['inset(0% 0% 0% 0% round 0px)', mob ? 'inset(4% 4% 10% 4% round 18px)' : 'inset(6% 5% 12% 5% round 28px)'], ease: EASE.inOut }, 0)
      .add($('drift'), { y: ['0%', '10%'], scale: [1, 1.06] }, 0)
      .add($('hero-text'), { y: [0, -90], opacity: [1, 0], ease: 'inQuad' }, 0)
  }, { enter: 'top top', leave: 'top bottom', deps: [mob] })

  return (
    <section id="hero" ref={ref} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-[#1e130d]">
      <div data-ch="recede" className="absolute inset-0 overflow-hidden will-change-[clip-path]">
        <div data-ch="frame" className="absolute inset-0 overflow-hidden">
          <div data-ch="drift" className="absolute inset-0 will-change-transform">
            <div data-ch="frame-in" className="absolute inset-0 will-change-transform">
              <Clip name="como" still="/portfolio/yts/img/5-xl.webp" pos="50% 58%" eager />
            </div>
          </div>
          {/* Delta-like warm grade: soft vignette + top shade for the nav */}
          <div data-ch="veil" className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_30%,transparent_30%,rgba(26,14,8,.55)_100%)]" />
            <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/55 to-transparent" />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent max-md:hidden" />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-[#1e130d] via-[#1e130d]/65 to-transparent md:h-[64%]" />
          </div>
        </div>
      </div>

      <div data-ch="hero-text" className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto max-w-[1440px] px-5 pb-[max(22px,calc(env(safe-area-inset-bottom)+14px))] md:px-10 md:pb-9">
          <div className={`${T.sans} mb-3 flex items-center gap-3 text-[10.5px] font-semibold uppercase tracking-[.22em] text-[#efe0cc]/90 [text-shadow:0_1px_12px_rgba(0,0,0,.6)] md:mb-4 md:text-[11px] md:tracking-[.3em]`}>
            <span data-ch="kick-line" className="h-px w-8 shrink-0 bg-[#c3a15e]" />
            <span data-ch="kick"><span className="md:hidden">{t(S.kickM)}</span><span className="max-md:hidden">{t(S.kick)}</span></span>
          </div>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
            <SplitMask key={lang} as="h1" name="title" lines={['Yehiel', 'Tsubery']} lineClass="pb-[.04em] -mb-[.04em]"
              className={`${DISPLAY} font-[600] uppercase leading-[.84] tracking-[-.01em] text-[#f2e6d4] text-[clamp(82px,25.5vw,132px)] md:text-[clamp(120px,14.2vw,236px)]`} />
            <div className="md:mb-4 md:max-w-[360px]">
              <p data-ch="lead" className={`${T.serif} text-[19px] italic leading-[1.3] text-[#efe0cc]/85 md:text-[22px]`}>{t(S.lead)}</p>
              <div data-ch="lead" className="mt-5"><Pill href="#como">{t(S.cta)}</Pill></div>
            </div>
          </div>
          <div className="mt-6 md:mt-9">
            <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
              {TEASE.map((x, i) => <Teaser key={x.href} x={x} i={i} />)}
              <div data-ch="tease" className={`${T.sans} hidden flex-1 items-start justify-end pt-4 text-right text-[11px] uppercase tracking-[.24em] text-[#efe0cc]/55 lg:flex relative`}>
                <span data-ch="tease-rule" className="absolute inset-x-0 top-0 h-px bg-[#efe0cc]/30" />
                <span><span className="block text-[#c3a15e]">{t(PERSON.motto)}</span><span className="mt-2 block">{t(S.film)}</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
