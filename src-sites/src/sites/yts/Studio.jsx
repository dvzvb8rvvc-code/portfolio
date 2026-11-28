import React, { useRef } from 'react'
import { useLang } from './i18n'
import { T, PERSON, SERVICES, SCALE } from './data'
import { useChapter, useScrub, SplitMask, CountTo, PH, DUR, STAGGER, stagger, utils } from './choreo'
import { DISPLAY, Pill } from './Hero'

/* STUDIO v8 — services, compact and typographic (Delta-like): giant condensed title with serif
   connectors, a strip of real facts, five numbered services drawn in with a thin line. */

const S = {
  label: { en: 'The studio · Services', it: 'Lo studio · Servizi' },
  a: { en: 'The whole', it: 'Tutto il' }, b: { en: 'project,', it: 'progetto,' },
  under: { en: 'under', it: 'sotto' }, c: { en: 'one roof', it: 'un solo tetto' },
  lead: { en: 'One integrated package: the same team carries a project from the big picture to the last interior detail — and, through YTS Group, develops residences in Italy.', it: 'Un unico percorso integrato: lo stesso team porta il progetto dalla visione d’insieme all’ultimo dettaglio d’interni — e, con YTS Group, sviluppa residenze in Italia.' },
  cta: { en: 'Private inquiry', it: 'Richiesta privata' },
}
const FACTS = [
  [{ en: 'Founded', it: 'Fondato' }, () => String(PERSON.studioSince)],
  [{ en: 'Studio', it: 'Studio' }, t => t(PERSON.office)],
  [{ en: 'Working in', it: 'Operativi in' }, t => t({ en: 'Israel · Italy', it: 'Israele · Italia' })],
  [{ en: 'Designed in', it: 'Progettato in' }, () => PERSON.tech.join(' · ')],
]

function Service({ s }) {
  const { t } = useLang()
  return (
    <li data-ch="svc" className="group relative pt-5 md:pt-7">
      <span data-ch="svc-line" aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-[#efe0cc]/20" />
      <span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[#c3a15e] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100" />
      <div className="flex gap-5 md:block">
        <span className={`${DISPLAY} block w-12 shrink-0 overflow-hidden text-[40px] font-[500] leading-[.8] md:w-auto md:text-[72px]`}>
          <span data-ch="svc-k" className="block pb-[.06em] text-[#efe0cc]/25 transition-colors duration-500 group-hover:text-[#c3a15e]">{s.k}</span>
        </span>
        <div data-ch="svc-txt" className="min-w-0">
          <h3 className={`${T.serif} text-[24px] leading-[1.05] text-[#f2e6d4] md:mt-6 md:text-[27px]`}>{t(s.t)}</h3>
          <p className={`${T.sans} mt-2 text-[14.5px] leading-[1.55] text-[#efe0cc]/62 md:mt-3 md:text-[14px]`}>{t(s.d)}</p>
        </div>
      </div>
    </li>
  )
}

/* scroll text-lines highlight: words light up from 22% to full as the statement crosses the viewport */
function Statement({ text }) {
  const ref = useRef(null)
  useScrub(ref, (tl, $) => {
    const w = $('w')
    utils.set(w, { opacity: 0.22 })
    tl.add(w, { opacity: [0.22, 1], duration: 160, ease: 'linear', delay: stagger(840 / Math.max(1, w.length - 1)) }, 0)
  }, { enter: '88% top', leave: '50% bottom', deps: [text] })
  const words = text.split(' ')
  return (
    <p ref={ref} aria-label={text} className={`${T.serif} text-[21px] italic leading-[1.35] text-[#efe0cc]/90 md:text-[25px]`}>
      {words.map((x, i) => <React.Fragment key={i}><span aria-hidden data-ch="w">{x}</span>{i < words.length - 1 ? ' ' : ''}</React.Fragment>)}
    </p>
  )
}

export default function Studio() {
  const { t, lang } = useLang()
  const head = useRef(null), list = useRef(null)

  // beat 1 — label, title chars, chips (statement highlights on its own scroll scrub)
  useChapter(head, (tl, $) => {
    PH.line(tl, $('label-line'), 0, { dur: DUR.s })
    PH.rise(tl, $('label'), 80)
    PH.mask(tl, $('title-char'), 150, { each: 22 })
    PH.rise(tl, $('chip'), 700, { each: STAGGER, y: 10 })
  }, { deps: [lang] })
  // beat 2 — facts rule + figures (the founding year counts up)
  useChapter(list, (tl, $) => {
    PH.line(tl, $('rule'), 0, { dur: DUR.l })
    PH.rise(tl, $('fact'), 120, { each: STAGGER * 1.5 })
    PH.count(tl, $('count'), 160, { dur: DUR.l })
  }, { deps: [lang], enter: '82% top' })
  // beat 3 — the five services as one phrase (hairline → numeral → text), then the CTA
  useChapter(list, (tl, $) => {
    PH.line(tl, $('svc-line'), 0, { each: STAGGER * 1.5, dur: DUR.m })
    PH.mask(tl, $('svc-k'), 80, { each: STAGGER * 1.5, dur: DUR.m })
    PH.rise(tl, $('svc-txt'), 180, { each: STAGGER * 1.5 })
    PH.rise(tl, $('cta'), 700, { each: 120 })
  }, { deps: [lang], enter: '85% top', trigger: r => r.querySelector('ol') })

  return (
    <section id="studio" className={`relative isolate overflow-hidden text-[#f2e6d4] ${T.sans}`}
      style={{ background: 'linear-gradient(180deg,#140d09 0%,#14150f 38%,#11120d 70%,#0b0a08 100%)' }}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_40%_at_85%_30%,rgba(70,80,48,.22),transparent_70%)]" />
      <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-20 md:px-10 md:pb-32 md:pt-32">
        <div ref={head}>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.28em] text-[#efe0cc]/70"><span data-ch="label-line" className="h-px w-8 bg-[#c3a15e]" /><span data-ch="label">{t(S.label)}</span></p>
          <div className="mt-6 grid gap-8 md:mt-8 md:grid-cols-[1.35fr_1fr] md:items-end md:gap-16">
            <SplitMask key={lang} name="title" lines={[t(S.a), t(S.b), <><span className={`${T.serif} mr-[.14em] align-[.1em] text-[.44em] font-normal normal-case italic tracking-normal text-[#d9bf86]`}>{t(S.under)}</span>{t(S.c)}</>]}
              className={`${DISPLAY} font-[600] uppercase leading-[.86] text-[clamp(52px,15vw,76px)] md:text-[clamp(76px,7.6vw,132px)]`} />
            <div className="md:pb-3">
              <Statement key={lang} text={t(S.lead)} />
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {(SCALE[lang] || SCALE.en).map(x => <span key={x} data-ch="chip" className="rounded-full border border-[#efe0cc]/20 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[.2em] text-[#efe0cc]/75">{x}</span>)}
              </div>
            </div>
          </div>
        </div>

        <div ref={list}>
          <div className="relative mt-14 md:mt-20">
            <span data-ch="rule" aria-hidden className="absolute inset-x-0 top-0 h-px bg-[#efe0cc]/12" />
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 py-6 md:grid-cols-4 md:py-7">
              {FACTS.map(([k, v], i) => (
                <div key={i} data-ch="fact">
                  <dt className="text-[11px] font-semibold uppercase tracking-[.26em] text-[#c3a15e]">{t(k)}</dt>
                  <dd className={`${DISPLAY} mt-2 text-[26px] font-[500] uppercase leading-none tracking-[.01em] text-[#f2e6d4] md:text-[34px]`}>{i === 0 ? <CountTo to={PERSON.studioSince} from={PERSON.studioSince - 30} /> : v(t)}</dd>
                </div>
              ))}
            </dl>
            <span data-ch="rule" aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-[#efe0cc]/12" />
          </div>

          <ol className="mt-12 grid gap-8 md:mt-16 md:grid-cols-5 md:gap-7">
            {SERVICES.map(s => <Service key={s.k} s={s} />)}
          </ol>

          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-5 md:mt-20">
            <div data-ch="cta"><Pill href="#contact">{t(S.cta)}</Pill></div>
            <p data-ch="cta" className="max-w-[52ch] text-[13px] leading-[1.6] text-[#efe0cc]/50">{PERSON.edu.map(e => t(e)).join(' · ')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
