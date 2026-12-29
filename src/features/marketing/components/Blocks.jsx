'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, Play } from 'lucide-react'
import { InkFill, RollLabel } from '@/components/brand/ButtonEffects'
import { AriaFrame, Body, Eyebrow, PageHero, Title } from '@/components/brand/Brand'
import { useLinkTo, useReviews } from '@/content/ContentProvider'
import { Prose, Rich } from '@/content/Rich'
import { videoOf, youtubeCover } from '@/content/reviews'
import { Link } from '@/lib/router'
import { cn } from '@/lib/utils'
import PlanCards from './PlanCards'
import ReviewCards from './ReviewCards'
import { Answers } from './Sections'
import { TemplateSlider } from './Templates'
import { embedSrc } from './VideoStories'

/* The ready-made sections the team can add to a page. Their fields are in src/content/blocks.js, under the same names. */

const TONE = { paper: 'bg-paper', sand: 'bg-[#F2EADD]', white: 'bg-white' }
const Box = ({ tone, className, children }) => <section className={cn('px-5 py-14 md:py-24', TONE[tone], className)}><div className="mx-auto max-w-6xl">{children}</div></section>
const H2 = ({ c, className }) => c.heading && <Title className={cn('mt-2 md:text-[48px] lg:text-[52px]', className)}><Rich>{c.heading}</Rich></Title>
const PROSE = 'text-[16px] leading-[1.6] text-[#5B5E67] [overflow-wrap:anywhere] sm:text-[17px] md:text-[19px]'

/** The words above a section. Empty ones leave no gap. */
function Head({ c, center = true, gap = 'mb-8 md:mb-12' }) {
  if (!c.eyebrow && !c.heading && !c.text) return null
  return (
    <div className={cn('reveal', center && 'mx-auto max-w-3xl text-center', gap)}>
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <H2 c={c} />
      <Body className="mt-3 md:mt-4 md:text-[20px]">{c.text}</Body>
    </div>
  )
}

/** A link from the admin area: pages of this site open directly, other websites in a new tab. */
function Go({ link, children, ...props }) {
  const to = useLinkTo()(link)
  if (/^\/(?!\/)/.test(to)) return <Link to={to} {...props}>{children}</Link>
  return <a href={to} {...(/^https?:/i.test(to) && { target: '_blank', rel: 'noopener' })} {...props}>{children}</a>
}
const Button = ({ c, className }) => c.button && <Go link={c.link} className={cn('btn-ink font-serif text-[15px] font-semibold sm:text-[16px]', className)}><InkFill>{c.button}</InkFill></Go>

const Top = ({ c, first }) => (
  <PageHero eyebrow={c.eyebrow} title={<Rich>{c.heading}</Rich>} image={c.image.src} alt={c.image.alt} caption={c.caption} className={cn(!first && 'pt-14 sm:pt-16 md:pt-24', !c.text && !c.button && !c.image.src && 'pb-0 sm:pb-0 md:pb-0')}>
    <Body className={cn('mt-5 whitespace-pre-line', !c.image.src && 'mx-auto max-w-2xl')}>{c.text}</Body>
    <Button c={c} className="mt-6 sm:mt-8" />
  </PageHero>
)

const Text = ({ c }) => (
  <Box tone={c.tone}>
    <div className={cn('reveal mx-auto max-w-3xl', c.align === 'center' && 'text-center [&_ul]:mx-auto [&_ul]:w-fit [&_ul]:text-left')}>
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <H2 c={c} />
      <div className={cn('space-y-4', (c.heading || c.eyebrow) && 'mt-5')}><Prose className={PROSE}>{c.text}</Prose></div>
      <Button c={c} className="mt-7" />
    </div>
  </Box>
)

const Picture = ({ c }) => (
  <Box tone={c.tone}>
    <div className={cn('grid items-center gap-9 md:gap-16', c.image.src ? 'md:grid-cols-2' : 'mx-auto max-w-3xl')}>
      <div className={c.side === 'left' ? 'reveal-r' : 'reveal-l'}>
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <H2 c={c} className="lg:text-[48px]" />
        <div className="mt-4 space-y-4 empty:hidden"><Prose className={PROSE}>{c.text}</Prose></div>
        {c.ticks.length > 0 && (
          <ul className="mt-5 space-y-2.5">
            {c.ticks.map((tick, i) => <li key={i} className="flex items-start gap-3 text-[16px] font-medium leading-snug text-ink sm:text-[17px]"><Check className="mt-0.5 size-5 shrink-0 text-rust" strokeWidth={3} />{tick}</li>)}
          </ul>
        )}
        <Button c={c} className="mt-7" />
      </div>
      <AriaFrame src={c.image.src} alt={c.image.alt} caption={c.caption} className={cn('mx-auto w-full max-w-[340px] sm:max-w-[480px]', c.side === 'left' && 'md:order-first')} imgClass="max-h-[620px]" />
    </div>
  </Box>
)

function Card({ card }) {
  const body = (
    <>
      {card.image.src && <img src={card.image.src} alt={card.image.alt} loading="lazy" className="aspect-[3/2] w-full object-cover" />}
      <span className="flex flex-1 flex-col p-5 sm:p-7">
        <span className="flex items-start justify-between gap-3 font-serif text-[20px] font-semibold leading-tight text-ink sm:text-[24px]">{card.title}{card.link && <ArrowUpRight className="mt-0.5 size-5 shrink-0 text-rust transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}</span>
        {card.text && <span className="mt-2 whitespace-pre-line text-[15.5px] leading-[1.5] text-[#5B5E67] sm:text-[17px]">{card.text}</span>}
      </span>
    </>
  )
  const look = 'group flex h-full flex-col overflow-hidden rounded-[22px] border border-black/10 bg-white transition duration-300 sm:rounded-[28px]'
  return card.link
    ? <Go link={card.link} className={cn(look, 'hover:-translate-y-1 hover:border-rust/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust')}>{body}</Go>
    : <div className={look}>{body}</div>
}
const Cards = ({ c }) => (
  <Box tone={c.tone}>
    <Head c={c} />
    <ul className={cn('grid gap-3.5 sm:grid-cols-2 sm:gap-5', c.items.length % 3 === 0 || c.items.length > 4 ? 'lg:grid-cols-3' : 'mx-auto max-w-5xl', c.items.length === 1 && 'max-w-xl sm:grid-cols-1')}>
      {c.items.map((card, i) => <li key={i} className="reveal" style={{ '--d': `${(i % 3) * 0.07}s` }}><Card card={card} /></li>)}
    </ul>
  </Box>
)

const Steps = ({ c }) => (
  <Box tone={c.tone}>
    <div className="grid items-start gap-8 md:grid-cols-[.85fr_1fr] md:gap-16">
      <div className="reveal-l md:sticky md:top-28">
        <Head c={c} center={false} gap="" />
        <Button c={c} className="mt-7 max-md:hidden" />
      </div>
      <ol className="relative">
        {c.items.map((step, i) => (
          <li key={i} className="reveal relative flex gap-4 pb-7 last:pb-0 sm:gap-6 sm:pb-9">
            {i < c.items.length - 1 && <span aria-hidden className="absolute bottom-0 left-[19px] top-10 w-[2px] bg-gradient-to-b from-rust to-gold sm:left-[23px] sm:top-12" />}
            <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-rust font-serif text-[17px] font-bold text-white sm:size-12 sm:text-[20px]">{i + 1}</span>
            <div className="min-w-0 pt-1.5 sm:pt-2">
              <h3 className="font-serif text-[20px] font-semibold leading-tight text-ink sm:text-[26px]">{step.title}</h3>
              <Body className="mt-1.5 whitespace-pre-line md:text-[18px]">{step.text}</Body>
            </div>
          </li>
        ))}
      </ol>
    </div>
    <Button c={c} className="mt-8 md:hidden" />
  </Box>
)

const Questions = ({ c }) => c.items.length > 0 && (
  <Box tone={c.tone}>
    <div className="grid gap-7 md:grid-cols-[.75fr_1fr] md:gap-14">
      <Head c={c} center={false} gap="" />
      <div className="reveal-r space-y-2"><Answers items={c.items.map((item, i) => ({ ...item, id: String(i) }))} /></div>
    </div>
  </Box>
)

function Reviews({ c }) {
  const { written } = useReviews('onReviews')
  return written.length > 0 && <section className={cn('px-4 py-14 sm:px-5 md:py-24', TONE[c.tone])}><div className="mx-auto max-w-6xl"><Head c={c} gap="" /><ReviewCards list={written} /></div></section>
}

/** Nothing is loaded from YouTube or Vimeo before the visitor presses play. */
function Video({ c }) {
  const [playing, setPlaying] = useState(false)
  const video = videoOf(c.url)
  if (!video) return null
  const cover = c.cover.src || (video.type === 'youtube' ? youtubeCover(video.src) : '')
  const src = embedSrc(video)
  return (
    <Box tone={c.tone}>
      <Head c={c} />
      <div className="reveal relative mx-auto aspect-video max-w-[1000px] overflow-hidden rounded-[20px] border-2 border-black bg-ink sm:rounded-[32px]">
        {playing
          ? src
            ? <iframe src={src} title={c.cover.alt || 'Video'} className="absolute inset-0 size-full" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen />
            : <video src={video.src} poster={cover || undefined} className="absolute inset-0 size-full object-contain" controls autoPlay playsInline />
          : (
            <button type="button" onClick={() => setPlaying(true)} aria-label="Play the video" className="group absolute inset-0 size-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-rust">
              {cover ? <img src={cover} alt={c.cover.alt} loading="lazy" className="size-full object-cover" /> : video.type === 'file' && <video src={`${video.src}#t=0.5`} preload="metadata" muted playsInline aria-hidden className="size-full object-cover" />}
              <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-rust text-white transition duration-300 group-hover:scale-110 sm:size-20"><Play className="size-6 translate-x-0.5 fill-current sm:size-7" strokeWidth={0} /></span>
            </button>
          )}
      </div>
    </Box>
  )
}

const Pricing = ({ c }) => <Box tone={c.tone}><Head c={c} gap="mb-14" /><PlanCards /></Box>
const Templates = ({ c }) => <Box tone={c.tone} className="overflow-hidden"><Head c={c} /><TemplateSlider /></Box>

const Banner = ({ c }) => (
  <Box tone="paper">
    <div className="reveal grid items-center gap-6 rounded-[28px] bg-ink px-6 py-9 text-white sm:rounded-[40px] sm:px-12 sm:py-14 md:grid-cols-[1fr_auto] md:gap-12">
      <div>
        <h2 className="font-serif text-[27px] font-semibold leading-[1.15] sm:text-[36px] md:text-[44px]"><Rich mark="text-gold">{c.heading}</Rich></h2>
        {c.text && <p className="mt-3 max-w-2xl whitespace-pre-line text-[16px] leading-[1.55] text-white/75 sm:text-[18px]">{c.text}</p>}
      </div>
      {c.button && <Go link={c.link} className="btn-roll inline-flex min-h-12 items-center justify-center gap-2 justify-self-start rounded-full bg-white px-7 py-3 font-serif text-[16px] font-semibold text-ink transition hover:bg-rust hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust"><RollLabel>{c.button}</RollLabel></Go>}
    </div>
  </Box>
)

export const BLOCK_VIEWS = { top: Top, text: Text, picture: Picture, cards: Cards, steps: Steps, questions: Questions, reviews: Reviews, video: Video, pricing: Pricing, templates: Templates, banner: Banner }
