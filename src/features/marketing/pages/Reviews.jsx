'use client'

import { Body, Eyebrow, PageHero, Title } from '@/components/brand/Brand'
import { useReviews, useSettings } from '@/content/ContentProvider'
import { Rich } from '@/content/Rich'
import { MarketingPage } from '@/features/marketing/components/PageParts'
import { ReviewCard } from '@/features/marketing/components/ReviewsMarquee'
import { AriaFaq, ClosingCta } from '@/features/marketing/components/Sections'
import { StoryWall } from '@/features/marketing/components/VideoStories'
import { cn } from '@/lib/utils'

/* Texts: REVIEWS_PAGE in src/content/smallPages.js; the reviews and videos have their own page in the admin area. */

function Hero({ c }) {
  const { videos, written } = useReviews('onReviews')
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={<Rich>{c.heading}</Rich>} image={c.image.src} alt={c.image.alt} caption={c.caption}>
        <Body className="mt-5 max-w-xl">{c.text}</Body>
      </PageHero>
      {videos.length + written.length === 0 && c.empty && <p className="bg-[#F2EADD] px-5 py-14 text-center font-serif text-[20px] text-ink md:py-20 md:text-[24px]">{c.empty}</p>}
    </>
  )
}

function Videos({ c }) {
  const { contact } = useSettings()
  const { videos } = useReviews('onReviews')
  if (videos.length === 0) return null
  return (
    <section className="bg-[#F2EADD] px-4 py-12 sm:px-5 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal text-center">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Title className="mt-2"><Rich>{c.heading}</Rich></Title>
        </div>
        <StoryWall list={videos} className="reveal mt-8 md:mt-12" heading={c.cardHeading} text={c.cardText} cta={{ to: '/get-started', label: contact.cta }} />
      </div>
    </section>
  )
}

/* Fewer reviews get fewer, centred columns. */
const COLUMNS = { 1: 'sm:max-w-md', 2: 'sm:grid sm:max-w-3xl sm:grid-cols-2', 3: 'sm:grid sm:grid-cols-2 lg:grid-cols-3' }

function Written({ c }) {
  const { written } = useReviews('onReviews')
  if (written.length === 0) return null
  return (
    <section className="bg-paper px-4 py-12 sm:px-5 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal mx-auto max-w-3xl text-center">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Title className="mt-2"><Rich>{c.heading}</Rich></Title>
        </div>
        {/* phone: one row to swipe through; larger screens: a grid */}
        <div className={cn('reveal -mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 [scrollbar-width:none] sm:mx-auto sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 md:mt-12 [&::-webkit-scrollbar]:hidden', COLUMNS[written.length] ?? 'sm:grid sm:grid-cols-2 lg:grid-cols-4')}>
          {written.map((r, i) => <div key={r.id} className="flex w-[84%] shrink-0 snap-center sm:w-auto"><ReviewCard r={r} i={i} fluid /></div>)}
        </div>
      </div>
    </section>
  )
}

const Faq = () => <AriaFaq place="onReviews" />
const Closing = ({ c }) => <ClosingCta note={c.note} />

const SECTIONS = { hero: Hero, videos: Videos, written: Written, faq: Faq, closing: Closing }

export default function Reviews({ parts }) {
  return <MarketingPage sections={SECTIONS} parts={parts} />
}
