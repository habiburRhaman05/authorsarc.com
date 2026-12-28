'use client'

import { useRef, useState } from 'react'
import { HomeStories } from './VideoStories'
import { InkFill } from '@/components/brand/ButtonEffects'
import { ChevronDown, ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { joinNewsletter } from '@/features/marketing/api'
import PlanCards from './PlanCards'
import ReviewsMarquee from './ReviewsMarquee'
import { useFaqs, useHome, useOffers, useReviews } from '@/content/ContentProvider'
import { Paragraphs, Rich } from '@/content/Rich'
import { AriaFrame, Body, CtaButton, Eyebrow, Lead, TextLink, Title } from '@/components/brand/Brand'

/* Homepage sections. Layout and sizes follow authorsarc.com (the client's own site). c: the texts and pictures of the section, edited
   in the admin area; the built-in ones are in src/content/home.js. */

const SAND = 'bg-[#F2EADD]'

// ---------- Join the ARC: Aria and Paul stand up out of the card, one short form beside them ----------
export function JoinTheArc({ c }) {
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true); setError('')
    try {
      await joinNewsletter(String(form.get('name') || ''), String(form.get('email') || ''))
      setDone(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <section className="bg-paper px-4 pb-14 pt-16 sm:px-5 md:pb-24 md:pt-20">
      <div className="reveal relative mx-auto grid max-w-[1160px] rounded-[28px] bg-[#FFE0D3] md:rounded-[40px] lg:grid-cols-[420px_1fr] xl:grid-cols-[470px_1fr]">
        <div className="relative mx-auto -mt-14 h-[230px] w-[290px] overflow-hidden sm:h-[270px] sm:w-[340px] lg:absolute lg:bottom-0 lg:left-3 lg:mt-0 lg:h-[calc(100%+72px)] lg:w-[425px] lg:rounded-bl-[28px] xl:left-6 xl:w-[460px]">
          <img src={c.image.src} alt={c.image.alt} className="w-full max-w-none lg:-ml-[48px] lg:w-[510px] xl:-ml-[50px] xl:w-[545px]" />
        </div>
        <div className="relative mx-2 mb-2 rounded-[22px] bg-[#FFF5EF] px-4 pb-7 pt-6 text-center sm:px-9 sm:pb-9 sm:pt-8 md:rounded-[32px] lg:col-start-2 lg:m-0 lg:rounded-none lg:bg-transparent lg:py-11 lg:pl-7 lg:pr-10 lg:text-left xl:py-14 xl:pr-14">
          <Eyebrow className="md:text-[15px]">{c.eyebrow}</Eyebrow>
          {done ? (
            <div role="status" className="lg:min-h-[250px]">
              <h2 className="mt-2 font-serif text-[29px] font-semibold leading-[1.12] text-ink sm:text-[38px] lg:text-[46px]">{c.doneHeading}</h2>
              <p className="mt-3 text-[16px] leading-[1.55] text-ink/75 sm:text-[18px]">{c.doneText}</p>
            </div>
          ) : (
            <>
              <h2 className="mt-2 font-serif text-[29px] font-semibold leading-[1.12] tracking-[-0.5px] text-ink sm:text-[38px] lg:text-[46px]"><Rich mark="italic text-rustdeep" short="whitespace-nowrap">{c.heading}</Rich></h2>
              <p className="mx-auto mt-3 max-w-[36rem] text-[16px] leading-[1.55] text-ink/75 sm:text-[18px] lg:mx-0">{c.text}</p>
              <form onSubmit={submit} className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:mt-7 xl:grid-cols-[1fr_1.15fr_auto]">
                <label><span className="sr-only">Full name</span><input required name="name" autoComplete="name" placeholder="Your full name" className="h-[50px] w-full rounded-full border border-ink/10 sm:h-[54px] bg-white px-5 text-[16px] text-ink placeholder:text-ink/50 focus:border-rust focus:outline-none focus:ring-2 focus:ring-rust/25" /></label>
                <label><span className="sr-only">Email</span><input required type="email" name="email" autoComplete="email" placeholder="your@email.com" className="h-[50px] w-full rounded-full border border-ink/10 sm:h-[54px] bg-white px-5 text-[16px] text-ink placeholder:text-ink/50 focus:border-rust focus:outline-none focus:ring-2 focus:ring-rust/25" /></label>
                <button disabled={busy} className="btn-ink w-full whitespace-nowrap font-serif text-[16px] font-semibold disabled:opacity-60 sm:col-span-2 xl:col-span-1"><InkFill>{busy ? 'Joining…' : c.button}</InkFill></button>
              </form>
              {error && <p role="alert" className="mt-3 text-[14px] font-medium text-red-800">{error}</p>}
              <p className="mt-4 text-[13.5px] text-ink/70 sm:text-[14px]">{c.note}</p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

// ---------- The part nobody tells you ----------
// One continuous curve like hers: gray while writing/publishing, coral dip at "get discovered", gold climb to "grow".
const STOPS = [['Write', 60, 150, '#191A22'], ['Prepare', 260, 95, '#6D7078'], ['Publish', 460, 150, '#6D7078'], ['Get discovered', 640, 185, '#F05B45'], ['Build readers', 850, 95, '#E7B44A'], ['Grow', 1040, 150, '#E7B44A']]
function JourneyCurve() {
  const ref = useRef(null)
  const nudge = (d) => ref.current?.scrollBy({ left: d * 220, behavior: 'smooth' })
  return (
    <div className="reveal relative mx-auto mt-14 max-w-5xl">
      <div ref={ref} className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <svg viewBox="0 0 1100 230" className="mx-auto block min-w-[720px]" role="img" aria-label="The author journey: write, prepare, publish, get discovered, build readers, grow">
          <path pathLength="1" className="dash-line" d="M60 150 C 140 90, 200 95, 260 95 S 400 120, 460 150" fill="none" stroke="#A9A7A1" strokeWidth="3" strokeLinecap="round" />
          <path pathLength="1" className="dash-line" style={{ animationDelay: '.5s' }} d="M460 150 C 520 180, 590 190, 640 185" fill="none" stroke="#F05B45" strokeWidth="3" strokeLinecap="round" />
          <path pathLength="1" className="dash-line" style={{ animationDelay: '.8s' }} d="M640 185 C 720 175, 780 95, 850 95 S 990 115, 1040 150" fill="none" stroke="#E7B44A" strokeWidth="3" strokeLinecap="round" />
          {STOPS.map(([label, x, y, col]) => (
            <g key={label}>
              <circle cx={x} cy={y} r="8" fill="#FAF7F0" stroke="#191A22" strokeWidth="2" />
              <text x={x} y="40" textAnchor="middle" fill={col} style={{ font: '700 13px "DM Sans", sans-serif', letterSpacing: '1.5px', textTransform: 'uppercase' }}>{label}</text>
            </g>
          ))}
        </svg>
      </div>
      <div className="mt-2 flex justify-center gap-6 text-ink/60 md:hidden">
        <button type="button" onClick={() => nudge(-1)} aria-label="Scroll journey left"><ChevronLeft className="size-5" /></button>
        <button type="button" onClick={() => nudge(1)} aria-label="Scroll journey right"><ChevronRight className="size-5" /></button>
      </div>
    </div>
  )
}

export function NobodyTellsYou({ c }) {
  return (
    <section className="bg-paper px-5 pb-14 pt-14 md:pb-20 md:pt-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal text-center">
          <p className="font-serif text-[14px] font-bold uppercase tracking-[2.5px] text-rust sm:text-[20px] md:text-[32px]">{c.eyebrow}</p>
          <Title className="mx-auto mt-2 max-w-5xl md:text-[59px]"><Rich>{c.heading}</Rich></Title>
        </div>
        <div className="mt-8 grid items-center gap-8 md:mt-12 md:grid-cols-[1.15fr_1fr] md:gap-14">
          <div className="reveal-l space-y-4 text-center md:space-y-6">
            <Body className="md:text-[24px] md:leading-[1.3]">{c.text}</Body>
            <p className="text-[16px] font-semibold leading-[1.35] text-ink sm:text-[18px] md:text-[24px]">{c.strong}</p>
            <Body className="md:text-[24px] md:leading-[1.3]">{c.more}</Body>
          </div>
          <AriaFrame src={c.image.src} alt={c.image.alt} caption={c.caption} className="mx-auto w-full max-w-[280px] sm:max-w-[380px]" imgClass="aspect-[381/500]" />
        </div>
        <JourneyCurve />
        <div className="reveal mt-8 text-center">
          <h3 className="mx-auto max-w-5xl font-serif text-[23px] font-semibold leading-[1.15] text-ink sm:text-[28px] md:text-[39px]">{c.closing}</h3>
          <Body className="mt-4">{c.closingText}</Body>
        </div>
      </div>
    </section>
  )
}

// ---------- Your first step ----------
export function FirstStep({ c, copy }) {
  return (
    <section id={copy ? undefined : 'how'} className={cn(SAND, 'px-5 py-14 md:py-24')}>
      <div className="mx-auto grid max-w-6xl items-start gap-9 md:grid-cols-[1fr_1.05fr] md:gap-16">
        <div className="reveal-l">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Title className="mt-2"><Rich>{c.heading}</Rich></Title>
          <Lead className="mt-4 sm:mt-5">{c.lead}</Lead>
          <Body className="mt-4 md:text-[19px]">{c.text}</Body>
          <ol className="mt-6 space-y-4 sm:mt-8 sm:space-y-6">
            {c.steps.map(({ title, text }, i) => (
              <li key={i}>
                <p className="flex items-baseline gap-2.5 font-serif text-[20px] font-semibold leading-tight text-black sm:gap-3 sm:text-[26px] md:text-[32px]"><span className="text-[17px] text-gold sm:text-[22px] md:text-[26px]">0{i + 1}</span>{title}</p>
                <Body className="mt-1 md:text-[19px]">{text}</Body>
              </li>
            ))}
          </ol>
          <div className="mt-7 flex flex-col items-start gap-3 sm:mt-8 sm:gap-4">
            <CtaButton />
            <TextLink href="#styles-slider">See the website styles</TextLink>
          </div>
        </div>
        <AriaFrame src={c.image.src} alt={c.image.alt} caption={c.caption} className="w-full md:sticky md:top-28" imgClass="aspect-[549/413]" />
      </div>
    </section>
  )
}

// ---------- More than a website ----------
export function MoreThanWebsite({ c }) {
  return (
    <section className="bg-paper px-5 py-14 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-9 md:grid-cols-[.85fr_1fr] md:gap-16">
        <AriaFrame src={c.image.src} alt={c.image.alt} caption={c.caption} className="order-2 mx-auto w-full max-w-[260px] sm:max-w-[463px] md:order-1" imgClass="aspect-[463/700]" />
        <div className="reveal-r order-1 md:order-2">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Title className="mt-2"><Rich>{c.heading}</Rich></Title>
          <Body className="mt-5 md:text-[19px]">{c.text}</Body>
          <ol className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
            {c.points.map(({ title, text }, i) => (
              <li key={i}><Body className="md:text-[19px]"><b className="font-semibold text-ink">{i + 1}. {title}</b>{text && ` - ${text}`}</Body></li>
            ))}
          </ol>
          <h3 className="mt-6 font-serif text-[21px] font-semibold text-ink sm:mt-8 sm:text-[24px] md:text-[28px]">{c.closing}</h3>
          <Body className="mt-1 md:text-[19px]">{c.closingText}</Body>
          <div className="mt-6 flex flex-col items-start gap-3 sm:mt-7 sm:gap-4">
            <CtaButton />
            <TextLink to="/how-it-works">See what AuthorsARC can grow into</TextLink>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---------- Reviews: the moving cards the client likes ----------
export function WarmReviews({ c }) {
  const { videos, written } = useReviews('onHome')
  if (videos.length + written.length === 0) return null
  return (
    <section id="reviews" className={cn(SAND, 'relative overflow-hidden py-14 md:py-24')}>
      <div className="reveal relative mx-auto max-w-4xl px-5 text-center">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <Title className="mt-2"><Rich>{c.heading}</Rich></Title>
        <Body className="mx-auto mt-4 max-w-2xl">{c.text}</Body>
      </div>
      <HomeStories heading={c.videosHeading} text={c.videosText} />
      <ReviewsMarquee list={written} />
    </section>
  )
}

// ---------- Pricing ----------
export function FoundationPricing({ more = true }) {
  const c = useHome('pricing')
  const { addOns } = useOffers()
  return (
    <section id="pricing" className="relative scroll-mt-24 overflow-hidden bg-paper px-5 py-14 md:py-20">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-24 size-[520px] -translate-x-1/2 rounded-full bg-rust/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        {more && (
          <div className="reveal mx-auto mb-14 max-w-3xl text-center">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <Title className="mt-2 md:text-[52px]"><Rich>{c.heading}</Rich></Title>
            <Body className="mt-4">{c.text}</Body>
          </div>
        )}

        <PlanCards />

        <div className="mt-12 grid items-center gap-8 border-t border-black/10 pt-10 md:mt-20 md:grid-cols-[1.1fr_.9fr] md:gap-14 md:pt-16">
          <div className="reveal-l">
            <h3 className="font-serif text-[25px] font-semibold leading-tight text-ink sm:text-[30px] md:text-[40px]"><Rich>{c.addOnsHeading}</Rich></h3>
            <Body className="mt-3 md:text-[19px]">{c.addOnsText}</Body>
            <ul className="mt-5 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-3">
              {addOns.map((item, i) => (
                <li key={item.id} className={cn("flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-3 py-2.5 text-[13.5px] font-medium leading-tight text-ink sm:gap-3 sm:px-4 sm:py-3 sm:text-[16px]", (i === 0 || i === addOns.length - 1) && "col-span-2 sm:col-span-1")}>
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-rust text-white sm:size-7"><Plus className="size-3.5 sm:size-4" strokeWidth={3} /></span>{item.title}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-serif text-[20px] font-semibold leading-tight text-ink sm:mt-8 sm:text-[22px] md:text-[28px]">{c.closing}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <CtaButton />
              {more && <TextLink to="/pricing">See everything that’s included</TextLink>}
            </div>
          </div>
          <AriaFrame src="/aria/grow.webp" alt="Start simple, grow from there: a young tree growing from the AuthorsARC foundation" className="mx-auto w-full max-w-[240px] sm:max-w-[380px]" />
        </div>
      </div>
    </section>
  )
}

// ---------- Why AuthorsARC exists ----------
export function WhyWeExist({ c, copy }) {
  return (
    <section id={copy ? undefined : 'story'} className={cn(SAND, 'px-5 py-14 md:py-24')}>
      <div className="mx-auto grid max-w-6xl items-center gap-9 md:grid-cols-[.9fr_1fr] md:gap-16">
        <AriaFrame src={c.image.src} alt={c.image.alt} className="order-2 mx-auto w-full max-w-[260px] sm:max-w-[468px] md:order-1" imgClass="aspect-[468/700]" />
        <div className="reveal-r order-1 md:order-2">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Title className="mt-2 md:text-[52px]"><Rich mark="italic text-rust">{c.heading}</Rich></Title>
          <div className="mt-5 space-y-3 text-[16px] leading-[1.55] text-ink sm:mt-6 sm:space-y-4 sm:text-[18px] md:text-[20px]">
            <Paragraphs>{c.text}</Paragraphs>
          </div>
          <h3 className="mt-6 font-serif text-[21px] font-semibold leading-snug text-ink sm:mt-7 sm:text-[24px] md:text-[28px]">{c.closing}</h3>
          <p className="mt-2 text-[16px] font-semibold text-ink sm:text-[18px] md:text-[20px]">{c.closingText}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-7">
            <CtaButton />
            <TextLink to="/our-story" plain>Read Our Story</TextLink>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---------- FAQ ----------
/** Questions that open with a click: [{ id, title, text }]. */
export function Answers({ items }) {
  const [open, setOpen] = useState('')
  return items.map(({ id, title: q, text: a }) => (
    <div key={id} className="rounded-xl border border-black/10 bg-white">
      <button type="button" onClick={() => setOpen(open === id ? '' : id)} aria-expanded={open === id} className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-serif text-[15.5px] font-medium leading-snug text-ink sm:gap-4 sm:py-3.5 sm:text-[18px] md:text-[20px]">
        {q}<ChevronDown className={cn('size-5 shrink-0 transition-transform', open === id && 'rotate-180')} />
      </button>
      <div className={cn('grid transition-all duration-300', open === id ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className="overflow-hidden"><Body className="whitespace-pre-line px-4 pb-4 text-[15px] sm:text-[16px] md:text-[18px]">{a}</Body></div>
      </div>
    </div>
  ))
}

/** place: the page it is on, a key of FAQ_PAGES. A page without questions shows nothing. */
export function AriaFaq({ place = 'onHome' }) {
  const c = useHome('faq')
  const groups = useFaqs(place)
  if (groups.length === 0) return null
  return (
    <section id="faq" className="bg-paper px-5 py-14 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-[.75fr_1fr] md:gap-14">
        <div>
          <div className="reveal-l">
            <p className="text-[12px] font-bold uppercase tracking-[2.5px] text-rust sm:text-[16px] sm:tracking-[3px] md:text-[22px]">{c.eyebrow}</p>
            <Title className="mt-2 tracking-[-1px] md:text-[54px]"><Rich>{c.heading}</Rich></Title>
            <Body className="mt-4">{c.text}</Body>
          </div>
          <AriaFrame src={c.image.src} alt={c.image.alt} caption={c.caption} className="mt-10 hidden w-full max-w-[300px] md:block" imgClass="aspect-[4/5]" />
        </div>
        <div className="reveal-r">
          {groups.map((group) => (
            <div key={group.id} className="mb-6 space-y-2 sm:mb-7">
              {group.title && <h3 className="pb-1 font-serif text-[19px] font-semibold text-rust sm:text-[22px]">{group.title}</h3>}
              <Answers items={group.items} />
            </div>
          ))}
          <p className="mt-6 text-[16px] font-medium text-ink sm:mt-7 sm:text-[17px] md:text-[19px]">{c.closing}</p>
          <div className="mt-5 flex flex-col items-start gap-3">
            <CtaButton />
            <TextLink to="/how-it-works" plain>See How It Works</TextLink>
          </div>
          <AriaFrame src={c.image.src} alt={c.image.alt} caption={c.caption} className="mx-auto mt-8 w-full max-w-[240px] md:hidden" imgClass="aspect-[4/5]" />
        </div>
      </div>
    </section>
  )
}

// ---------- Closing ----------
export function ClosingCta({ note }) {
  const c = useHome('closing')
  return (
    <section className={cn(SAND, 'px-5 py-14 md:py-24')}>
      <div className="reveal mx-auto max-w-4xl text-center">
        <h2 className="font-serif text-[26px] font-bold leading-[1.2] text-black sm:text-[32px] md:text-[43px]"><Rich>{c.heading}</Rich></h2>
        {note && <Body className="mt-4">{note}</Body>}
        <div className="mt-6 flex flex-col items-center gap-2 sm:mt-8 sm:gap-3">
          <CtaButton className="magnetic" />
          <TextLink to="/how-it-works" plain>See How It Works</TextLink>
        </div>
      </div>
    </section>
  )
}
