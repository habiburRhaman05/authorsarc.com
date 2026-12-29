'use client'

import { Body, DemoLink, Eyebrow, PageHero, Title } from '@/components/brand/Brand'
import { useReviews, useSettings } from '@/content/ContentProvider'
import { Rich } from '@/content/Rich'
import { MarketingPage } from '@/features/marketing/components/PageParts'
import ReviewCards from '@/features/marketing/components/ReviewCards'
import { AriaFaq, ClosingCta } from '@/features/marketing/components/Sections'
import { StoryWall } from '@/features/marketing/components/VideoStories'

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
        <div className="mt-6 text-center"><DemoLink /></div>
      </div>
    </section>
  )
}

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
        <ReviewCards list={written} />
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
