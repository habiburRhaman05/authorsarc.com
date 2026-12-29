import { useState } from 'react'
import { Check, Sparkles } from 'lucide-react'
import { AriaFrame, CtaButton } from '@/components/brand/Brand'
import { useLinkTo, useOffers } from '@/content/ContentProvider'
import { savingOf } from '@/content/offers'
import { cn } from '@/lib/utils'

const COLUMNS = { 2: 'lg:grid-cols-2 lg:gap-8', 3: 'lg:grid-cols-3 lg:gap-6', 4: 'lg:grid-cols-2 lg:gap-8' }

/** The plan cards with their live prices. One card alone stands beside Aria; more stand side by side. */
export default function PlanCards() {
  const { cards } = useOffers()
  const [yearly, setYearly] = useState(false)
  if (cards.length === 0) return null
  const single = cards.length === 1
  const canSwitch = cards.some((card) => card.price?.month && card.price.year)
  const period = canSwitch && <Period yearly={yearly} onChange={setYearly} className={single ? 'w-full sm:w-[210px]' : 'w-[240px]'} />
  return (
    <>
      {period && !single && <div className="mb-8 flex justify-center sm:mb-10">{period}</div>}
      <div className={cn('grid gap-8 [&>*]:min-w-0', single ? 'items-center lg:grid-cols-[.9fr_1.1fr] lg:gap-14' : cn('items-stretch', COLUMNS[cards.length] ?? COLUMNS[3]))}>
        {single && <AriaFrame src="/aria/pricing.webp" alt="Aria at her desk with the AuthorsARC Foundation plan on her laptop" caption="Finally, one place to start without needing a PhD in marketing & tech." className="order-2 mx-auto w-full max-w-[260px] sm:max-w-[440px] lg:order-1" imgClass="aspect-[4/5]" />}
        {cards.map((card) => <PlanCard key={card.id} card={card} yearly={yearly} period={single && period} narrow={cards.length === 3} className={single ? 'order-1 lg:order-2' : ''} />)}
      </div>
    </>
  )
}

function Period({ yearly, onChange, className }) {
  const seg = (on) => cn('flex-1 rounded-full px-4 py-2 text-[14px] font-semibold transition', on ? 'bg-ink text-white shadow-sm' : 'text-ink/60 hover:text-ink')
  return (
    <div role="tablist" aria-label="Billing period" className={cn('flex rounded-full bg-[#F2EADD] p-1', className)}>
      <button type="button" role="tab" aria-selected={!yearly} onClick={() => onChange(false)} className={seg(!yearly)}>Monthly</button>
      <button type="button" role="tab" aria-selected={yearly} onClick={() => onChange(true)} className={seg(yearly)}>Yearly</button>
    </div>
  )
}

/** One plan. Also shown as a preview in the admin area. */
export function PlanCard({ card, yearly = false, period, narrow, className }) {
  const linkTo = useLinkTo()
  const { dark, price } = card
  const isSoon = card.status === 'soon'
  const byYear = price ? (yearly && Boolean(price.year)) || !price.month : false
  const now = byYear ? price?.year : price?.month
  const saving = byYear ? savingOf(price) : 0
  const amount = now?.label ?? (isSoon || !card.plan ? card.priceText : '')
  const terms = [now && (byYear ? 'Billed yearly' : 'Billed monthly'), card.terms].filter(Boolean).join(' · ')
  const muted = dark ? 'text-white/60' : 'text-[#6D7078]'
  const to = card.plan ? `/get-started${card.plan === 'foundation' ? '' : `?tier=${card.plan}`}` : linkTo(card.link)
  return (
    <div className={cn('relative mx-auto w-full max-w-[560px]', card.points.length === 0 && 'self-start', className)}>
      {!dark && <div aria-hidden className="absolute -inset-px rounded-[34px] bg-gradient-to-br from-rust/60 via-gold/50 to-rust/20 opacity-80 blur-[1px]" />}
      <div className={cn('relative h-full overflow-hidden rounded-[26px] p-5 sm:rounded-[32px] sm:p-7', !narrow && 'md:p-9', dark ? 'bg-ink text-white shadow-[0_40px_90px_-40px_rgba(25,26,34,.7)]' : 'bg-white text-ink shadow-[0_40px_90px_-40px_rgba(240,91,69,.55)]')}>
        {dark && <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-rust/30 blur-3xl" />}
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className={cn('inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[1.5px] sm:text-[12px] sm:tracking-[1.8px]', dark ? 'bg-gold/20 text-gold' : 'bg-rust/10 text-rust')}><Sparkles className="size-3.5" />AuthorsARC {card.name}</span>
            {(card.badge || isSoon) && <span className="rounded-full bg-gold px-3 py-1 text-[12px] font-bold text-ink">{isSoon ? 'Coming soon' : card.badge}</span>}
            {period}
          </div>
          {amount && (
            <div className="mt-5 flex flex-wrap items-end gap-x-3 gap-y-1 sm:mt-7">
              <span className={cn('font-serif font-bold leading-none tracking-[-2px]', now ? 'text-[52px] sm:text-[64px]' : 'text-[36px] tracking-[-1px] sm:text-[44px]', now && !narrow && 'md:text-[76px]')}>{amount}</span>
              {now && <span className={cn('pb-2 text-[16px] font-semibold', muted)}>/ {byYear ? 'year' : 'month'}</span>}
              {saving > 0 && <span className={cn('mb-2 rounded-full bg-gold/25 px-3 py-1 text-[13px] font-bold', dark ? 'text-gold' : 'text-[#8A6410]')}>Save {saving}%</span>}
            </div>
          )}
          {isSoon && card.text && <p className={cn('mt-5 font-serif text-[20px] leading-snug sm:mt-7 sm:text-[23px]', amount && '!mt-3')}>{card.text}</p>}
          {now && price.trialDays > 0 && <p className={cn('mt-3 text-[15px] font-semibold sm:text-[16px]', dark ? 'text-gold' : 'text-rustdeep')}>Free for {price.trialDays} days. $0 today, card needed.</p>}
          {terms && !isSoon && <p className={cn('mt-2 text-[14px] sm:text-[15px]', muted, !amount && 'mt-5 sm:mt-7')}>{terms}</p>}
          {!isSoon && <CtaButton to={to} className="mt-5 w-full sm:mt-6 sm:text-[17px]">{card.button}</CtaButton>}
          {card.points.length > 0 && (
            <>
              <div className={cn('my-5 h-px bg-gradient-to-r from-transparent to-transparent sm:my-7', dark ? 'via-white/20' : 'via-black/15')} />
              {card.pointsTitle && <p className={cn('text-[13px] font-bold uppercase tracking-[2.5px]', dark ? 'text-white/55' : 'text-ink/55')}>{card.pointsTitle}</p>}
              <ul className="mt-3 space-y-2.5 sm:mt-4 sm:space-y-3">
                {card.points.map(({ title, soon }, i) => (
                  <li key={i} className={cn('flex items-start gap-3 text-[15px] leading-snug sm:text-[16px]', !narrow && 'md:text-[17px]')}>
                    <span className={cn('mt-0.5 grid size-5 shrink-0 place-items-center rounded-full', dark ? 'bg-gold/20 text-gold' : 'bg-rust/10 text-rust')}><Check className="size-3" strokeWidth={3.5} /></span>
                    <span>{title}{soon && <span className={cn('ml-2 inline-block rounded-full border px-2 py-px align-middle text-[11px] font-semibold', dark ? 'border-white/25 text-white/70' : 'border-black/15 text-[#6D7078]')}>Rolling out soon</span>}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          {card.note && <p className={cn('mt-5 text-center font-serif text-[14px] italic sm:mt-6 sm:text-[15px]', muted)}>{card.note}</p>}
        </div>
      </div>
    </div>
  )
}
