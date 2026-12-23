import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, ChevronLeft, ChevronRight, Mail, Plus, Sparkles, User } from 'lucide-react'
import { cn } from '@/lib/utils'
import { fetchPlans, joinNewsletter } from '@/lib/api'
import ReviewsMarquee from '../ReviewsMarquee'
import { AriaFrame, Body, CtaButton, Eyebrow, GhostButton, Hl, Lead, TextLink, Title } from './Brand'

/* Homepage sections. Layout, sizes and wording follow authorsarc.com (the client's own site). */

const SAND = 'bg-[#F2EADD]'

// ---------- Join the ARC: card overlapping the bottom of the hero ----------
export function JoinTheArc() {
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
    <section className="px-4 pb-12 pt-2 sm:px-5 md:pb-20">
      <div className="reveal mx-auto grid max-w-[1060px] overflow-hidden rounded-[26px] border border-black/10 bg-white shadow-[0_30px_80px_-50px_rgba(240,91,69,.55)] md:grid-cols-[1.05fr_.95fr] md:rounded-[34px]">
        {/* warm side: who it's from and what you get */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#FFE3D6] via-[#FFF1E6] to-[#FBEFD2] p-5 sm:p-8 md:p-10">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-rust/15 blur-2xl" />
          <div className="relative flex items-center gap-3">
            <img src="/aria/aria-guide.webp" alt="" className="size-11 shrink-0 rounded-full border-2 border-white bg-white object-cover object-top shadow-md sm:size-14" />
            <div>
              <Eyebrow className="md:text-[14px]">Join the ARC</Eyebrow>
              <p className="text-[12.5px] text-ink/60 sm:text-[13px]">Notes from Aria &amp; Paul</p>
            </div>
          </div>
          <h2 className="relative mt-4 font-serif text-[25px] font-semibold leading-[1.15] tracking-[-0.5px] text-ink sm:text-[30px] md:mt-5 md:text-[36px]">Still figuring out your <Hl>next chapter?</Hl></h2>
          <p className="relative mt-2.5 text-[15px] leading-[1.55] text-[#4E5058] sm:mt-3 md:text-[17px]">Practical publishing and marketing help, new tools and ideas that make the author journey a little easier.</p>
          <ul className="relative mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
            {['Publishing tips', 'Marketing ideas', 'New tools first', 'No inbox avalanche'].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 text-[12.5px] font-medium text-ink ring-1 ring-black/5 sm:px-3 sm:text-[13.5px]"><Check className="size-3.5 text-rust" strokeWidth={3} />{t}</li>
            ))}
          </ul>
        </div>

        {/* form side */}
        <div className="flex flex-col justify-center p-5 sm:p-8 md:p-10">
          {done ? (
            <div className="py-4 text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-full bg-emerald-100 text-emerald-700"><Check className="size-6" strokeWidth={3} /></span>
              <p className="mt-3 font-serif text-[24px] font-semibold text-ink">Welcome to the ARC!</p>
              <p className="mt-1 text-[15px] text-[#4E5058]">Watch your inbox for the good stuff.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-2.5 sm:space-y-3">
              <p className="hidden font-serif text-[20px] font-semibold text-ink md:block">Get the good stuff</p>
              <label className="relative block">
                <span className="sr-only">Full name</span>
                <User className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink/40" />
                <input required name="name" autoComplete="name" placeholder="Your full name" className="h-12 w-full rounded-xl border-black/15 bg-[#FBF8F3] pl-11 pr-4 text-[15px] focus:border-rust focus:bg-white focus:ring-rust/20" />
              </label>
              <label className="relative block">
                <span className="sr-only">Email</span>
                <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink/40" />
                <input required type="email" name="email" autoComplete="email" placeholder="your@email.com" className="h-12 w-full rounded-xl border-black/15 bg-[#FBF8F3] pl-11 pr-4 text-[15px] focus:border-rust focus:bg-white focus:ring-rust/20" />
              </label>
              {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
              <button disabled={busy} className="h-12 w-full rounded-xl bg-rust font-serif text-[16px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(240,91,69,.8)] transition hover:bg-rustdeep disabled:opacity-60">{busy ? 'Joining…' : 'Join the ARC →'}</button>
              <p className="text-center text-[12px] text-ink/50">We never share your email. Unsubscribe any time.</p>
            </form>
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

export function NobodyTellsYou() {
  return (
    <section className="bg-paper px-5 pb-14 pt-14 md:pb-20 md:pt-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal text-center">
          <p className="font-serif text-[14px] font-bold uppercase tracking-[2.5px] text-rust sm:text-[20px] md:text-[32px]">The part nobody tells you</p>
          <Title className="mx-auto mt-2 max-w-5xl md:text-[59px]">You published the book. Now how does anyone find it?</Title>
        </div>
        <div className="mt-8 grid items-center gap-8 md:mt-12 md:grid-cols-[1.15fr_1fr] md:gap-14">
          <div className="reveal-l space-y-4 text-center md:space-y-6">
            <Body className="md:text-[24px] md:leading-[1.3]">You spent months, maybe years, writing it. Then came editing, formatting, the cover, publishing, and finally seeing your book out in the world. And almost immediately, a completely different job landed in your lap.</Body>
            <p className="text-[16px] font-semibold leading-[1.35] text-ink sm:text-[18px] md:text-[24px]">Reviews. Amazon. Websites. Social media. Email lists. Ads. Book signings. Events. Sales.</p>
            <Body className="md:text-[24px] md:leading-[1.3]">Suddenly you're not just an author. You're expected to figure out how to get noticed, find readers, and turn attention into book sales.</Body>
          </div>
          <AriaFrame src="/aria/signing.webp" alt="Aria trying to hand out her book on a busy, snowy street" caption="Is this what marketing my book is supposed to be?" className="mx-auto w-full max-w-[280px] sm:max-w-[380px]" imgClass="aspect-[381/500]" />
        </div>
        <JourneyCurve />
        <div className="reveal mt-8 text-center">
          <h3 className="mx-auto max-w-5xl font-serif text-[23px] font-semibold leading-[1.15] text-ink sm:text-[28px] md:text-[39px]">You shouldn't have to become a full-time marketer just to give your book a chance.</h3>
          <Body className="mt-4">That's the gap AuthorsARC was built to close.</Body>
        </div>
      </div>
    </section>
  )
}

// ---------- Your first step ----------
export function FirstStep() {
  const steps = [
    ['Tell us about your book', 'Give us your book information, Amazon link, bio, and a few details about you.'],
    ['Choose your look', 'Pick from a small collection of professionally designed author styles.'],
    ['Meet your new author home', 'Your site comes together with your books, author story, reader signup, and everything you need to start building your presence.'],
  ]
  return (
    <section id="how" className={cn(SAND, 'px-5 py-14 md:py-24')}>
      <div className="mx-auto grid max-w-6xl items-start gap-9 md:grid-cols-[1fr_1.05fr] md:gap-16">
        <div className="reveal-l">
          <Eyebrow>Your first step</Eyebrow>
          <Title className="mt-2">Start with your<br /><Hl>author website.</Hl></Title>
          <Lead className="mt-4 sm:mt-5">One professional home for you, your books, and the readers you're building.</Lead>
          <Body className="mt-4 md:text-[19px]">Your website becomes the foundation of your author presence online. AuthorsARC makes the first step simple by turning the book information you already have into a professional author site, without coding, wrestling with templates, or figuring out another piece of technology.</Body>
          <ol className="mt-6 space-y-4 sm:mt-8 sm:space-y-6">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <p className="flex items-baseline gap-2.5 font-serif text-[20px] font-semibold leading-tight text-black sm:gap-3 sm:text-[26px] md:text-[32px]"><span className="text-[17px] text-gold sm:text-[22px] md:text-[26px]">0{i + 1}</span>{t}</p>
                <Body className="mt-1 md:text-[19px]">{d}</Body>
              </li>
            ))}
          </ol>
          <div className="mt-7 flex flex-col items-start gap-3 sm:mt-8 sm:gap-4">
            <CtaButton />
            <TextLink href="#styles-slider">See the website styles →</TextLink>
          </div>
        </div>
        <AriaFrame src="/aria/website.webp" alt="Aria peeking over a finished author website" caption="Finally, one place that actually feels like mine." className="w-full md:sticky md:top-28" imgClass="aspect-[549/413]" />
      </div>
    </section>
  )
}

// ---------- More than a website ----------
export function MoreThanWebsite() {
  const points = [
    ['Showcase your books', 'Give your books a professional place to live, with descriptions, links, and room to grow.'],
    ['Know your readers', 'Every AuthorsARC site includes a built-in reader and contact list, so the people discovering your work don’t simply disappear.'],
    ['Stay connected', 'When you’re ready, add email campaigns to share new books, events, updates, and more with the readers you’ve collected.'],
    ['Grow from a strong foundation', 'Add custom domains, publishing help, marketing support, and new AuthorsARC tools as your author journey grows.'],
  ]
  return (
    <section className="bg-paper px-5 py-14 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-9 md:grid-cols-[.85fr_1fr] md:gap-16">
        <AriaFrame src="/aria/roots.webp" alt="Aria reading under a tree whose roots spread deep into the ground" caption="Strong roots first. Everything else can grow from there." className="order-2 mx-auto w-full max-w-[260px] sm:max-w-[463px] md:order-1" imgClass="aspect-[463/700]" />
        <div className="reveal-r order-1 md:order-2">
          <Eyebrow>More than a website</Eyebrow>
          <Title className="mt-2">Your author home is where <Hl>everything</Hl> else begins.</Title>
          <Body className="mt-5 md:text-[19px]">AuthorsARC starts with a professional website, but it doesn't stop there. Your site becomes the home base for your books, your readers, and the next steps in your author journey.</Body>
          <ol className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
            {points.map(([t, d], i) => (
              <li key={t}><Body className="md:text-[19px]"><b className="font-semibold text-ink">{i + 1}. {t}</b> - {d}</Body></li>
            ))}
          </ol>
          <h3 className="mt-6 font-serif text-[21px] font-semibold text-ink sm:mt-8 sm:text-[24px] md:text-[28px]">Start with strong roots. Build from there.</h3>
          <Body className="mt-1 md:text-[19px]">Because a strong author platform should grow with you.</Body>
          <div className="mt-6 flex flex-col items-start gap-3 sm:mt-7 sm:gap-4">
            <CtaButton />
            <TextLink to="/how-it-works">See what AuthorsARC can grow into →</TextLink>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---------- Reviews: the moving cards the client likes ----------
export function WarmReviews() {
  return (
    <section id="reviews" className={cn(SAND, 'relative overflow-hidden py-14 md:py-24')}>
      <div className="reveal relative mx-auto max-w-4xl px-5 text-center">
        <Eyebrow>From our authors</Eyebrow>
        <Title className="mt-2">Writers who finally have a <Hl>home</Hl> for their books.</Title>
        <Body className="mx-auto mt-4 max-w-2xl">You bring the story. Here's what happened when they let AuthorsARC help with what comes next.</Body>
      </div>
      <ReviewsMarquee />
    </section>
  )
}

// ---------- Pricing ----------
/** Momentum's live prices from the plan list. null while Momentum is not on sale (the server leaves it out). */
function useMomentumPrices() {
  const [prices, setPrices] = useState(null)
  useEffect(() => {
    let live = true
    fetchPlans().then((d) => {
      const plan = (d.plans ?? d ?? []).find((p) => p.tier === 'momentum')
      if (!live || !plan) return
      const of = (i) => plan.prices.find((x) => x.interval === i)
      setPrices({ month: of('month'), year: of('year'), trialDays: plan.trialDays })
    }).catch(() => {})
    return () => { live = false }
  }, [])
  return prices
}

const money = (amount) => `$${Number(amount).toFixed(2)}`

/** Live now vs. still being built: the card says so, so nobody buys a promise. */
const MOMENTUM_FEATURES = [
  ['Reader reviews on your website', true],
  ['SEO & sharing controls (Google and social previews)', true],
  ['Reader inbox: reply to messages from your dashboard', true],
  ['Welcome email series for new fans', false],
  ['Free lead magnet with one-time download links', false],
  ['Sell ebooks and audiobooks with your own Stripe', false],
]

function MomentumCard({ prices, yearly }) {
  const price = yearly ? prices.year ?? prices.month : prices.month
  const monthly = prices.month?.amount
  const saving = yearly && prices.year && monthly ? Math.round((1 - prices.year.amount / (monthly * 12)) * 100) : 0
  return (
    <div className="relative mx-auto w-full max-w-[560px] animate-in fade-in slide-in-from-bottom-2 duration-700">
      <div className="relative h-full overflow-hidden rounded-[26px] bg-ink p-5 text-white shadow-[0_40px_90px_-40px_rgba(25,26,34,.7)] sm:rounded-[32px] sm:p-7 md:p-9">
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-rust/30 blur-3xl" />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[1.5px] text-gold sm:text-[12px] sm:tracking-[1.8px]"><Sparkles className="size-3.5" />AuthorsARC Momentum</span>
          <div className="mt-5 flex flex-wrap items-end gap-x-3 gap-y-1 sm:mt-7">
            <span className="font-serif text-[52px] font-bold leading-none tracking-[-2px] sm:text-[64px] md:text-[76px]">{price ? money(price.amount) : ''}</span>
            <span className="pb-2 text-[16px] font-semibold text-white/60">/ {yearly && prices.year ? 'year' : 'month'}</span>
            {saving > 0 && <span className="mb-2 rounded-full bg-gold/25 px-3 py-1 text-[13px] font-bold text-gold">Save {saving}%</span>}
          </div>
          <p className="mt-2 text-[14px] text-white/60 sm:text-[15px]">{yearly && prices.year ? 'Billed yearly' : 'Billed monthly'} · No setup fee · Cancel anytime</p>
          <CtaButton to="/get-started?tier=momentum" className="mt-5 w-full sm:mt-6 sm:!py-4 sm:text-[17px]">Start with Momentum →</CtaButton>
          <div className="my-5 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent sm:my-7" />
          <p className="text-[13px] font-bold uppercase tracking-[2.5px] text-white/55">Everything in Foundation, plus</p>
          <ul className="mt-3 space-y-2.5 sm:mt-4 sm:space-y-3">
            {MOMENTUM_FEATURES.map(([item, live]) => (
              <li key={item} className="flex items-start gap-3 text-[15px] leading-snug sm:text-[16px] md:text-[17px]">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold/20 text-gold"><Check className="size-3" strokeWidth={3.5} /></span>
                <span>{item}{!live && <span className="ml-2 inline-block rounded-full border border-white/25 px-2 py-px align-middle text-[11px] font-semibold text-white/70">Rolling out soon</span>}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export function FoundationPricing({ more = true }) {
  const [yearly, setYearly] = useState(false)
  const momentum = useMomentumPrices()
  const included = ['Professional author website', 'Website hosting and SSL', 'Choice of professionally designed author styles', 'Pages for you and your books', 'Reader signup form', 'Built-in reader and contact list', 'AuthorsARC account and dashboard']
  const addOns = ['Custom domain', 'Email campaigns', 'Additional books', 'Publishing help', 'Marketing support', 'More AuthorsARC tools as they become available']
  const seg = (on) => cn('flex-1 rounded-full px-4 py-2 text-[14px] font-semibold transition', on ? 'bg-ink text-white shadow-sm' : 'text-ink/60 hover:text-ink')
  return (
    <section id="pricing" className="relative scroll-mt-24 overflow-hidden bg-paper px-5 py-14 md:py-20">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-24 size-[520px] -translate-x-1/2 rounded-full bg-rust/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        {more && (
          <div className="reveal mx-auto mb-14 max-w-3xl text-center">
            <Eyebrow>Simple pricing</Eyebrow>
            <Title className="mt-2 md:text-[52px]">One simple foundation. Build from <Hl>there.</Hl></Title>
            <Body className="mt-4">Start with everything you need to establish your professional author home. Then add only what you need as your author journey grows.</Body>
          </div>
        )}

        {momentum && (
          <div className="mb-8 flex justify-center sm:mb-10">
            <div role="tablist" aria-label="Billing period" className="flex w-[240px] rounded-full bg-[#F2EADD] p-1">
              <button type="button" role="tab" aria-selected={!yearly} onClick={() => setYearly(false)} className={seg(!yearly)}>Monthly</button>
              <button type="button" role="tab" aria-selected={yearly} onClick={() => setYearly(true)} className={seg(yearly)}>Yearly</button>
            </div>
          </div>
        )}
        <div className={cn('grid gap-8 [&>*]:min-w-0', momentum ? 'items-stretch lg:grid-cols-2 lg:gap-8' : 'items-center lg:grid-cols-[.9fr_1.1fr] lg:gap-14')}>
          {!momentum && <AriaFrame src="/aria/pricing.webp" alt="Aria at her desk with the AuthorsARC Foundation plan on her laptop" caption="Finally, one place to start without needing a PhD in marketing & tech." className="order-2 mx-auto w-full max-w-[260px] sm:max-w-[440px] lg:order-1" imgClass="aspect-[4/5]" />}

          {/* No scroll-reveal class here: this card re-renders when Momentum's prices arrive, which would drop the added "in" class and leave it invisible. */}
          <div className={cn('relative mx-auto w-full max-w-[560px] animate-in fade-in duration-700', !momentum && 'order-1 lg:order-2')}>
            <div aria-hidden className="absolute -inset-px rounded-[34px] bg-gradient-to-br from-rust/60 via-gold/50 to-rust/20 opacity-80 blur-[1px]" />
            <div className="relative h-full overflow-hidden rounded-[26px] bg-white p-5 shadow-[0_40px_90px_-40px_rgba(240,91,69,.55)] sm:rounded-[32px] sm:p-7 md:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rust/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[1.5px] text-rust sm:text-[12px] sm:tracking-[1.8px]"><Sparkles className="size-3.5" />AuthorsARC Foundation</span>
                {!momentum && (
                  <div role="tablist" aria-label="Billing period" className="flex w-full rounded-full bg-[#F2EADD] p-1 sm:w-[210px]">
                    <button type="button" role="tab" aria-selected={!yearly} onClick={() => setYearly(false)} className={seg(!yearly)}>Monthly</button>
                    <button type="button" role="tab" aria-selected={yearly} onClick={() => setYearly(true)} className={seg(yearly)}>Yearly</button>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-end gap-x-3 gap-y-1 sm:mt-7">
                <span className="font-serif text-[52px] font-bold leading-none tracking-[-2px] text-ink sm:text-[64px] md:text-[76px]">{yearly ? '$99.70' : '$9.97'}</span>
                <span className="pb-2 text-[16px] font-semibold text-[#6D7078]">/ {yearly ? 'year' : 'month'}</span>
                {yearly && <span className="mb-2 rounded-full bg-gold/25 px-3 py-1 text-[13px] font-bold text-[#8A6410]">Save 17% · about $8.31/mo</span>}
              </div>
              <p className="mt-2 text-[14px] text-[#6D7078] sm:text-[15px]">{yearly ? 'Billed yearly' : 'Billed monthly'} · No setup fee · Cancel anytime</p>

              <CtaButton className="mt-5 w-full sm:mt-6 sm:!py-4 sm:text-[17px]">Start with the Foundation →</CtaButton>

              <div className="my-5 h-px sm:my-7 bg-gradient-to-r from-transparent via-black/15 to-transparent" />
              <p className="text-[13px] font-bold uppercase tracking-[2.5px] text-ink/55">Everything included</p>
              <ul className="mt-3 space-y-2.5 sm:mt-4 sm:space-y-3">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-ink sm:text-[16px] md:text-[17px]">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-rust/10 text-rust"><Check className="size-3" strokeWidth={3.5} /></span>{item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-center font-serif text-[14px] italic text-[#6D7078] sm:mt-6 sm:text-[15px]">Everything you need to start building your author presence.</p>
            </div>
          </div>
          {momentum && <MomentumCard prices={momentum} yearly={yearly} />}
        </div>

        <div className="mt-12 grid items-center gap-8 border-t border-black/10 pt-10 md:mt-20 md:grid-cols-[1.1fr_.9fr] md:gap-14 md:pt-16">
          <div className="reveal-l">
            <h3 className="font-serif text-[25px] font-semibold leading-tight text-ink sm:text-[30px] md:text-[40px]">Add what you need, <Hl>when you need it.</Hl></h3>
            <Body className="mt-3 md:text-[19px]">Your Foundation stays simple. When you're ready for more, add the tools and services that make sense for your author journey.</Body>
            <ul className="mt-5 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-3">
              {addOns.map((item, i) => (
                <li key={item} className={cn("flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-3 py-2.5 text-[13.5px] font-medium leading-tight text-ink sm:gap-3 sm:px-4 sm:py-3 sm:text-[16px]", (i === 0 || i === addOns.length - 1) && "col-span-2 sm:col-span-1")}>
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-rust text-white sm:size-7"><Plus className="size-3.5 sm:size-4" strokeWidth={3} /></span>{item}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-serif text-[20px] font-semibold leading-tight text-ink sm:mt-8 sm:text-[22px] md:text-[28px]">Start with the foundation. Grow on your terms.</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <CtaButton />
              {more && <TextLink to="/pricing">See everything that’s included →</TextLink>}
            </div>
          </div>
          <AriaFrame src="/aria/grow.webp" alt="Start simple, grow from there: a young tree growing from the AuthorsARC foundation" className="mx-auto w-full max-w-[240px] sm:max-w-[380px]" />
        </div>
      </div>
    </section>
  )
}

// ---------- Why AuthorsARC exists ----------
export function WhyWeExist() {
  return (
    <section id="story" className={cn(SAND, 'px-5 py-14 md:py-24')}>
      <div className="mx-auto grid max-w-6xl items-center gap-9 md:grid-cols-[.9fr_1fr] md:gap-16">
        <AriaFrame src="/aria/stage.webp" alt="AuthorsARC founders welcomed on stage by an audience of authors" className="order-2 mx-auto w-full max-w-[260px] sm:max-w-[468px] md:order-1" imgClass="aspect-[468/700]" />
        <div className="reveal-r order-1 md:order-2">
          <Eyebrow>Why AuthorsARC exists</Eyebrow>
          <Title className="mt-2 md:text-[52px]">I didn’t set out to build <Hl italic>another</Hl> website company.</Title>
          <div className="mt-5 space-y-3 text-[16px] leading-[1.55] text-ink sm:mt-6 sm:space-y-4 sm:text-[18px] md:text-[20px]">
            <p>I’m an author too. I’ve written books, published my own, and helped other authors bring theirs into the world.</p>
            <p>And even after spending decades working in technology, I kept seeing the same problem: writing the book was only the beginning.</p>
            <p>Suddenly authors were expected to understand formatting, publishing platforms, websites, email, marketing, sales, and a dozen other things they never signed up to become experts in.</p>
            <p>I watched author after author hit the same wall I did.</p>
          </div>
          <h3 className="mt-6 font-serif text-[21px] font-semibold leading-snug text-ink sm:mt-7 sm:text-[24px] md:text-[28px]">AuthorsARC was built to make the rest of the journey simpler.</h3>
          <p className="mt-2 text-[16px] font-semibold text-ink sm:text-[18px] md:text-[20px]">You bring the story. We’ll help with what comes next.</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-7">
            <CtaButton />
            <TextLink to="/our-story" className="no-underline">Read Our Story →</TextLink>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---------- FAQ ----------
const FAQS = [
  ['Do I need to know anything about websites or technology?', 'No. That’s kind of the point. AuthorsARC is built for authors, not web developers. Give us the information you already have about you and your book, choose the look you like, and we take care of the technical side.'],
  ['What do I need to get started?', 'Your book title, Amazon link or ISBN, book cover, author bio, and a little information about you and your work. We’ll guide you through what we need. No blank website staring back at you waiting to be designed.'],
  ['Can I use my own domain name?', 'Absolutely. You can get started with your AuthorsARC site and add a custom domain when you’re ready, so readers can find you at your own web address.'],
  ['What happens when a reader signs up on my website?', 'Their information goes into your built-in reader and contact list, so the people discovering your work don’t simply disappear. When you’re ready, you can add email campaigns to stay connected with them.'],
  ['What if I need more later?', 'That’s exactly how AuthorsARC is designed. Start with your Foundation, then add what makes sense for you, such as additional books, email campaigns, a custom domain, publishing help, marketing support, and new AuthorsARC services as they become available. You grow when you’re ready, not because we forced you into a bigger package.'],
  ['Can I add more books later?', 'Absolutely. Start with the books you need today and add more as your catalog grows. Your AuthorsARC site is meant to grow along with your author journey.'],
  ['Can readers buy my book from my website?', 'Your site can send readers directly to the places where your book is available for purchase, so they can move from discovering your book to buying it without hunting around for the right link.'],
  ['Do I have to add email campaigns or a custom domain right away?', 'No. Start with the Foundation and keep things simple. Add a custom domain, email campaigns, publishing help, marketing support, or other services only when they make sense for you.'],
  ['What if I decide AuthorsARC isn’t right for me?', 'No problem. There’s no setup fee and no long-term commitment. You can cancel your AuthorsARC Foundation whenever you need to.'],
]
export function AriaFaq() {
  const [open, setOpen] = useState(-1)
  return (
    <section id="faq" className="bg-paper px-5 py-14 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-[.75fr_1fr] md:gap-14">
        <div>
          <div className="reveal-l">
            <p className="text-[12px] font-bold uppercase tracking-[2.5px] text-rust sm:text-[16px] sm:tracking-[3px] md:text-[22px]">Questions, answered</p>
            <Title className="mt-2 tracking-[-1px] md:text-[54px]">A few things you might be <Hl>wondering</Hl>.</Title>
            <Body className="mt-4">If you still have questions after this, we’re here to help.</Body>
          </div>
          <AriaFrame src="/aria/faq.webp" alt="Aria in a cosy bunny onesie reading Frequently Asked Questions for Dummies by the fire" caption="Good news: you don’t need to figure out everything tonight." className="mt-10 hidden w-full max-w-[300px] md:block" imgClass="aspect-[4/5]" />
        </div>
        <div className="reveal-r">
          <div className="space-y-2">
            {FAQS.map(([q, a], i) => (
              <div key={q} className="rounded-xl border border-black/10 bg-white">
                <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-serif text-[15.5px] font-medium leading-snug text-ink sm:gap-4 sm:py-3.5 sm:text-[18px] md:text-[20px]">
                  {q}<ChevronDown className={cn('size-5 shrink-0 transition-transform', open === i && 'rotate-180')} />
                </button>
                <div className={cn('grid transition-all duration-300', open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                  <div className="overflow-hidden"><Body className="px-4 pb-4 text-[15px] sm:text-[16px] md:text-[18px]">{a}</Body></div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[16px] font-medium text-ink sm:mt-7 sm:text-[17px] md:text-[19px]">Still have questions? Start simple. We’ll help with the rest.</p>
          <div className="mt-5 flex flex-col items-start gap-3">
            <CtaButton />
            <TextLink to="/how-it-works" className="no-underline">See How It Works →</TextLink>
          </div>
          <AriaFrame src="/aria/faq.webp" alt="Aria in a cosy bunny onesie reading Frequently Asked Questions for Dummies by the fire" caption="Good news: you don’t need to figure out everything tonight." className="mx-auto mt-8 w-full max-w-[240px] md:hidden" imgClass="aspect-[4/5]" />
        </div>
      </div>
    </section>
  )
}

// ---------- Closing ----------
export function ClosingCta({ note }) {
  return (
    <section className={cn(SAND, 'px-5 py-14 md:py-24')}>
      <div className="reveal mx-auto max-w-4xl text-center">
        <h2 className="font-serif text-[26px] font-bold leading-[1.2] text-black sm:text-[32px] md:text-[43px]">You wrote the book. Let’s build what comes next.</h2>
        {note && <Body className="mt-4">{note}</Body>}
        <div className="mt-6 flex flex-col items-center gap-2 sm:mt-8 sm:gap-3">
          <CtaButton className="magnetic" />
          <GhostButton to="/how-it-works" className="border-transparent px-4 py-1 hover:bg-transparent hover:text-rust">See How It Works →</GhostButton>
        </div>
      </div>
    </section>
  )
}
