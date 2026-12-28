'use client'

import { Fragment, useEffect, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { AriaNote, Body, CtaButton, Eyebrow, GhostButton, TextLink, Title } from '@/components/brand/Brand'
import { AriaFaq } from '@/features/marketing/components/Sections'
import { MarketingPage } from '@/features/marketing/components/PageParts'
import { Inline, Rich } from '@/content/Rich'
import { cn } from '@/lib/utils'

/* Texts and pictures: src/content/ourStory.js and the admin area. */
const SAND = 'bg-[#F2EADD]'

/** Counts up to `to` once it scrolls into view. */
function CountUp({ to }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    let raf = 0
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(to); return undefined }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (t) => {
        const p = Math.min(1, (t - t0) / 1400)
        setN(Math.round(to * (1 - (1 - p) ** 3)))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); if (raf) cancelAnimationFrame(raf) }
  }, [to])
  return <span ref={ref}>{n}</span>
}

/** Headline that arrives word by word. Words between *stars* shine. */
function Words({ children }) {
  let n = -1
  const words = (text, className) => text.split(' ').filter(Boolean).map((w) => {
    n += 1
    return <span key={n} className="fade-up inline-block" style={{ '--d': `${(n * 0.07).toFixed(2)}s` }}><span className={className}>{w}</span>&nbsp;</span>
  })
  return children.split('\n').map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      <span className={cn(line.length <= 32 && 'md:whitespace-nowrap')}>{line.split(/\*([^*]+)\*/).map((part, k) => <Fragment key={k}>{words(part, k % 2 ? 'story-shine' : undefined)}</Fragment>)}</span>
    </Fragment>
  ))
}

/** Where the pictures float: left, middle, right. */
const SPOTS = [['left-[4%] top-8', '-6deg', '0s'], ['left-[35.5%] top-0 z-10', '0deg', '-2s'], ['right-[4%] top-8', '6deg', '-4s']]

function Hero({ c, parts }) {
  const card = 'floaty absolute overflow-hidden rounded-[22px] border-2 border-black bg-white shadow-[0_24px_50px_-24px_rgba(25,26,34,.55)] md:rounded-[28px]'
  const tag = 'absolute bottom-2 left-2 rounded-full border-2 border-black bg-white px-2.5 py-0.5 font-serif text-[11px] font-bold italic text-ink md:bottom-3 md:left-3 md:text-[14px]'
  return (
    <section className="relative overflow-hidden bg-paper px-5 pb-12 pt-28 sm:pb-16 sm:pt-32 md:pb-24 md:pt-40">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-20 size-[480px] rounded-full bg-rust/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-10 size-[420px] rounded-full bg-gold/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl text-center">
        <Eyebrow className="fade-up">{c.eyebrow}</Eyebrow>
        <h1 className="mt-3 font-serif text-[31px] font-semibold leading-[1.1] tracking-[-0.5px] text-ink sm:text-[50px] md:text-[64px]">
          <Words>{c.heading}</Words>
        </h1>
        <div className="fade-up" style={{ '--d': '1s' }}>
          <Body className="mx-auto mt-4 max-w-2xl sm:mt-6">{c.text}</Body>
        </div>
        <div className="fade-up mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8" style={{ '--d': '1.15s' }}>
          {c.button && parts.some((part) => part.type === 'timeline') && <a href="#story-timeline" className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-7 pr-2 font-serif text-[16px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(25,26,34,.7)] transition hover:-translate-y-0.5">
            {c.button}
            <span className="story-pulse grid size-10 place-items-center rounded-full bg-rust"><ArrowDown className="size-5" strokeWidth={2.5} /></span>
          </a>}
          {c.second && <GhostButton to="/how-it-works">{c.second}</GhostButton>}
        </div>

        {c.pictures.length > 0 && (
          <div className="fade-up relative mx-auto mt-10 h-[200px] w-full max-w-[880px] sm:h-[340px] md:h-[420px]" style={{ '--d': '.5s' }}>
            {c.pictures.slice(0, 3).map(({ title, image }, i) => {
              const [place, r, animationDelay] = c.pictures.length === 1 ? SPOTS[1] : SPOTS[i]
              return image.src && (
                <div key={i} className={cn(card, place, 'w-[29%]')} style={{ '--r': r, animationDelay }}>
                  <img src={image.src} alt={image.alt} className="aspect-[3/4] w-full object-cover" />
                  {title && <span className={tag}>{title}</span>}
                </div>
              )
            })}
          </div>
        )}
      </div>

      <div className={cn('relative mx-auto mt-8 grid max-w-4xl gap-2 empty:hidden sm:mt-14 sm:gap-4', { 1: 'max-w-xs', 2: 'grid-cols-2', 3: 'grid-cols-3' }[c.numbers.length])}>
        {c.numbers.map(({ number, title, text }, i) => (
          <div key={i} className="reveal rounded-[18px] border border-black/10 bg-white px-2 py-3.5 text-center transition duration-300 hover:-translate-y-1 hover:border-rust/40 sm:rounded-[24px] sm:p-5" style={{ '--d': `${i * 0.1}s` }}>
            <p className="font-serif text-[30px] font-bold leading-none text-ink sm:text-[48px]">{/^\d{1,6}$/.test(number) ? <CountUp to={Number(number)} /> : number}<span className="block text-[13px] font-semibold text-rust sm:ml-1.5 sm:inline sm:text-[18px]">{title}</span></p>
            <p className="mt-1.5 text-[11.5px] leading-snug text-[#6D7078] sm:mt-2 sm:text-[14px]">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Ribbon({ c: { lines } }) {
  if (lines.length === 0) return null
  const row = Array.from({ length: Math.max(2, Math.ceil(10 / lines.length)) }, () => lines).flat()
  return (
    <div aria-hidden className="overflow-hidden bg-ink py-3 sm:py-4">
      <div className="marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => <span key={`${k}-${i}`} className="flex items-center font-serif text-[16px] font-semibold italic text-white/90 sm:text-[20px] md:text-[24px]"><span className="px-4 sm:px-6">{t}</span><span className="text-gold">✦</span></span>)}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Milestones on one line (stacked on phones). */
function Timeline({ c }) {
  return (
    <section id="story-timeline" className="scroll-mt-20 bg-white px-5 py-14 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal mx-auto max-w-2xl text-center">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Title className="mt-2"><Rich>{c.heading}</Rich></Title>
        </div>
        <ol className="relative mt-9 space-y-6 sm:mt-14 sm:space-y-9 lg:grid lg:gap-5 lg:space-y-0 lg:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]" style={{ '--n': c.milestones.length }}>
          <span aria-hidden className="absolute bottom-2 left-[9px] top-2 w-[3px] rounded-full bg-gradient-to-b from-rust via-gold to-rust/30 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[9px] lg:h-[3px] lg:w-auto lg:bg-gradient-to-r" />
          {c.milestones.map(({ when, title, text }, i) => (
            <li key={i} className="reveal relative pl-9 lg:pl-0 lg:pt-10" style={{ '--d': `${i * 0.1}s` }}>
              <span className={cn('absolute left-0 top-1 size-[21px] rounded-full border-[4px] border-white shadow-[0_0_0_2px_rgba(240,91,69,.5)] lg:top-0', i === c.milestones.length - 1 ? 'story-pulse bg-rust' : 'bg-gold')} />
              <p className="text-[12px] font-bold uppercase tracking-[2px] text-rust">{when}</p>
              <p className="mt-1 font-serif text-[18px] font-semibold leading-tight text-ink sm:text-[20px]">{title}</p>
              <p className="mt-1 text-[14px] leading-snug text-[#6D7078] sm:mt-2 sm:text-[14.5px]">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const isChapter = (part) => part.own && ['paul', 'aria', 'arc'].includes(part.type)
/** A story chapter: picture on one side (stays in view while you read), the text on a timeline rail on the other. Numbered in the order they are on the page; every second one has its picture on the right. */
function Chapter({ id, copy, c, parts }) {
  const num = parts.filter(isChapter).findIndex((part) => part.id === id) + 1
  const flip = num % 2 === 0
  return (
    <section id={copy ? undefined : id} className={cn('relative scroll-mt-20 overflow-clip px-5 py-14 md:py-28', flip && SAND)}>
      <span aria-hidden className={cn('pointer-events-none absolute top-6 select-none font-serif text-[150px] font-bold leading-none text-rust/[0.07] sm:text-[200px] md:text-[320px]', flip ? 'left-4' : 'right-4')}>{num}</span>
      <div className="relative mx-auto grid max-w-6xl items-start gap-9 md:grid-cols-[.85fr_1.15fr] md:gap-16">
        <div className={cn('md:sticky md:top-24', flip && 'md:order-2')}>
          {c.image.src && <figure className={cn(flip ? 'reveal-r' : 'reveal-l', 'relative mx-auto w-full max-w-[250px] sm:max-w-[400px]')}>
            <div aria-hidden className={cn('absolute -inset-2 rounded-[32px] opacity-80 sm:-inset-3 sm:rounded-[44px]', flip ? 'rotate-3 bg-gold/20' : '-rotate-3 bg-rust/10')} />
            <img src={c.image.src} alt={c.image.alt} loading="lazy" className="relative block aspect-[4/5] max-h-[62vh] w-full rounded-[26px] border-2 border-black object-cover object-top shadow-[0_30px_60px_-30px_rgba(25,26,34,.55)] sm:aspect-auto sm:rounded-[36px]" />
            {c.caption && <figcaption className="relative -mx-6 -mt-5 rounded-2xl border-2 border-black bg-white px-3 py-2.5 text-center font-serif text-[13px] font-bold leading-snug text-ink shadow-[4px_5px_0_0_rgba(0,0,0,.1)] sm:mx-0 sm:-mt-6 sm:ml-4 sm:mr-2 sm:px-4 sm:py-3 sm:text-[14px] md:ml-6 md:text-[16px]">{c.caption}</figcaption>}
          </figure>}
        </div>
        <div>
          <div className="reveal">
            <span className="inline-block rounded-full bg-rust/10 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[1.5px] text-rust sm:px-3 sm:py-1 sm:text-[12px] sm:tracking-[2px]">Chapter {num}{c.eyebrow && ` · ${c.eyebrow}`}</span>
            <Title className="mt-2 sm:mt-3"><Rich>{c.heading}</Rich></Title>
          </div>
          {/* the timeline rail: every block of the story gets its own marker */}
          <div className="relative mt-6 space-y-5 pl-6 sm:mt-8 sm:space-y-6 sm:pl-7 md:pl-9">
            <span aria-hidden className="absolute bottom-2 left-0 top-2 w-[3px] rounded-full bg-gradient-to-b from-rust via-gold to-rust/20" />
            {c.story.map((piece, i) => (
              <div key={i} className="reveal relative">
                <span aria-hidden className="absolute -left-[30px] top-[7px] size-[15px] rounded-full border-[3px] border-white bg-rust shadow-[0_0_0_2px_rgba(240,91,69,.35)] sm:-left-[35px] sm:top-[9px] md:-left-[43px]" />
                <Piece {...piece} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const List = ({ items }) => (
  <ul className="flex flex-wrap gap-1.5 py-1 sm:gap-2">
    {items.map((t, i) => <li key={i} className="reveal rounded-full border border-black/10 bg-white px-3 py-1 text-[13.5px] font-medium text-ink shadow-sm sm:px-4 sm:py-1.5 sm:text-[15px] md:text-[16px]" style={{ '--d': `${i * 0.06}s` }}>{t}</li>)}
  </ul>
)

function ArcPath({ items }) {
  return (
    <ol className="relative flex flex-wrap items-center gap-1.5 py-2 sm:gap-y-3 sm:py-3">
      {items.map((t, i) => (
        <li key={i} className="reveal flex items-center gap-1.5" style={{ '--d': `${i * 0.12}s` }}>
          {i > 0 && <span aria-hidden className="hidden h-[2px] w-4 rounded-full bg-gradient-to-r from-rust to-gold sm:block md:w-6" />}
          <span className={cn('rounded-full px-3 py-1 font-serif text-[14px] font-semibold sm:px-3.5 sm:py-1.5 sm:text-[15px] md:text-[17px]', i === 0 ? 'bg-rust text-white shadow-[0_8px_18px_-8px_rgba(240,91,69,.8)]' : i === items.length - 1 ? 'bg-ink text-white' : 'border border-black/10 bg-white text-ink')}>{t}</span>
        </li>
      ))}
    </ol>
  )
}

const itemsOf = (text) => text.split('\n').map((line) => line.trim()).filter(Boolean)
const BIG = 'font-serif font-semibold leading-snug text-ink'
/** One piece of a chapter; the kinds are in src/content/ourStory.js. */
function Piece({ kind, title }) {
  switch (kind) {
    case 'big': return <p className={cn(BIG, 'whitespace-pre-line text-[20px] sm:text-[24px] md:text-[30px]', /^\*[^*]+\*$/.test(title) && 'italic')}><Rich>{title}</Rich></p>
    case 'shine': return <p className={cn(BIG, 'text-[19px] sm:text-[22px] md:text-[28px]')}><Rich mark="story-shine">{title}</Rich></p>
    case 'quote': return <AriaNote textClass="md:text-[21px]">{title}</AriaNote>
    case 'list': return <List items={itemsOf(title)} />
    case 'path': return <ArcPath items={itemsOf(title)} />
    default: return <Body className="whitespace-pre-line"><Inline>{title}</Inline></Body>
  }
}

const Faq = () => <AriaFaq place="onStory" />
const Ending = ({ c }) => (
  <section className="relative overflow-hidden bg-white px-5 py-14 text-center sm:py-24 md:py-32">
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 size-[560px] -translate-x-1/2 rounded-full bg-rust/10 blur-3xl" />
    <div aria-hidden className="pointer-events-none absolute -right-20 bottom-0 size-[360px] rounded-full bg-gold/20 blur-3xl" />
    <div className="reveal relative mx-auto max-w-3xl">
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <Body className="mt-5">{c.text}</Body>
      <h2 className="mt-5 font-serif text-[32px] font-bold leading-tight text-ink sm:mt-7 sm:text-[40px] md:text-[64px]"><Rich mark="story-shine">{c.heading}</Rich></h2>
      {c.quote && <AriaNote className="mx-auto mt-5 max-w-xl sm:mt-6" textClass="md:text-[21px]">{c.quote}</AriaNote>}
      <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:mt-10 sm:flex-row sm:gap-5">
        <CtaButton />
        <TextLink to="/how-it-works">See How It Works</TextLink>
      </div>
    </div>
  </section>
)

const SECTIONS = { hero: Hero, ribbon: Ribbon, timeline: Timeline, paul: Chapter, aria: Chapter, arc: Chapter, faq: Faq, ending: Ending }

export default function OurStory({ parts }) {
  return <MarketingPage sections={SECTIONS} parts={parts} />
}
