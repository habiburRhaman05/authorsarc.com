'use client'

import { ArrowDown } from 'lucide-react'
import { Body, DemoLink, Eyebrow, GhostButton, PageHero, Title } from '@/components/brand/Brand'
import { MarketingPage } from '@/features/marketing/components/PageParts'
import { AriaFaq, ClosingCta, FoundationPricing } from '@/features/marketing/components/Sections'
import { useOffers, useSettings } from '@/content/ContentProvider'
import { Rich } from '@/content/Rich'
import { cn } from '@/lib/utils'

/* Texts: PRICING_PAGE in src/content/smallPages.js and the admin area. */

function Hero({ c, parts }) {
  const { contact } = useSettings()
  const { cards } = useOffers()
  const prices = cards.map((card) => card.price?.month).filter(Boolean).sort((a, b) => a.amount - b.amount)
  const promise = [prices[0] && `From ${prices[0].label} / month`, cards[0]?.terms].filter(Boolean).join(' · ')
  return (
    <PageHero eyebrow={c.eyebrow} title={<Rich>{c.heading}</Rich>}>
      <Body className="mx-auto mt-5 max-w-2xl">{c.text}</Body>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
        {c.button && parts.some((part) => part.type === 'plans') && <a href="#pricing" className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-7 pr-2 font-serif text-[16px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(25,26,34,.7)] transition hover:-translate-y-0.5 hover:bg-black">
          {c.button}
          <span className="grid size-10 place-items-center rounded-full bg-rust transition group-hover:translate-y-0.5"><ArrowDown className="size-5" strokeWidth={2.5} /></span>
        </a>}
        <GhostButton to="/get-started">{contact.cta}</GhostButton>
      </div>
      <DemoLink quiet className="mt-2" />
      <p className="mt-2 text-[14px] text-[#6D7078]">{promise}</p>
    </PageHero>
  )
}

const Plans = () => <FoundationPricing />

function Menu({ c }) {
  const { addOns } = useOffers()
  if (addOns.length === 0) return null
  return (
    <section className="bg-[#F2EADD] px-5 py-14 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal mx-auto max-w-2xl text-center">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Title className="mt-2"><Rich>{c.heading}</Rich></Title>
          <Body className="mt-3 sm:mt-4">{c.text}</Body>
          {c.line && <p className="mt-2 font-serif text-[18px] font-semibold italic text-ink sm:mt-3 sm:text-[20px] md:text-[24px]">{c.line}</p>}
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-3">
          {addOns.map(({ id, title, text, soon }, i) => (
            <div key={id} className="reveal group rounded-[20px] border border-black/10 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-rust/40 hover:shadow-[0_24px_50px_-28px_rgba(240,91,69,.45)] sm:rounded-[28px] sm:p-7" style={{ '--d': `${(i % 3) * 0.07}s` }}>
              <p className={cn('inline-block rounded-full px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[1.5px] sm:px-3 sm:py-1 sm:text-[11px] sm:tracking-[2px]', soon ? 'bg-gold/25 text-[#8A6410]' : 'bg-rust/10 text-rust')}>{soon ? 'Coming soon' : 'Add-on'}</p>
              <h3 className="mt-2 font-serif text-[17px] font-semibold leading-tight text-ink sm:mt-3 sm:text-[26px]">{title}</h3>
              <Body className="mt-1 text-[13.5px] leading-snug sm:mt-2 sm:text-[18px]">{text}</Body>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const Faq = () => <AriaFaq place="onPricing" />
const Closing = ({ c }) => <ClosingCta note={c.note} />

const SECTIONS = { hero: Hero, plans: Plans, menu: Menu, faq: Faq, closing: Closing }

export default function Pricing({ parts }) {
  return <MarketingPage sections={SECTIONS} parts={parts} />
}
