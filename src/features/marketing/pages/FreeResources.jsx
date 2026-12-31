'use client'

import { ArrowRight } from 'lucide-react'
import { RollLabel } from '@/components/brand/ButtonEffects'
import { Body, PageHero, Title } from '@/components/brand/Brand'
import { useLinkTo } from '@/content/ContentProvider'
import { Rich } from '@/content/Rich'
import { MarketingPage } from '@/features/marketing/components/PageParts'
import { ClosingCta } from '@/features/marketing/components/Sections'

/* Texts: FREE_RESOURCES in src/content/freeResources.js and the admin area. */

const Hero = ({ c }) => (
  <PageHero eyebrow={c.eyebrow} title={<Rich>{c.heading}</Rich>} className="sm:pb-10 md:pb-12 md:pt-36">
    <Body className="mx-auto mt-4 max-w-xl text-balance md:text-[19px]">{c.text}</Body>
  </PageHero>
)

function List({ c }) {
  const linkTo = useLinkTo()
  return (
    <section className="bg-paper px-5 pb-14 md:pb-24">
      <ul className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {c.cards.map(({ title, text, image, link, button }, i) => (
          <li key={i} className="reveal" style={{ '--d': `${(i % 3) * 0.07}s` }}>
            <a href={linkTo(link)} {...(/^https?:/.test(link) ? { target: '_blank', rel: 'noopener' } : {})} className="btn-roll group flex h-full flex-col overflow-hidden rounded-[24px] border border-sand bg-white transition-colors hover:border-rust/50">
              {image.src && <img src={image.src} alt={image.alt} width="800" height="640" className="aspect-[5/4] w-full object-cover" />}
              <span className="flex flex-1 flex-col p-6">
                <Title as="h2" className="!text-[23px] !leading-tight md:!text-[26px]">{title}</Title>
                <span className="mt-2 flex-1 text-[16px] leading-[1.5] text-ink/70">{text}</span>
                <span className="mt-5 flex items-center gap-2 font-serif text-[17px] font-semibold text-rustdeep"><RollLabel icon={ArrowRight}>{button}</RollLabel></span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

const Closing = ({ c }) => <ClosingCta note={c.note} />
const SECTIONS = { hero: Hero, list: List, closing: Closing }

export default function FreeResources({ parts }) {
  return <MarketingPage sections={SECTIONS} parts={parts} />
}
