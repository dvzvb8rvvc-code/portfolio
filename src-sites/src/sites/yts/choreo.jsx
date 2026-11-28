import React, { useLayoutEffect, useRef } from 'react'
import { createTimeline, animate, onScroll, stagger, utils as U, cubicBezier, svg } from 'animejs'

/* utils.set is collected while a chapter is being built, so un-mount / re-build restores the DOM exactly
   (a timeline's revert() alone does not undo start states set outside it). Import `utils` from here. */
let SETS = null
export const utils = { ...U, set: (t, p) => { const a = U.set(t, p); if (SETS) SETS.push(a); return a } }
const collect = f => { const prev = SETS, got = (SETS = []); try { f() } finally { SETS = prev } return got }

/* ───────────────────────── YTS CHOREO (V9) — the ONE motion system ─────────────────────────
   Every section entrance = ONE anime.js timeline with explicit offsets, played once when the
   section's top reaches 75% of the viewport. Reduced motion → nothing is hidden, final state.
   Elements are marked with data-ch="<name>"; the build fn gets `$('<name>')` → array of nodes.

   import { useChapter, SplitMask, RevealImage, CountTo, Curtain, PH, DUR, STAGGER } from './choreo'

   function Section() {
     const ref = useRef(null)
     useChapter(ref, (tl, $) => {
       PH.mask(tl, $('title-char'), 0)                 // headline chars rise in their line masks
       PH.wipe(tl, $('img'), 150)                     // photos wipe open (clip-path), inner de-zooms
       PH.rise(tl, $('label'), '-=900')               // small labels/body: opacity + 16px rise
       PH.count(tl, $('count'), '<<+=200')            // numbers count to their real value
     }, { deps: [lang] })
     return <section ref={ref}>
       <SplitMask as="h2" name="title" lines={['The whole', <><em>under</em> one roof</>]} chars />
       <RevealImage name="img" src="…" alt="…" className="aspect-[4/5]" />
       <p data-ch="label">…</p>  <CountTo to={2012} />
     </section>
   }
   Position strings are anime v4 timeline positions: ms number (absolute), '<' (prev end), '<<' (prev start),
   '<<+=200', '-=400'. Durations are ms (DUR), eases EASE.out / EASE.inOut.
   opts: { enter = '75% top', trigger: root => el, deps: [], ready: root => Promise } (ready = wait for fonts/poster).
   Other exports: useScrub(ref, build, opts) → one scroll-SYNCED timeline (scrubbed by scroll);
   FooterReveal (sticky footer under the page that the content lifts off). ──────────────────── */

export const DUR = { xs: 450, s: 800, m: 1200, l: 1800 }
export const STAGGER = 60
export const EASE = {
  out: cubicBezier(0.16, 1, 0.3, 1),
  inOut: cubicBezier(0.76, 0, 0.24, 1),
  css: { out: 'cubic-bezier(.16,1,.3,1)', inOut: 'cubic-bezier(.76,0,.24,1)' },
}

export const isReduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const pick = root => name => (root ? [...root.querySelectorAll(`[data-ch="${name}"]`)] : [])

/* ---------- phrases: the shared vocabulary (each sets its own start state synchronously) ---------- */
const has = t => t && (!Array.isArray(t) || t.length)
export const PH = {
  /* split chars / lines rise inside their masks */
  mask(tl, els, pos = 0, { each = 22, dur = DUR.m, from = '112%' } = {}) {
    if (!has(els)) return tl
    // QA v9: '112%' of the unit's own height is not enough when a mask wraps to 2 rows on mobile (upper-row chars
    // parked in the lower row stay visible) or for small serif connectors ('that', 'to', 'under'). Push each unit
    // to just below the bottom of ITS mask (px), never less than 112% of itself.
    const off = els.map(el => {
      const m = el.parentElement?.closest('.overflow-hidden'), b = el.getBoundingClientRect()
      if (!m || !b.height) return from
      const a = m.getBoundingClientRect()
      if (a.height > 6 * b.height || a.height > 480) return from
      return Math.ceil(Math.max(a.bottom - b.top + 2, b.height * 1.12))
    })
    const f = (el, i) => off[i]
    utils.set(els, { y: f })
    return tl.add(els, { y: [f, 0], duration: dur, ease: EASE.out, delay: stagger(each) }, pos)
  },
  /* small UI: labels, body copy, pills */
  rise(tl, els, pos = 0, { each = STAGGER, dur = DUR.s, y = 16 } = {}) {
    if (!has(els)) return tl
    utils.set(els, { opacity: 0, y })
    return tl.add(els, { opacity: [0, 1], y: [y, 0], duration: dur, ease: EASE.out, delay: stagger(each) }, pos)
  },
  /* opacity only (nav, captions over video) */
  fade(tl, els, pos = 0, { each = STAGGER, dur = DUR.s } = {}) {
    if (!has(els)) return tl
    utils.set(els, { opacity: 0 })
    return tl.add(els, { opacity: [0, 1], duration: dur, ease: EASE.out, delay: stagger(each) }, pos)
  },
  /* clip-path wipe (bottom → top by default); inner [data-ch-in] de-zooms */
  wipe(tl, els, pos = 0, { each = STAGGER * 2, dur = DUR.m, dir = 'up' } = {}) {
    if (!has(els)) return tl
    const shut = { up: 'inset(100% 0% 0% 0%)', down: 'inset(0% 0% 100% 0%)', left: 'inset(0% 0% 0% 100%)', right: 'inset(0% 100% 0% 0%)' }[dir]
    utils.set(els, { clipPath: shut })
    tl.add(els, { clipPath: [shut, 'inset(0% 0% 0% 0%)'], duration: dur, ease: EASE.inOut, delay: stagger(each) }, pos)
    const inner = els.map(e => e.querySelector('[data-ch-in]')).filter(Boolean)
    if (inner.length) { utils.set(inner, { scale: 1.18 }); tl.add(inner, { scale: [1.18, 1], duration: dur + DUR.s, ease: EASE.out, delay: stagger(each) }, '<<') }
    return tl
  },
  /* hairlines drawn left→right */
  line(tl, els, pos = 0, { each = STAGGER, dur = DUR.m } = {}) {
    if (!has(els)) return tl
    utils.set(els, { scaleX: 0, transformOrigin: '0% 50%' })
    return tl.add(els, { scaleX: [0, 1], duration: dur, ease: EASE.inOut, delay: stagger(each) }, pos)
  },
  /* numbers from <CountTo> count to data-to */
  count(tl, els, pos = 0, { each = STAGGER * 2, dur = DUR.l } = {}) {
    if (!has(els)) return tl
    els.forEach((el, i) => {
      const to = +el.dataset.to, from = +el.dataset.from || 0, pad = +el.dataset.pad || 0
      const fmt = v => String(Math.round(v)).padStart(pad, '0')
      const o = { v: from }
      el.textContent = fmt(from)
      tl.add(o, { v: to, duration: dur, ease: EASE.out, onUpdate: () => { const n = fmt(o.v); if (el.textContent !== n) el.textContent = n } }, i ? `<<+=${each}` : pos)
    })
    return tl
  },
  /* svg paths drawn (stroke) with anime's createDrawable */
  draw(tl, paths, pos = 0, { each = 0, dur = DUR.l, ease = EASE.inOut } = {}) {
    if (!has(paths)) return tl
    const d = svg.createDrawable(paths)
    utils.set(d, { draw: '0 0' })
    return tl.add(d, { draw: ['0 0', '0 1'], duration: dur, ease, delay: stagger(each) }, pos)
  },
}

/* ---------- useChapter: one timeline per section, played once at 75% viewport ---------- */
export function useChapter(ref, build, { enter = '75% top', deps = [], trigger, ready } = {}) {
  const played = useRef(false)
  const fn = useRef(build); fn.current = build
  useLayoutEffect(() => {
    const root = ref.current
    if (!root || isReduced() || played.current) return
    const tl = createTimeline({ autoplay: false, defaults: { ease: EASE.out, duration: DUR.m } })
    const sets = collect(() => fn.current(tl, pick(root), root))
    let fired = false, dead = false, started = false
    // start on a quiet frame: optional `ready(root)` promise (fonts, poster decode) → two rAFs → play
    const go = () => Promise.resolve(ready && ready(root)).catch(() => {}).then(() =>
      requestAnimationFrame(() => requestAnimationFrame(() => { if (!dead) { started = true; tl.play() } })))
    const tgt = (trigger && trigger(root)) || root
    const obs = onScroll({ target: tgt, enter, leave: 'top bottom', repeat: false, onEnter: () => { if (!fired) { fired = true; go() } } })
    // QA v9 safety net: a fast fling / anchor jump / mid-page reload can carry the trigger from "below the enter
    // line" straight past "leave" in one frame, so onEnter never fires and the chapter stays hidden forever.
    // Same rule as `enter` ('<n>% top|bottom' = that edge of the trigger above n% of the viewport), checked on
    // mount and on scroll; once past the line the phrase plays (also when the section is already above).
    const m = /^(-?\d+(?:\.\d+)?)%\s+(top|bottom)/.exec(enter), at = m ? m[1] / 100 : 0.75, edge = m ? m[2] : 'top'
    let raf = 0
    const check = () => { raf = 0; if (fired || dead) return; const r = tgt.getBoundingClientRect(); if (r[edge] < innerHeight * at) { fired = true; go() } }
    const onS = () => { if (!raf) raf = requestAnimationFrame(check) }
    addEventListener('scroll', onS, { passive: true }); onS()
    return () => { dead = true; removeEventListener('scroll', onS); cancelAnimationFrame(raf); obs.revert(); if (started) played.current = true; tl.revert(); sets.forEach(a => a.revert()) }
  }, deps) // eslint-disable-line
}

/* ---------- useScrub: one timeline scrubbed by scroll between enter/leave ---------- */
export function useScrub(ref, build, { enter = 'bottom top', leave = 'top bottom', smooth = true, deps = [], target } = {}) {
  const fn = useRef(build); fn.current = build
  useLayoutEffect(() => {
    const root = ref.current
    if (!root || isReduced()) return
    const tl = createTimeline({ autoplay: false, defaults: { ease: 'linear', duration: 1000 } })
    const sets = collect(() => fn.current(tl, pick(root), root))
    const obs = onScroll({ target: target ? target(root) : root, enter, leave, sync: smooth === true ? 1 : smooth })
    obs.link(tl)
    return () => { obs.revert(); tl.revert(); sets.forEach(a => a.revert()) }
  }, deps) // eslint-disable-line
}

/* ---------- SplitMask: display headline → lines (masks) → words → chars ----------
   lines: array of strings / nodes. Strings are split into chars (data-ch="<name>-char") when `chars`;
   non-string nodes (serif connectors) become one unit (data-ch="<name>-char" too, so they rise in order).
   Each line inner also gets data-ch="<name>-line" (animate lines instead of chars if you prefer). */
function Chars({ text, name }) {
  const words = String(text).split(' ')
  return words.map((w, i) => (
    <React.Fragment key={i}>
      <span className="inline-block whitespace-nowrap">
        {[...w].map((c, j) => <span key={j} data-ch={`${name}-char`} className="inline-block will-change-transform">{c}</span>)}
      </span>
      {i < words.length - 1 ? ' ' : null}
    </React.Fragment>
  ))
}
function LineContent({ node, name, chars }) {
  const parts = React.Children.toArray(node?.type === React.Fragment ? node.props.children : node)
  return parts.map((p, i) => (typeof p === 'string' || typeof p === 'number')
    ? (chars ? <Chars key={i} text={p} name={name} /> : <React.Fragment key={i}>{p}</React.Fragment>)
    : (chars ? React.cloneElement(p, { key: i, 'data-ch': `${name}-char`, className: `${p.props.className || ''} inline-block` }) : React.cloneElement(p, { key: i })))
}
const textOf = n => typeof n === 'string' || typeof n === 'number' ? String(n) : Array.isArray(n) ? n.map(textOf).join('') : n?.props ? textOf(n.props.children) : ''
export function SplitMask({ as: Tag = 'h2', lines, name = 'title', chars = true, className = '', lineClass = '' }) {
  const label = lines.map(textOf).join(' ').replace(/\s+/g, ' ').trim()
  return (
    <Tag className={className} aria-label={label}>
      {lines.map((l, i) => (
        <span key={i} aria-hidden className={`block overflow-hidden pb-[.08em] -mb-[.08em] ${lineClass}`}>
          <span data-ch={`${name}-line`} className="block">
            <LineContent node={l} name={name} chars={chars} />
          </span>
        </span>
      ))}
    </Tag>
  )
}

/* ---------- RevealImage: clip-path wipe wrapper (data-ch="img"), inner image de-zooms ---------- */
export function RevealImage({ src, alt = '', name = 'img', className = '', imgClass = '', pos, children, ...img }) {
  return (
    <div data-ch={name} className={`relative overflow-hidden ${className}`}>
      <div data-ch-in className="absolute inset-0 will-change-transform">
        {src && <img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} className={`h-full w-full select-none object-cover ${imgClass}`} style={pos ? { objectPosition: pos } : undefined} {...img} />}
        {children}
      </div>
    </div>
  )
}

/* ---------- CountTo: renders the real value (no-JS / reduced = correct); PH.count animates it ---------- */
export function CountTo({ to, from = 0, pad = 0, name = 'count', className = '' }) {
  return <span data-ch={name} data-to={to} data-from={from} data-pad={pad} className={`tabular-nums ${className}`}>{String(to).padStart(pad, '0')}</span>
}

/* ---------- Curtain: chapter divider — the next chapter's colour wipes up over the previous one,
   scrubbed by scroll (clip-path only). Place between two sections. ---------- */
export function Curtain({ from = '#1e130d', to = '#140d09', className = 'h-[16vh] md:h-[22vh]', line = '#c3a15e' }) {
  const ref = useRef(null)
  useScrub(ref, (tl, $) => {
    tl.add($('cur'), { clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'], duration: 1000, ease: EASE.inOut }, 0)
      .add($('cur-line'), { scaleX: [0, 1], opacity: [0, 1, 0], duration: 1000, ease: 'linear' }, 0)
  }, { enter: 'bottom top', leave: '30% top' })
  return (
    <div ref={ref} aria-hidden className={`relative overflow-hidden ${className}`} style={{ background: from }}>
      <div data-ch="cur" className="absolute inset-0" style={{ background: to }} />
      <div data-ch="cur-line" className="absolute inset-x-0 top-1/2 h-px origin-center" style={{ background: line, opacity: 0 }} />
    </div>
  )
}

/* ---------- FooterReveal: footer fixed under the page; the content lifts off it ----------
   <FooterReveal footer={<Footer />}>{…page sections…}</FooterReveal>
   Content must be opaque (bg). Footer must be ≤ 100svh. */
export function FooterReveal({ children, footer, bg = '#0b0a08' }) {
  return (
    <>
      <div className="relative z-10 shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)]" style={{ background: bg }}>{children}</div>
      <div className="sticky bottom-0 z-0">{footer}</div>
    </>
  )
}

export { animate, onScroll, stagger, svg, createTimeline }
