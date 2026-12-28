'use client'

import { LockKeyhole, ShieldCheck } from 'lucide-react'
import { Prose, Rich } from '@/content/Rich'
import { MarketingPage } from '@/features/marketing/components/PageParts'
import { Link } from '@/lib/router'

/* Texts: PRIVACY in src/content/smallPages.js and the admin area. */

const Hero = ({ c }) => (
  <section className="relative overflow-hidden px-6 pb-12 pt-36 text-center md:pb-16 md:pt-44">
    <div className="pointer-events-none absolute -left-32 -top-24 size-[420px] rounded-full bg-rust/10 blur-[120px]" />
    <div className="relative mx-auto max-w-3xl">
      {c.eyebrow && <span className="inline-flex items-center gap-2 rounded-full border border-sand bg-white px-3.5 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm">
        <ShieldCheck className="size-3.5 text-primary" /> {c.eyebrow}
      </span>}
      <h1 className="mt-5 font-serif text-5xl tracking-tight md:text-6xl"><Rich mark="text-primary">{c.heading}</Rich></h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        {c.text}
      </p>
    </div>
  </section>
)

const Policy = ({ c }) => (
  <div className="mx-auto max-w-4xl px-6 pb-24">
    {(c.noticeTitle || c.noticeText) && <div className="mb-8 flex items-start gap-4 rounded-3xl border border-rust/20 bg-rust/[0.04] p-5 sm:p-6">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-rust"><LockKeyhole className="size-5" /></span>
      <div>
        <p className="font-semibold text-ink">{c.noticeTitle}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {c.noticeText}
        </p>
      </div>
    </div>}

    <div className="space-y-4">
      {c.parts.map((section, index) => (
        <section key={index} className="rounded-3xl border border-sand bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-primary">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h2 className="font-serif text-2xl tracking-tight">{section.title}</h2>
              <div className="mt-3 space-y-3"><Prose className="text-sm leading-7 text-muted-foreground">{section.text}</Prose></div>
            </div>
          </div>
        </section>
      ))}
    </div>

    <p className="mt-8 text-center text-sm text-muted-foreground">
      Want to reach us? <Link to="/contact" className="font-semibold text-primary hover:underline">Contact AuthorsARC</Link>.
    </p>
  </div>
)

const SECTIONS = { hero: Hero, policy: Policy }

export default function PrivacyPolicy({ parts }) {
  return <MarketingPage sections={SECTIONS} parts={parts} />
}
