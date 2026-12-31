'use client'

import { ArrowDown, Plus, ArrowRight } from 'lucide-react'
import { StyleBrowser } from '@/features/marketing/components/Templates'
import { AriaFrame, AriaNote, Body, CtaButton, DemoLink, Eyebrow, PageHero, TextLink, Title } from '@/components/brand/Brand'
import { MarketingPage } from '@/features/marketing/components/PageParts'
import { AriaFaq, ClosingCta, NobodyTellsYou } from '@/features/marketing/components/Sections'
import { useOffers } from '@/content/ContentProvider'
import { Rich } from '@/content/Rich'
import { cn } from '@/lib/utils'

/* Texts and pictures: src/content/howItWorks.js and the admin area. */

function Hero({ c, parts }) {
  const chapters = parts.find((part) => part.type === 'journey')?.texts.chapters
  return (
    <PageHero eyebrow={c.eyebrow} title={<Rich wide>{c.heading}</Rich>}>
      <Body className="mx-auto mt-5 max-w-2xl">{c.text}</Body>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
        <CtaButton />
        {c.second && chapters && <a href="#journey" className="group inline-flex items-center gap-3 rounded-full border border-ink/20 bg-white py-2 pl-6 pr-2 font-serif text-[16px] font-semibold text-ink transition hover:-translate-y-0.5">{c.second}<span className="grid size-9 place-items-center rounded-full bg-ink text-white transition group-hover:translate-y-0.5"><ArrowDown className="size-4" strokeWidth={2.5} /></span></a>}
      </div>
      <DemoLink quiet className="mt-2" />
      {chapters && <ol className="mx-auto mt-7 flex max-w-3xl flex-wrap items-center justify-center gap-1.5 sm:mt-10 sm:gap-2">
        {chapters.map(({ label }, i) => (
          <li key={i} className="flex items-center gap-2">
            <a href={`#chapter-${i + 1}`} className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white py-1 pl-1.5 pr-3 text-[13px] font-semibold text-ink transition hover:border-rust/50 sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[14px]"><span className="grid size-5 place-items-center rounded-full bg-rust text-[11px] text-white">{i + 1}</span>{label}</a>
            {i < chapters.length - 1 && <ArrowRight aria-hidden="true" className="hidden size-4 text-ink/35 sm:block" />}
          </li>
        ))}
      </ol>}
    </PageHero>
  )
}

const Journey = ({ c }) => (
  <section id="journey" className="relative scroll-mt-24 overflow-hidden bg-paper px-5 pb-14 md:pb-28">
    <div className="reveal mx-auto max-w-2xl text-center">
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <p className="mt-2 font-serif text-[20px] font-semibold leading-snug text-ink sm:text-[24px] md:text-[32px]"><Rich>{c.heading}</Rich></p>
    </div>

    <div className="relative mx-auto mt-10 max-w-6xl md:mt-16">
      {/* the thread that ties the chapters together */}
      <div aria-hidden className="absolute bottom-0 left-[17px] top-2 w-[3px] rounded-full bg-gradient-to-b from-rust via-gold to-rust/20 sm:left-[22px] md:left-1/2 md:-translate-x-1/2" />
      <div className="space-y-12 md:space-y-24">
        {c.chapters.map(({ label, title, text, quote, image }, i) => (
          <article key={i} id={`chapter-${i + 1}`} className="relative grid scroll-mt-28 items-center gap-4 pl-11 sm:gap-6 sm:pl-14 md:grid-cols-2 md:gap-20 md:pl-0">
            <span className="absolute left-0 top-1 z-10 grid size-[37px] place-items-center rounded-full border-[3px] border-paper bg-rust font-serif text-[16px] font-bold text-white shadow-[0_8px_20px_-6px_rgba(240,91,69,.7)] sm:size-[46px] sm:text-[20px] md:left-1/2 md:top-1/2 md:size-14 md:-translate-x-1/2 md:-translate-y-1/2 md:text-[24px]">{i + 1}</span>
            <div className={cn('relative mx-auto w-full max-w-[230px] sm:max-w-[420px]', i % 2 === 1 && 'md:order-2')}>
              <div aria-hidden className={cn('absolute -inset-2 -z-0 rounded-[32px] opacity-70 sm:-inset-3 sm:rounded-[40px]', i % 2 ? 'bg-gold/20' : 'bg-rust/10', i % 2 ? 'rotate-2' : '-rotate-2')} />
              <AriaFrame src={image.src} alt={image.alt} className="relative" imgClass="aspect-[4/5]" bare />
            </div>
            <div className={cn('rounded-[22px] border border-black/10 bg-white p-5 shadow-[0_30px_70px_-45px_rgba(25,26,34,.5)] sm:rounded-[28px] sm:p-6 md:p-8', i % 2 === 1 ? 'reveal-l' : 'reveal-r')}>
              <span className="inline-block rounded-full bg-rust/10 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[1.5px] text-rust sm:px-3 sm:py-1 sm:text-[12px] sm:tracking-[2px]">Chapter {i + 1} · {label}</span>
              <h2 className="mt-2 font-serif text-[22px] font-semibold leading-tight text-ink sm:mt-3 sm:text-[28px] md:text-[36px]">{title}</h2>
              <Body className="mt-2 text-[15px] sm:mt-3 md:text-[18px]">{text}</Body>
              {quote && <AriaNote className="mt-4 sm:mt-5" textClass="md:text-[19px]">{quote}</AriaNote>}
            </div>
          </article>
        ))}
      </div>
      {c.closing && <div className="relative mt-10 flex justify-center md:mt-20">
        <span className="rounded-full bg-ink px-5 py-2.5 font-serif text-[15px] font-semibold text-white sm:px-6 sm:py-3 sm:text-[16px] md:text-[18px]">{c.closing}</span>
      </div>}
    </div>
  </section>
)

const Look = ({ c }) => useOffers().templates.length > 0 && (
  <section id="styles" className="scroll-mt-16 overflow-hidden bg-[#F2EADD] px-5 py-14 md:py-24">
    <div className="mx-auto max-w-6xl">
      <div className="reveal mx-auto max-w-2xl text-center">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <Title className="mt-2"><Rich>{c.heading}</Rich></Title>
      </div>
      <div className="mt-8 md:mt-12"><StyleBrowser c={c} /></div>
    </div>
  </section>
)

const Grow = ({ c }) => (
  <section className="bg-paper px-5 py-14 md:py-24">
    <div className="mx-auto max-w-6xl">
      <div className="reveal max-w-2xl">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <Title className="mt-2"><Rich>{c.heading}</Rich></Title>
        <Body className="mt-4">{c.text}</Body>
      </div>
      {/* the five cards and the picture share one row, so they are the same height */}
      <div className={cn('mt-7 grid items-stretch gap-6 sm:mt-9 md:gap-8', c.image.src && 'md:grid-cols-[1.2fr_.8fr]')}>
        <ul className="grid grid-cols-2 gap-2.5 sm:gap-3">
          {c.points.map(({ title, text }, i) => (
            <li key={i} className={cn('rounded-2xl border border-black/10 bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-rust/40 sm:p-5', c.points.length % 2 === 1 && i === c.points.length - 1 && 'col-span-2')}>
              <span className="grid size-7 place-items-center rounded-full bg-rust text-white sm:size-8"><Plus className="size-3.5 sm:size-4" strokeWidth={3} /></span>
              <p className="mt-2 font-serif text-[16px] font-semibold leading-tight text-ink sm:mt-3 sm:text-[18px]">{title}</p>
              <p className="mt-1 text-[13.5px] leading-snug text-[#6D7078] sm:text-[15px]">{text}</p>
            </li>
          ))}
        </ul>
        <AriaFrame src={c.image.src} alt={c.image.alt} className="mx-auto h-full w-full max-w-[260px] sm:max-w-[420px] md:max-w-none" imgClass="aspect-[4/5] md:aspect-auto md:h-full" />
      </div>
      <div className="reveal mt-8 text-center sm:mt-10 sm:text-left">
        <p className="font-serif text-[21px] font-semibold text-ink sm:text-[24px] md:text-[30px]">{c.closing}</p>
        <div className="mt-5 flex flex-col items-center gap-4 sm:flex-row sm:items-center">
          <CtaButton />
          <DemoLink />
          <TextLink to="/free-resources">Free Resources</TextLink>
        </div>
      </div>
    </div>
  </section>
)

const Faq = () => <AriaFaq place="onHowItWorks" />
const Closing = ({ c }) => <ClosingCta note={c.note} />

const SECTIONS = { hero: Hero, journey: Journey, look: Look, nobody: NobodyTellsYou, grow: Grow, faq: Faq, closing: Closing }

export default function HowItWorks({ parts }) {
  return <MarketingPage sections={SECTIONS} parts={parts} />
}
