import { useState } from 'react'
import { ArrowRight, Check, ChevronDown, Globe, Library, LifeBuoy, Mail, ShieldCheck, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GsFooter, GsHeader } from '@/components/getstarted/Chrome'
import useReveal from '@/hooks/useReveal'
import { cn } from '@/lib/utils'

const PRICES = {
  monthly: { price: '$9.97', cadence: 'per month, billed monthly', note: 'Cancel anytime' },
  yearly: { price: '$99.70', cadence: 'per year, billed annually', note: 'Save $20 a year compared with monthly' },
}

const FEATURES = [
  'Professional author website',
  'Hosting and SSL included',
  'Choice of all author styles',
  'Dedicated pages for your books',
  'Reader signup newsletter form',
  'Built-in reader & contact database',
  'Mobile-optimized design',
  'Continuous software updates',
]

const ADDONS = [
  { icon: Globe, title: 'Custom domain connection', text: 'One-click DNS setup and free SSL for a domain you already own.', tag: 'One-click DNS' },
  { icon: Mail, title: 'Email broadcast campaigns', text: 'Send release news and newsletters to your reader list.', tag: 'Add-on suite' },
  { icon: Library, title: 'Catalog expansion', text: 'Add unlimited titles, series, pen names and editions.', tag: 'Unlimited titles' },
  { icon: LifeBuoy, title: 'White-glove publishing help', text: 'A concierge to help plan your launch and setup.', tag: 'Concierge' },
]

const FAQS = [
  ['Is there a setup fee?', 'No. There is zero setup fee, and your site is set up instantly after you submit your details.'],
  ['Can I cancel at any time?', 'Yes. There is no long-term contract, so you can cancel whenever you like.'],
  ['What does the 14-day guarantee cover?', 'If AuthorsARC doesn’t make your book marketing significantly simpler within 14 days, we give you a full refund.'],
  ['Do I keep my royalties?', 'Yes. You keep 100% of your royalties. We never take a cut of your book sales.'],
  ['Is yearly billing worth it?', 'Yearly billing costs $99.70 a year instead of $9.97 a month, which saves you $20 a year.'],
]

function PlanToggle({ value, onChange }) {
  return (
    <div role="group" aria-label="Billing period" className="relative inline-flex rounded-full border border-sand bg-white p-1.5 shadow-sm">
      {[['monthly', 'Monthly billing'], ['yearly', 'Yearly · Save 17%']].map(([k, label]) => (
        <button
          key={k}
          type="button"
          aria-pressed={value === k}
          onClick={() => onChange(k)}
          className={cn(
            'rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/20',
            value === k ? 'bg-ink text-white shadow-lg' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export default function Pricing() {
  useReveal()
  const [billing, setBilling] = useState('monthly')
  const [openFaq, setOpenFaq] = useState(0)
  const p = PRICES[billing]

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-foreground">
      <GsHeader />

      {/* hero */}
      <section className="relative px-6 pb-14 pt-36 text-center md:pt-44">
        <div className="pointer-events-none absolute -left-32 -top-40 size-[520px] rounded-full bg-rust/15 blur-[120px]" />
        <div className="pointer-events-none absolute -right-24 top-10 size-[420px] rounded-full bg-forest/10 blur-[120px]" />
        <div className="relative mx-auto max-w-3xl">
          <span className="reveal inline-flex items-center gap-2 rounded-full border border-sand bg-white px-3.5 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm"><Sparkles className="size-3.5 text-primary" />Transparent pricing</span>
          <h1 className="reveal mt-5 font-serif text-[40px] leading-[1.08] tracking-tight md:text-6xl" style={{ '--d': '.05s' }}>One simple foundation.<br /><span className="text-primary">Build from there.</span></h1>
          <p className="reveal mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground" style={{ '--d': '.1s' }}>No setup fees. No confusing tiers. Everything an author needs to launch, in one plan.</p>
          <div className="reveal mt-9" style={{ '--d': '.15s' }}><PlanToggle value={billing} onChange={setBilling} /></div>
        </div>
      </section>

      {/* plan */}
      <section className="px-6 pb-20">
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-12">
          <div className="reveal relative rounded-[2rem] bg-gradient-to-br from-primary via-rust/60 to-gold/30 p-[1.5px] shadow-[0_40px_100px_-40px_rgba(210,80,69,.6)] lg:col-span-7">
            <div className="flex h-full flex-col justify-between gap-8 rounded-[calc(2rem-1.5px)] bg-ink p-8 text-white md:p-10">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white"><Sparkles className="size-3" />Recommended for all authors</span>
                <div className="mt-6 flex flex-col justify-between gap-6 border-b border-white/10 pb-7 sm:flex-row sm:items-end">
                  <div>
                    <h2 className="font-serif text-3xl">AuthorsARC Foundation</h2>
                    <p className="mt-1 text-sm text-white/60">Full access to all templates. Cancel anytime.</p>
                  </div>
                  <div className="sm:text-right">
                    <div key={billing} className="font-serif text-6xl text-gold animate-in fade-in slide-in-from-bottom-2 duration-500">{p.price}</div>
                    <div className="mt-1 text-xs text-white/55">{p.cadence}</div>
                  </div>
                </div>
                <ul className="mt-7 grid gap-3.5 text-sm text-white/85 sm:grid-cols-2">
                  {FEATURES.map((f) => (
                    <li key={f} className="flex items-start gap-2.5"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/20 text-gold"><Check className="size-3.5" strokeWidth={3} /></span>{f}</li>
                  ))}
                </ul>
              </div>
              <div>
                <Button asChild size="lg" className="w-full"><a href="/get-started">Build my author site <ArrowRight /></a></Button>
                <p className="mt-3 text-center text-xs text-white/50">Zero setup fee · Instant setup · Keep 100% of your royalties</p>
              </div>
            </div>
          </div>

          <div className="reveal flex flex-col gap-5 rounded-[2rem] border border-sand bg-white p-8 shadow-[0_30px_80px_-40px_rgba(11,20,38,.3)] lg:col-span-5" style={{ '--d': '.12s' }}>
            <div className="grid size-14 place-items-center rounded-2xl bg-accent text-primary"><ShieldCheck className="size-7" /></div>
            <div>
              <h3 className="font-serif text-2xl">The 14-day author guarantee</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">If AuthorsARC doesn’t make your book marketing significantly simpler within 14 days, you get a full refund. No questions, no hoops.</p>
            </div>
            <ul className="space-y-3 text-sm">
              {['No setup fee, ever', 'No long-term contract', 'You own your reader list and data'].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-foreground"><Check className="size-4 text-primary" strokeWidth={3} />{t}</li>
              ))}
            </ul>
            <p className="mt-auto rounded-2xl bg-paper p-4 text-xs text-muted-foreground">Prices are in US dollars. Taxes, if any, are shown at checkout.</p>
          </div>
        </div>
      </section>

      {/* add-ons */}
      <section className="bg-sand/50 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="reveal mx-auto max-w-2xl text-center">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[.2em] text-primary">Optional add-ons</span>
            <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">Grow when you’re ready</h2>
            <p className="mt-4 text-muted-foreground">Keep your overhead low today. Add features only as your readership needs them.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {ADDONS.map((a, i) => (
              <div key={a.title} className="reveal group flex gap-5 rounded-3xl border border-sand bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ '--d': `${i * 0.06}s` }}>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ink text-white transition-colors group-hover:bg-primary"><a.icon className="size-5" /></span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold">{a.title}</h3>
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">{a.tag}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* faq */}
      <section id="faq" className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <div className="reveal text-center">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[.2em] text-primary">Pricing questions</span>
            <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">Answers before you <span className="text-primary">commit.</span></h2>
          </div>
          <div className="mt-12 flex flex-col gap-3">
            {FAQS.map(([q, a], i) => {
              const open = openFaq === i
              return (
                <div key={q} className="reveal overflow-hidden rounded-2xl border border-sand bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
                  <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-serif text-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/20">
                    <span>{q}</span>
                    <ChevronDown className={cn('size-5 shrink-0 text-primary transition-transform duration-300', open && 'rotate-180')} />
                  </button>
                  <div className={cn('grid transition-all duration-300', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                    <div className="min-h-0 overflow-hidden"><p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">{a}</p></div>
                  </div>
                </div>
              )
            })}
          </div>
          <p className="reveal mt-10 text-center text-sm text-muted-foreground">Still have a question? <a href="/contact" className="font-semibold text-primary hover:underline">Contact us</a></p>
        </div>
      </section>

      {/* cta */}
      <section className="px-6 pb-24">
        <div className="reveal relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-center text-white md:px-14">
          <div className="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-primary/30 blur-[90px]" />
          <h2 className="relative font-serif text-4xl tracking-tight md:text-5xl">You wrote the book.<br />Let’s build what comes next.</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/70">Launch your reader-focused website in minutes, from $9.97 a month.</p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg"><a href="/get-started">Build my author site <ArrowRight /></a></Button>
            <Button asChild size="lg" variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10"><a href="/how-it-works">See how it works</a></Button>
          </div>
        </div>
      </section>

      <GsFooter />
    </div>
  )
}
