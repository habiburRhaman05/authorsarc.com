'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { InkFill, RollLabel } from '@/components/brand/ButtonEffects'
import { Eyebrow } from '@/components/brand/Brand'
import { useOffers } from '@/content/ContentProvider'
import { Rich } from '@/content/Rich'
import { cn } from '@/lib/utils'

const W = 1100
const H = 660
const VW = 1440
const SIN = W / VW
const AUTO_MS = 5000

function Coverflow({ templates, cur, go }) {
  const [sc, setSc] = useState(1)
  const stageRef = useRef(null)
  const n = templates.length

  useEffect(() => {
    // phones: nearly full width; larger screens: at most 740px wide and never taller than 56% of the window
    const layout = () => setSc(innerWidth < 640 ? (innerWidth * 0.92) / W : Math.min(740, innerWidth * 0.6, (innerHeight * 0.56 * W) / H) / W)
    layout()
    addEventListener('resize', layout)
    return () => removeEventListener('resize', layout)
  }, [])

  const sx = useRef(null)
  const onDown = (e) => { sx.current = e.clientX }
  const onUp = (e) => {
    if (sx.current === null) return
    const dx = e.clientX - sx.current
    sx.current = null
    if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1))
  }

  return (
    <div className="reveal relative" style={{ width: '100vw', marginLeft: 'calc(50% - 50vw)' }}>
      <div
        ref={stageRef}
        className="cf-stage relative mx-auto overflow-hidden pt-2"
        style={{ height: Math.round(H * sc + 8) }}
        aria-roledescription="carousel"
        aria-label="AuthorsARC website templates"
        onPointerDown={onDown}
        onPointerUp={onUp}
      >
        <div className="cf-track" style={{ width: W, marginLeft: -W / 2 }}>
          {templates.map((d, k) => {
            let o = k - cur
            if (o > n / 2) o -= n
            if (o < -n / 2) o += n
            const a = Math.abs(o)
            return (
              <div
                key={d.id}
                className={'cf-win' + (a === 0 ? ' is-active' : '')}
                role="group"
                aria-label={`${d.name} template`}
                onClick={() => k !== cur && go(k)}
                style={{
                  width: W, height: H,
                  transform: `translateX(${o * W * sc * 0.8}px) translateZ(${-a * 260}px) rotateY(${o * 22}deg) scale(${sc * (a ? 0.86 : 1)})`,
                  opacity: a > 1 ? 0 : 1,
                  filter: a ? 'brightness(.85)' : 'none',
                  zIndex: 10 - a,
                  pointerEvents: a > 1 ? 'none' : 'auto',
                }}
              >
                <div className="cf-bar">
                  <i style={{ background: '#FF5F57' }} /><i style={{ background: '#FEBC2E' }} /><i style={{ background: '#28C840' }} />
                  <span className="mx-auto text-[14px] text-stone-500 font-mono bg-white rounded-full px-4 py-0.5 border border-stone-200">{d.demo ? d.demo.replace('https://', '') : 'Coming soon'}</span>
                  <span className="text-[13px] font-semibold uppercase tracking-wider text-stone-500">{d.name}</span>
                </div>
                <div className="cf-view" style={{ position: 'relative', height: H - 36, overflow: 'hidden', background: '#f4f4f4' }}>
                  {d.demo ? <iframe
                    src={d.demo}
                    title={`${d.name} template preview`}
                    loading="lazy"
                    style={{ width: VW, height: (H - 36) / SIN, border: 0, transform: `scale(${SIN})`, transformOrigin: '0 0', pointerEvents: a === 0 ? 'auto' : 'none' }}
                  /> : <img src={d.image.src} alt={d.image.alt} loading="lazy" className="size-full object-cover object-top" />}
                  <div className="cf-shield" style={{ position: 'absolute', inset: 0, display: a === 0 ? 'none' : 'block' }} />
                </div>
              </div>
            )
          })}
        </div>
        {n > 1 && <button onClick={() => go(cur - 1)} aria-label="Previous template" className="cf-arrow left-[3%] sm:left-[max(3%,calc(50%-520px))]"><ChevronLeft aria-hidden="true" /></button>}
        {n > 1 && <button onClick={() => go(cur + 1)} aria-label="Next template" className="cf-arrow right-[3%] sm:right-[max(3%,calc(50%-520px))]"><ChevronRight aria-hidden="true" /></button>}
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-sand to-transparent" />
    </div>
  )
}

const featureCards = [
  ['devices', 'Fully responsive', 'Flawless on phones, tablets and desktops.', '0s'],
  ['shopping_cart', 'Buy-link buttons', 'Amazon, Bookshop, B&N, Apple Books and more.', '0.05s'],
  ['mark_email_read', 'Reader signup form', 'Grow your list with a built-in newsletter capture.', '0.1s'],
  ['search', 'SEO-ready pages', 'Clean markup and metadata for every book page.', '0.15s'],
  ['bolt', 'Lightning fast', 'Global hosting and SSL, included.', '0.2s'],
  ['swap_horiz', 'Switch anytime', 'Change styles with one click, no rebuild.', '0.25s'],
]

function Slider({ templates, cur, setCur }) {
  const count = templates.length
  const timer = useRef(null)
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

  const stop = () => clearInterval(timer.current)
  const start = useCallback(() => {
    clearInterval(timer.current)
    if (!reduce && count > 1) timer.current = setInterval(() => setCur((c) => (c + 1) % count), AUTO_MS)
  }, [reduce, count, setCur])
  useEffect(() => { start(); return stop }, [start])

  const go = (i) => { setCur((i + count) % count); start() }
  const d = templates[cur]

  return (
    <>
      <div className="reveal -mx-5 mb-6 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:mb-10 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
        {templates.map((t, i) => (
          <button key={t.id} onClick={() => go(i)} className={'shrink-0 px-4 py-1.5 rounded-full text-[13px] font-medium border transition sm:px-5 sm:py-2 sm:text-sm ' + (i === cur ? 'bg-ink text-white border-ink' : 'bg-white border-sand hover:border-ink')}>{t.name}{t.status === 'soon' && <span className="ml-1.5 text-[11px] opacity-70">soon</span>}</button>
        ))}
      </div>

      <Coverflow templates={templates} cur={cur} go={go} />

      <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:mt-10 sm:gap-4">
        <div className="flex items-center gap-2">
          {templates.map((t, j) => (
            <button key={t.id} aria-label={t.name} onClick={() => go(j)} className={'h-2 rounded-full transition-all ' + (j === cur ? 'w-8 bg-rust' : 'w-2 bg-stone-300 hover:bg-stone-400')} />
          ))}
        </div>
        <span className="font-mono text-xs text-stone-500">{cur + 1} / {count}</span>
        <span className="hidden sm:block w-24 h-1 rounded-full bg-sand overflow-hidden" aria-hidden="true"><span key={cur} className="cf-progress block h-full rounded-full bg-rust" style={{ animationDuration: `${AUTO_MS}ms` }} /></span>
        {d.demo && <a href={d.demo} target="_blank" rel="noopener" className="btn-roll rounded-full bg-ink text-white px-5 py-2.5 text-[13px] font-semibold hover:bg-forest transition flex items-center gap-2 sm:px-6 sm:py-3 sm:text-sm"><RollLabel icon={ArrowUpRight} up>Open live template</RollLabel></a>}
      </div>
    </>
  )
}

/** Only the slider, for other pages. */
export function TemplateSlider() {
  const { templates } = useOffers()
  const [cur, setCur] = useState(0)
  return templates.length > 0 && <Slider templates={templates} cur={cur} setCur={setCur} />
}

export default function Templates({ c }) {
  const { templates } = useOffers()
  const [cur, setCur] = useState(0)
  if (templates.length === 0) return null
  const x = templates[cur]

  return (
    <section id="styles-slider" className="relative bg-[#F2EADD] px-5 pb-14 pt-14 overflow-hidden sm:px-6 md:pb-28 md:pt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-4xl mx-auto mb-8 reveal md:mb-12">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className="font-serif text-[29px] sm:text-[38px] md:text-[56px] lg:text-[72px] leading-[1.15] mt-2 font-semibold text-ink" style={{ textWrap: 'balance' }}><Rich>{c.heading}</Rich></h2>
          <p className="text-ink/80 mt-3 text-[15.5px] sm:mt-4 sm:text-[17px] md:text-[20px] leading-[1.5] max-w-3xl mx-auto">{c.text}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-1.5 text-[12px] font-medium text-stone-700 sm:mt-6 sm:gap-2.5 sm:text-[13px]">
            {c.ticks.map((t, i) => (
              <span key={i} className="inline-flex items-center gap-1 rounded-full border border-sand bg-white px-2.5 py-1 sm:gap-1.5 sm:px-3.5 sm:py-1.5"><span className="material-symbols-outlined text-rust text-[14px] sm:text-[16px]">check_circle</span>{t}</span>
            ))}
          </div>
        </div>

        <Slider templates={templates} cur={cur} setCur={setCur} />

        {/* style details */}
        <div className="mt-10 grid grid-cols-2 gap-3 max-w-5xl mx-auto sm:gap-5 md:mt-16 lg:grid-cols-3">
          <div className="card spot col-span-2 p-5 reveal sm:p-7 lg:col-span-1">
            <span className="text-[12px] font-semibold uppercase tracking-[.16em] text-rust">Best for</span>
            <h4 className="font-serif text-[20px] font-semibold mt-1.5 leading-snug sm:mt-2 sm:text-2xl">{x.best}</h4>
            <p className="text-sm text-ink/60 mt-2 leading-relaxed">{x.text}</p>
          </div>
          <div className="card spot p-4 reveal sm:p-7" style={{ '--d': '.1s' }}>
            <span className="text-[10.5px] font-semibold uppercase tracking-[.14em] text-rust sm:text-[12px] sm:tracking-[.16em]">Colour palette</span>
            <div className="flex gap-2 mt-3 sm:gap-3 sm:mt-4">
              {x.colors.map((c) => <span key={c} className="size-8 rounded-full border border-stone-200 shadow-inner sm:size-12" style={{ background: c }} />)}
            </div>
            <p className="text-[12px] text-ink/60 mt-3 leading-snug sm:text-sm sm:mt-4 sm:leading-relaxed">{x.colorsText}</p>
          </div>
          <div className={cn('card spot p-4 reveal sm:p-7', x.touches.length === 0 && 'hidden')} style={{ '--d': '.2s' }}>
            <span className="text-[10.5px] font-semibold uppercase tracking-[.14em] text-rust sm:text-[12px] sm:tracking-[.16em]">Signature touches</span>
            <ul className="mt-2.5 space-y-1.5 text-[12px] leading-snug text-stone-700 sm:mt-3 sm:space-y-2.5 sm:text-sm">
              {x.touches.map((t) => <li key={t} className="flex items-start gap-1.5 sm:items-center sm:gap-2.5"><span className="material-symbols-outlined text-forest text-[15px] sm:text-[18px]">check_circle</span>{t}</li>)}
            </ul>
          </div>
        </div>

        {/* every style includes */}
        <div className="mt-12 text-center max-w-2xl mx-auto reveal md:mt-20">
          <h3 className="font-serif text-[24px] sm:text-3xl md:text-[40px] font-semibold"><Rich>{c.moreHeading}</Rich></h3>
          <p className="text-ink/60 mt-2 text-[14.5px] sm:mt-3 sm:text-base">{c.moreText}</p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-2.5 max-w-5xl mx-auto sm:mt-10 sm:gap-4 lg:grid-cols-3">
          {featureCards.map(([icon, title, text, delay]) => (
            <div key={title} className="card spot flex flex-col gap-2.5 p-4 reveal sm:flex-row sm:gap-4 sm:p-5" style={{ '--d': delay }}>
              <span className="shrink-0 size-9 rounded-xl bg-forest text-gold grid place-items-center sm:size-11"><span className="material-symbols-outlined text-[20px] sm:text-[24px]">{icon}</span></span>
              <div><h5 className="font-semibold text-[13.5px] leading-tight sm:text-sm">{title}</h5><p className="text-[12px] leading-snug text-ink/60 mt-1">{text}</p></div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center reveal md:mt-12"><a href="/get-started" className="btn-ink font-serif text-[16px] font-semibold"><InkFill>{c.button}</InkFill></a></div>
      </div>
    </section>
  )
}
