import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useMotionValue } from 'framer-motion'
import { useIsMobile, useLite } from '../../lib/kit'
import { useLang } from './i18n'
import { T, WORKS, img } from './data'
import { ChapterFlood } from './motion'
import { useChapter, PH, CountTo, DUR, EASE as CE, STAGGER, animate, stagger, utils, isReduced } from './choreo'
import { D, CineStyle } from './cine'

/* v3 Works — pure DOM: filter tabs, a two-row draggable contact-sheet strip, lightbox, Israel row. No canvas.
   V9 motion (choreo): entrance = one timeline (kicker → count → headline words → body → tabs → the visible
   frames). The strip = "scroll-velocity planes": page-scroll and drag velocity are smoothed (EMA) and
   spring-damped into two CSS vars (--vx/--vy) that tilt/skew every frame — transform only, rAF only while
   moving. Filter change = the visible frames fold out (stagger), the new set re-flows in by x position. */
const EASE = [0.16, 1, 0.3, 1]
const pad = (n, l = 2) => String(n).padStart(l, '0')

const AR = { 4: 1, 3: 2.02, 84: 2, 40: 0.99, 112: 1.78, 78: 1.05, 82: 1.2, 101: 1.33, 102: 1.78, 111: 1.6, 103: 1.19, 98: 1.65, 89: 2.51, 83: 2.5, 107: 1.78, 124: 1.41, 125: 1, 90: 2, 91: 1.7, 97: 1.78, 99: 1.49, 108: 1.78, 113: 1.78, 8: 2.02, 10: 1.8, 11: 1.8, 12: 1.7, 13: 1.66, 18: 1.78, 20: 1.8, 24: 2, 25: 1.78, 26: 1.78, 34: 1.8, 42: 1, 43: 1.8, 45: 1.6, 46: 1.5, 47: 1.33, 49: 0.92, 50: 2, 53: 1.78, 57: 2, 62: 2.02, 65: 1.75, 73: 1.89, 88: 1.46, 136: 1.33, 6: 1.01, 21: 1.03, 23: 1.33, 29: 0.71, 31: 1.78, 32: 1.54, 35: 0.7, 36: 1.07, 37: 1.25, 39: 0.71, 59: 1.3, 64: 1.09, 79: 1.43, 80: 1.41, 86: 1.16, 87: 1.46, 93: 1.14, 100: 1.54, 106: 1.41, 110: 0.86, 44: 1.91, 16: 1.78, 17: 1.33, 19: 1.78, 22: 2.02, 27: 1.78, 33: 1.33, 51: 1.64, 66: 1.33, 67: 1.42, 71: 1.33, 74: 1.33, 75: 1.33, 81: 1.78, 94: 0.83, 96: 1.33, 105: 1.33, 127: 1.33, 128: 0.75 }

const KIND = {
  render: { cap: { en: 'Studio work · Render', it: 'Opera dello studio · Render' }, tab: { en: 'Renders', it: 'Render' }, word: { en: 'rendered,', it: 'renderizzato,' } },
  sketch: { cap: { en: 'Hand sketch', it: 'Schizzo a mano' }, tab: { en: 'Sketches', it: 'Schizzi' }, word: { en: 'Drawn,', it: 'Disegnato,' } },
  build: { cap: { en: 'On site · Construction', it: 'In cantiere · Costruzione' }, tab: { en: 'Construction', it: 'Cantiere' }, word: { en: 'built.', it: 'costruito.' } },
}
const FILTERS = ['all', 'render', 'sketch', 'build']

/* interleave kinds so "All" reads like a contact sheet of a whole practice */
const ITEMS = (() => {
  const src = { render: WORKS.render, sketch: WORKS.sketch, build: WORKS.build }
  const tot = { render: src.render.length, sketch: src.sketch.length, build: src.build.length }
  const all = tot.render + tot.sketch + tot.build
  const acc = { render: 0, sketch: 0, build: 0 }, out = []
  for (let i = 0; i < all; i++) {
    let best = null, bd = -1
    for (const k of ['render', 'sketch', 'build']) {
      if (acc[k] >= tot[k]) continue
      const d = (i + 1) / all - acc[k] / tot[k]
      if (d > bd) { bd = d; best = k }
    }
    const id = src[best][acc[best]++]
    out.push({ id, kind: best, ar: AR[id] || 1.5 })
  }
  return out.map((x, i) => ({ ...x, n: i + 1 }))
})()

function Tabs({ filter, setFilter }) {
  const { t } = useLang()
  return (
    <div role="tablist" aria-label={t({ en: 'Filter works', it: 'Filtra i progetti' })} className="flex w-max items-center gap-1 rounded-full border border-[rgba(239,232,220,.14)] p-1">
      {FILTERS.map(f => {
        const on = filter === f
        const n = f === 'all' ? ITEMS.length : ITEMS.filter(x => x.kind === f).length
        return (
          <button key={f} role="tab" aria-selected={on} onClick={() => setFilter(f)}
            className={`relative h-11 shrink-0 rounded-full px-3.5 text-[11px] font-semibold uppercase tracking-[.14em] md:px-5 md:tracking-[.2em] transition-colors duration-300 md:px-5 ${on ? 'text-[#0b0a08]' : 'text-[#efe8dc]/65 hover:text-[#efe8dc]'}`}>
            {on && <motion.span layoutId="works-tab" className="absolute inset-0 rounded-full bg-[#efe8dc]" transition={{ type: 'spring', stiffness: 480, damping: 40 }} />}
            <span className="relative">{f === 'all' ? t({ en: 'All', it: 'Tutti' }) : t(KIND[f].tab)}</span>
            <sup className={`relative ml-1 text-[11px] tabular-nums ${on ? 'text-[#8a6a2c]' : 'text-[#c3a15e]/70'}`}>{n}</sup>
          </button>
        )
      })}
    </div>
  )
}

function Thumb({ it, h, onOpen, dragged }) {
  const { t } = useLang()
  const sketch = it.kind === 'sketch'
  return (
    <div data-ch="thumb" className="shrink-0" style={{ width: Math.round(h * it.ar), height: h }}>
    <button type="button" onClick={e => { if (dragged.current) { e.preventDefault(); return } onOpen(it) }}
      aria-label={`${t(KIND[it.kind].cap)} ${pad(it.n, 3)}`}
      className={`yts-plane group relative h-full w-full overflow-hidden rounded-[4px] [content-visibility:auto] outline-none ring-[#c3a15e] focus-visible:ring-2 ${sketch ? 'bg-[#e6ddcc]' : 'bg-[#1a1713]'}`}>
      <img src={img(it.id, true)} alt="" loading="lazy" decoding="async" draggable={false}
        className={`h-full w-full select-none object-cover transition-transform duration-[900ms] [transition-timing-function:cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06] ${sketch ? 'p-[7%] mix-blend-multiply [filter:sepia(.25)_contrast(1.05)]' : 'yts-grade'}`} />
      {sketch && <span aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0_0_40px_rgba(140,110,60,.18)]" />}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-3 bg-gradient-to-t from-black/65 to-transparent px-3 pb-2.5 pt-10 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        <span className="text-[11px] font-semibold uppercase tracking-[.16em] text-white">{t(KIND[it.kind].cap)}</span>
        <span className="text-[11px] tabular-nums text-white/65">{pad(it.n, 3)}</span>
      </span>
    </button>
    </div>
  )
}

const PLANE_CSS = `.yts-planes{--vx:0;--vy:0}
.yts-plane{transform:perspective(900px) rotateY(calc(var(--vx) * 1deg)) rotateX(calc(var(--vy) * 1deg)) skewX(calc(var(--vx) * -.3deg));transform-origin:50% 50%;backface-visibility:hidden}
.yts-planes [data-row="1"] .yts-plane{transform:perspective(900px) rotateY(calc(var(--vx) * 1deg)) rotateX(calc(var(--vy) * -1deg)) skewX(calc(var(--vx) * -.3deg))}`

/* scroll-velocity planes: page scroll (dy) + strip scroll (dx) → smoothed velocity → damped spring → css vars.
   EMA on the raw velocity kills wheel/touch jitter; the spring (critically damped-ish) eases to 0 when you stop.
   The loop runs only while the strip is on screen and something is still moving. */
function usePlanes(scroller, host, on) {
  useEffect(() => {
    const el = scroller.current, box = host.current
    if (!on || !el || !box) return
    let raf = 0, vis = false, last = performance.now()
    let py = scrollY, px = el.scrollLeft, evx = 0, evy = 0
    const s = { x: 0, vx: 0, y: 0, vy: 0 }
    const MAX = 9, K = 170, C = 26 // spring stiffness / damping (per second units)
    const clamp = v => (v > MAX ? MAX : v < -MAX ? -MAX : v)
    const tick = now => {
      const dt = Math.min(0.05, (now - last) / 1000) || 0.016; last = now
      const dy = scrollY - py, dx = el.scrollLeft - px; py = scrollY; px = el.scrollLeft
      evy += ((dy / dt) - evy) * 0.18; evx += ((dx / dt) - evx) * 0.18
      const ty = clamp(evy * -0.0042), tx = clamp(evx * -0.006)
      s.vx += ((tx - s.x) * K - s.vx * C) * dt; s.x += s.vx * dt
      s.vy += ((ty - s.y) * K - s.vy * C) * dt; s.y += s.vy * dt
      const rx = Math.round(s.x * 100) / 100, ry = Math.round(s.y * 100) / 100
      box.style.setProperty('--vx', rx); box.style.setProperty('--vy', ry)
      const still = Math.abs(s.x) + Math.abs(s.y) + Math.abs(s.vx) + Math.abs(s.vy) + Math.abs(evx) * 0.01 + Math.abs(evy) * 0.01 < 0.02
      if (still) { box.style.setProperty('--vx', 0); box.style.setProperty('--vy', 0); evx = evy = 0; raf = 0; return }
      raf = requestAnimationFrame(tick)
    }
    const wake = () => { if (vis && !raf) { last = performance.now(); raf = requestAnimationFrame(tick) } }
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; py = scrollY; px = el.scrollLeft; if (vis) wake() })
    io.observe(box)
    addEventListener('scroll', wake, { passive: true }); el.addEventListener('scroll', wake, { passive: true })
    return () => { io.disconnect(); removeEventListener('scroll', wake); el.removeEventListener('scroll', wake); cancelAnimationFrame(raf) }
  }, [on])
}

/* thumbs whose left edge is inside the viewport, sorted by x (the re-flow / entrance order) */
const visibleThumbs = root => [...root.querySelectorAll('[data-ch="thumb"]')]
  .map(e => [e, e.getBoundingClientRect()]).filter(([, r]) => r.left < innerWidth && r.right > 0)
  .sort((a, b) => a[1].left - b[1].left).map(([e]) => e)

/* two balanced rows; mouse drag with inertia, native swipe on touch */
function Strip({ list, h, onOpen, reflow }) {
  const { t } = useLang()
  const lite = useLite()
  const ref = useRef(null), host = useRef(null), dragged = useRef(false), st = useRef({ down: false, x: 0, sl: 0, v: 0, lx: 0, lt: 0, raf: 0 })
  usePlanes(ref, host, !lite && !isReduced())
  // filter change: the new set re-flows in (staggered by x), only the frames you can see
  useLayoutEffect(() => {
    if (!reflow || isReduced() || !host.current) return
    const els = visibleThumbs(host.current)
    if (!els.length) return
    utils.set(els, { opacity: 0, y: 28, scale: 0.94 })
    const a = animate(els, { opacity: [0, 1], y: [28, 0], scale: [0.94, 1], duration: DUR.s, ease: CE.out, delay: stagger(STAGGER * 0.6) })
    return () => a.revert()
  }, [])
  const prog = useMotionValue(0), thumb = useMotionValue(1)
  const rows = useMemo(() => {
    const r = [[], []], w = [0, 0]
    list.forEach(it => { const k = w[0] <= w[1] ? 0 : 1; r[k].push(it); w[k] += it.ar })
    return r
  }, [list])
  useEffect(() => {
    const el = ref.current; if (!el) return
    el.scrollLeft = 0
    const upd = () => { const m = el.scrollWidth - el.clientWidth; prog.set(m > 0 ? el.scrollLeft / m : 0); thumb.set(Math.min(1, el.clientWidth / el.scrollWidth)) }
    upd(); el.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd)
    return () => { el.removeEventListener('scroll', upd); removeEventListener('resize', upd); cancelAnimationFrame(st.current.raf) }
  }, [list])
  const down = e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const s = st.current, el = ref.current
    cancelAnimationFrame(s.raf)
    Object.assign(s, { down: true, x: e.clientX, sl: el.scrollLeft, v: 0, lx: e.clientX, lt: performance.now() })
    dragged.current = false
    const move = ev => {
      const dx = ev.clientX - s.x
      if (Math.abs(dx) > 5) { dragged.current = true; el.style.cursor = 'grabbing' }
      el.scrollLeft = s.sl - dx
      const now = performance.now(), dt = Math.max(1, now - s.lt)
      s.v = s.v * 0.6 + ((ev.clientX - s.lx) / dt) * 0.4; s.lx = ev.clientX; s.lt = now
    }
    const up = () => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', up)
      el.style.cursor = ''; s.down = false
      let v = s.v * 16
      const step = () => { if (Math.abs(v) < 0.3) return; el.scrollLeft -= v; v *= 0.93; s.raf = requestAnimationFrame(step) }
      s.raf = requestAnimationFrame(step)
      setTimeout(() => { dragged.current = false }, 40)
    }
    addEventListener('pointermove', move); addEventListener('pointerup', up)
  }
  const nudge = d => { const el = ref.current; el.scrollBy({ left: d * el.clientWidth * 0.75, behavior: 'smooth' }) }
  return (
    <div ref={host} className="yts-planes">
      <style>{PLANE_CSS}</style>
      <div ref={ref} onPointerDown={down} onDragStart={e => e.preventDefault()}
        className="cursor-grab overflow-x-auto overscroll-x-contain px-5 pb-1 [scrollbar-width:none] md:px-10 [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max flex-col gap-2 md:gap-2.5">
          {rows.map((r, k) => (
            <div key={k} data-row={k} className={`flex gap-2 md:gap-2.5 ${k ? 'pl-[6vw]' : ''}`}>
              {r.map(it => <Thumb key={it.id} it={it} h={h} onOpen={onOpen} dragged={dragged} />)}
            </div>
          ))}
        </div>
      </div>
      <div data-ch="pager" className="mx-auto mt-6 flex max-w-[1440px] items-center gap-5 px-5 md:px-10">
        <div className="relative h-px flex-1 bg-[rgba(239,232,220,.14)]">
          <ProgressThumb prog={prog} thumb={thumb} />
        </div>
        <span className="hidden text-[11px] font-semibold uppercase tracking-[.26em] text-[#efe8dc]/45 md:inline">{t({ en: 'Drag to browse · click to open', it: 'Trascina per sfogliare · clic per aprire' })}</span>
        <span className="text-[11px] font-semibold uppercase tracking-[.26em] text-[#efe8dc]/50 md:hidden">{t({ en: 'Swipe · tap to open', it: 'Scorri · tocca per aprire' })}</span>
        <div className="hidden gap-2 md:flex">
          {[-1, 1].map(d => (
            <button key={d} onClick={() => nudge(d)} aria-label={d < 0 ? t({ en: 'Previous', it: 'Precedente' }) : t({ en: 'Next', it: 'Successivo' })}
              className="grid h-11 w-11 place-items-center rounded-full border border-[rgba(239,232,220,.2)] transition-colors hover:border-[#c3a15e] hover:bg-[#c3a15e] hover:text-[#0b0a08]">
              <svg width="14" height="14" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ transform: d < 0 ? 'scaleX(-1)' : '' }}><path d="M2 9h13M10 4l5 5-5 5" /></svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/* progress bar thumb — width = visible fraction, position follows scroll (motion values only) */
function ProgressThumb({ prog, thumb }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const f = () => { const w = thumb.get(); el.style.width = (w * 100) + '%'; el.style.transform = `translateX(${(prog.get() * (1 - w) / w) * 100}%)` }
    f(); const a = prog.on('change', f), b = thumb.on('change', f)
    return () => { a(); b() }
  }, [])
  return <span ref={ref} className="absolute -top-px left-0 block h-[3px] rounded-full bg-[#c3a15e] will-change-transform" />
}

function Lightbox({ list, index, setIndex }) {
  const { t } = useLang()
  const open = index !== null
  const it = open ? list[index] : null
  const go = d => setIndex(i => (i + d + list.length) % list.length)
  useEffect(() => {
    if (!open) return
    window.__lenis?.stop(); const o = document.body.style.overflow; document.body.style.overflow = 'hidden'
    const k = e => { if (e.key === 'Escape') setIndex(null); else if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1) }
    addEventListener('keydown', k)
    return () => { removeEventListener('keydown', k); window.__lenis?.start(); document.body.style.overflow = o }
  }, [open, list.length])
  useEffect(() => { if (!open) return; [1, -1].forEach(d => { const n = list[(index + d + list.length) % list.length]; if (n) { const im = new Image(); im.src = img(n.id) } }) }, [index, open])
  // portal: <main> is a stacking context (z-10) → the dialog must live on <body> to sit above the fixed nav
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div key="lb" role="dialog" aria-modal="true" aria-label={t(KIND[it.kind].cap)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
          className={`fixed inset-0 z-[95] flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] bg-[#0b0a08]/[.96] text-[#efe8dc] backdrop-blur-md ${T.sans}`} onClick={() => setIndex(null)}>
          <div className="flex h-16 shrink-0 items-center justify-between px-5 md:px-10" onClick={e => e.stopPropagation()}>
            <span className="text-[12px] font-semibold tabular-nums tracking-[.16em] text-[#efe8dc]/60">{pad(index + 1)} / {pad(list.length)}</span>
            <button onClick={() => setIndex(null)} aria-label={t({ en: 'Close', it: 'Chiudi' })} className="grid h-11 w-11 place-items-center rounded-full border border-[rgba(239,232,220,.2)] transition-colors hover:border-[#c3a15e] hover:bg-[#c3a15e] hover:text-[#0b0a08]">
              <svg width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="1.5"><path d="M1 1l12 12M13 1 1 13" /></svg>
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img key={it.id} src={img(it.id)} alt={t(KIND[it.kind].cap)} decoding="async" draggable={false}
                initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.45, ease: EASE }}
                drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.35} onDragEnd={(e, i) => { if (i.offset.x < -70) go(1); else if (i.offset.x > 70) go(-1) }}
                onClick={e => e.stopPropagation()}
                className={`max-h-full max-w-full touch-pan-y select-none rounded-[4px] object-contain shadow-[0_40px_120px_-30px_rgba(0,0,0,.8)] ${it.kind === 'sketch' ? 'bg-[#e6ddcc] p-4 md:p-8' : 'yts-grade'}`} />
            </AnimatePresence>
            {[-1, 1].map(d => (
              <button key={d} onClick={e => { e.stopPropagation(); go(d) }} aria-label={d < 0 ? t({ en: 'Previous', it: 'Precedente' }) : t({ en: 'Next', it: 'Successivo' })}
                className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-[rgba(239,232,220,.2)] transition-colors hover:border-[#c3a15e] hover:bg-[#c3a15e] hover:text-[#0b0a08] md:grid ${d < 0 ? 'left-8' : 'right-8'}`}>
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ transform: d < 0 ? 'scaleX(-1)' : '' }}><path d="M2 9h13M10 4l5 5-5 5" /></svg>
              </button>
            ))}
          </div>
          <div className="flex min-h-16 shrink-0 items-center justify-between gap-4 px-5 py-2 md:px-10" onClick={e => e.stopPropagation()}>
            <span className={`${T.serif} truncate text-[20px] italic md:text-[22px]`}>{t(KIND[it.kind].cap)}</span>
            <span className="hidden text-[11px] uppercase tracking-[.2em] text-[#efe8dc]/45 md:inline">{t({ en: '← → · swipe · Esc', it: '← → · scorri · Esc' })}</span>
            <div className="flex shrink-0 gap-2 md:hidden">
              {[-1, 1].map(d => (
                <button key={d} onClick={() => go(d)} aria-label={d < 0 ? t({ en: 'Previous', it: 'Precedente' }) : t({ en: 'Next', it: 'Successivo' })}
                  className="grid h-11 w-11 place-items-center rounded-full border border-[rgba(239,232,220,.2)] active:bg-[#c3a15e] active:text-[#0b0a08]">
                  <svg width="14" height="14" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ transform: d < 0 ? 'scaleX(-1)' : '' }}><path d="M2 9h13M10 4l5 5-5 5" /></svg>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

/* kinetic headline (V8 condensed caps + italic serif middle word): the active filter's word lights up gold.
   The mask slide (data-ch="hw") is the chapter's; the gold/dim state is framer on the inner span (no overlap). */
function Headline({ filter }) {
  const { t } = useLang()
  const words = ['sketch', 'render', 'build']
  return (
    <h2 className={`${D} yts-d text-[15.5vw] md:text-[8.6vw] 2xl:text-[132px]`}>
      {words.map((k, i) => {
        const on = filter === 'all' || filter === k
        const serif = i === 1
        return (
          <span key={k} className="mr-[.18em] inline-block overflow-hidden pb-[.1em] -mb-[.06em] align-bottom">
            <span data-ch="hw" className="inline-block">
              <motion.span className={`inline-block ${serif ? `${T.serif} normal-case italic font-normal tracking-[-.01em]` : ''}`} animate={{ opacity: on ? 1 : 0.2, color: filter === k ? '#d9bf86' : '#efe8dc' }} transition={{ duration: 0.6, ease: EASE }}>{t(KIND[k].word)}</motion.span>
            </span>
          </span>
        )
      })}
    </h2>
  )
}

function IsraelRow() {
  const { t, lang } = useLang()
  const ref = useRef(null)
  useChapter(ref, (tl, $) => {
    PH.line(tl, $('il-rule'), 0, { dur: DUR.l })
    PH.rise(tl, $('il'), 150, { each: 90, y: 0 })
    const xs = $('il')
    if (xs.length) { utils.set(xs, { x: -18 }); tl.add(xs, { x: [-18, 0], duration: DUR.s, ease: CE.out, delay: stagger(90) }, 150) }
  }, { deps: [lang] })
  return (
    <div ref={ref} className="mx-auto mt-16 max-w-[1440px] px-5 md:mt-20 md:px-10">
      <div className="relative grid items-baseline gap-y-3 border-b border-[rgba(239,232,220,.12)] py-6 md:grid-cols-[180px_1fr_1fr_1fr] md:gap-x-8">
        <span aria-hidden data-ch="il-rule" className="absolute inset-x-0 top-0 h-px bg-[rgba(239,232,220,.12)]" />
        <div data-ch="il" className="text-[11px] font-semibold uppercase tracking-[.28em] text-[#c3a15e]">{t({ en: 'Selected · Israel', it: 'Selezione · Israele' })}</div>
        {WORKS.israel.map((p, i) => (
          <div key={i} data-ch="il" className="group flex items-baseline gap-3 md:block">
            <span className="text-[11px] font-semibold tabular-nums text-[#c3a15e] md:mr-2">{pad(i + 1)}</span>
            <span className={`${D} yts-d text-[26px] md:text-[30px]`}>{t(p.t)}</span>
            <span className="ml-auto text-[11px] font-semibold uppercase tracking-[.2em] text-[#efe8dc]/50 md:ml-0 md:mt-1 md:block">{t(p.p)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Works() {
  const { t, lang } = useLang()
  const mobile = useIsMobile()
  const [filter, setFilter] = useState('all')
  const [index, setIndex] = useState(null)
  const list = useMemo(() => ITEMS.filter(it => filter === 'all' || it.kind === filter), [filter])
  const open = it => setIndex(list.findIndex(x => x.id === it.id))
  const sec = useRef(null), stripBox = useRef(null), reflow = useRef(false), busy = useRef(null)
  // ONE entrance phrase: kicker → frame count → headline words slide out of their masks → body → tabs →
  // the frames you can see rise in by x → pager hairline
  useChapter(sec, (tl, $, root) => {
    PH.rise(tl, $('kicker'), 0, { y: 0 })
    PH.count(tl, $('count'), 100, { dur: DUR.l })
    const hw = $('hw')
    if (hw.length) { utils.set(hw, { x: '-104%' }); tl.add(hw, { x: ['-104%', '0%'], duration: DUR.m, ease: CE.out, delay: stagger(140) }, 120) }
    PH.rise(tl, $('body'), 520)
    PH.rise(tl, $('tabs'), 600)
    PH.rise(tl, visibleThumbs(root), 640, { each: 40, y: 30 })
    PH.rise(tl, $('pager'), 1000, { y: 0 })
  }, { deps: [lang] })
  // filter change: what you see folds out (stagger), then the new set mounts and re-flows in (Strip)
  const change = f => {
    if (f === filter) return
    busy.current?.revert?.()
    const els = stripBox.current && !isReduced() ? visibleThumbs(stripBox.current) : []
    reflow.current = true
    if (!els.length) { setFilter(f); return }
    busy.current = animate(els, { opacity: 0, y: -18, scale: 0.96, duration: DUR.xs * 0.7, ease: CE.inOut, delay: stagger(18), onComplete: () => { busy.current = null; setFilter(f) } })
  }
  return (
    <section id="works" className={`relative isolate overflow-x-clip bg-[#0b0a08] py-20 text-[#efe8dc] md:py-28 ${T.sans}`}>
      <CineStyle />
      <ChapterFlood tint="26,40,52" glow="150,170,185" at="78% 38%" strength={0.9} />
      <div ref={sec}>
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="flex items-center justify-between gap-4 text-[11px] font-semibold uppercase tracking-[.28em] text-[#efe8dc]/60">
            <span data-ch="kicker" className="flex items-center gap-3"><span className="h-px w-8 bg-[#c3a15e]" />{t({ en: 'Works', it: 'Progetti' })}</span>
            <span data-ch="kicker" className="text-[#efe8dc]/45"><CountTo to={ITEMS.length} pad={3} className="text-[#c3a15e]" /> {t({ en: 'frames', it: 'immagini' })}</span>
          </div>
          <div className="mt-5 grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8"><Headline filter={filter} /></div>
            <div className="lg:col-span-4 lg:justify-self-end"><p data-ch="body" className="max-w-[36ch] text-[15px] leading-relaxed text-[#efe8dc]/62">{t({ en: 'A contact sheet of the practice — the hand sketch, the render, and the site where it became real.', it: 'Il provino dello studio — lo schizzo a mano, il render e il cantiere dove diventa realtà.' })}</p></div>
          </div>
          <div data-ch="tabs" className="-mx-5 mt-8 overflow-x-auto px-5 [scrollbar-width:none] [mask-image:linear-gradient(90deg,#000_85%,transparent)] md:mx-0 md:mt-10 md:px-0 md:[mask-image:none] [&::-webkit-scrollbar]:hidden"><Tabs filter={filter} setFilter={change} /></div>
        </div>
        <div ref={stripBox} className="mt-6 md:mt-8">
          <Strip key={filter} list={list} h={mobile ? 168 : 250} onOpen={open} reflow={reflow.current} />
        </div>
      </div>
      <IsraelRow />
      <Lightbox list={list} index={index} setIndex={setIndex} />
    </section>
  )
}
