import { ArrowRight, Check, Clock, FileText, Globe, Layers, LifeBuoy, Mail, MessageCircle, Palette, Rocket, ShieldCheck, ShoppingCart, Wand2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GsFooter, GsHeader } from '@/components/getstarted/Chrome'
import useReveal from '@/hooks/useReveal'
import { styleOptions } from '@/data'

const STEPS = [
  {
    no: '01',
    icon: FileText,
    title: 'Share your book details',
    text: 'Tell us about you and your book. Send your title, your bio and a photo, plus an Amazon or ISBN link. Anything you don’t have yet can be added later.',
    checklist: ['Author name, bio and photo', 'Book title and description', 'Amazon link or ISBN (optional)', 'Cover image (optional, we can fetch it)'],
    time: 'Under 5 minutes',
  },
  {
    no: '02',
    icon: Palette,
    title: 'Choose your style',
    text: 'Pick the look that suits your genre. Every style is fully responsive, and you can switch at any time without losing a word.',
    checklist: ['Five designer-made styles', 'Live preview before you decide', 'Switch styles any time', 'Your content moves with you'],
    time: 'Takes a minute',
  },
  {
    no: '03',
    icon: Rocket,
    title: 'Go live with your author website',
    text: 'We build your site and send you a private preview link. Review it, ask for changes, then publish, with hosting, SSL and buy links included.',
    checklist: ['Private preview before launch', 'Hosting and SSL included', 'Buy buttons for Amazon and more', 'Reader newsletter built in'],
    time: 'Usually within 1 business day',
  },
]

const HANDLED = [
  [Globe, 'Domain & DNS', 'Use our free authorsarc.com address or connect your own domain.'],
  [ShieldCheck, 'Hosting & security', 'Fast hosting, SSL certificates and regular updates, all included.'],
  [ShoppingCart, 'Buy-link buttons', 'Amazon, Bookshop.org, Barnes & Noble and Apple Books in one click.'],
  [Mail, 'Reader newsletter', 'A signup form on every page. You own the list and can export it any time.'],
  [Layers, 'Dedicated book pages', 'Each title gets its own page with cover, blurb and retailer links.'],
  [LifeBuoy, 'Real human support', 'Questions answered by people who know authors, within one business day.'],
]

const TIMELINE = [
  ['Day 0', 'You submit your details and choose a style.'],
  ['Within 1 business day', 'We send your private preview link.'],
  ['Review', 'Ask for changes. We keep going until it feels right.'],
  ['Launch', 'We publish your site, and you share it with readers.'],
]

export default function HowItWorks() {
  useReveal()
  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-foreground">
      <GsHeader />

      {/* hero */}
      <section className="relative px-6 pb-16 pt-36 text-center md:pt-44">
        <div className="pointer-events-none absolute -left-32 top-0 size-[520px] rounded-full bg-rust/15 blur-[120px]" />
        <div className="relative mx-auto max-w-3xl">
          <span className="reveal inline-flex items-center gap-2 rounded-full border border-sand bg-white px-3.5 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm"><Wand2 className="size-3.5 text-primary" />From manuscript to website</span>
          <h1 className="reveal mt-5 font-serif text-[40px] leading-[1.08] tracking-tight md:text-6xl" style={{ '--d': '.05s' }}>Live in <span className="text-primary">three</span> simple steps.</h1>
          <p className="reveal mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground" style={{ '--d': '.1s' }}>No code, no plugins, no agency. We do the heavy lifting, and you stay focused on your next book.</p>
        </div>
      </section>

      {/* steps */}
      <section className="px-6 pb-24">
        <div className="relative mx-auto max-w-5xl">
          <div className="pointer-events-none absolute bottom-10 left-6 top-10 hidden w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent md:left-1/2 md:block" />
          <div className="space-y-16 md:space-y-24">
            {STEPS.map((s, i) => {
              const flip = i % 2 === 1
              return (
                <div key={s.no} className={`reveal grid items-center gap-8 md:grid-cols-2 md:gap-16 ${flip ? 'md:[&>*:first-child]:order-2' : ''}`}>
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="font-serif text-6xl leading-none text-primary/25">{s.no}</span>
                      <span className="grid size-12 place-items-center rounded-2xl bg-ink text-white shadow-lg shadow-ink/20"><s.icon className="size-5" /></span>
                    </div>
                    <h2 className="mt-5 font-serif text-3xl tracking-tight md:text-4xl">{s.title}</h2>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"><Clock className="size-4" />{s.time}</span>
                  </div>
                  <div className="rounded-3xl border border-sand bg-white p-7 shadow-[0_30px_80px_-40px_rgba(11,20,38,.3)] transition-transform duration-500 hover:-translate-y-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-muted-foreground">What you’ll need</p>
                    <ul className="mt-4 space-y-3.5">
                      {s.checklist.map((c) => (
                        <li key={c} className="flex items-center gap-3 text-sm"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent text-primary"><Check className="size-3.5" strokeWidth={3} /></span>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* styles strip */}
      <section className="bg-sand/50 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mx-auto max-w-2xl text-center">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[.2em] text-primary">Step two, up close</span>
            <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">Five looks for every genre</h2>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5">
            {styleOptions.map((s, i) => (
              <a key={s.id} href={s.demo} target="_blank" rel="noopener" className="reveal group overflow-hidden rounded-2xl border border-sand bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ '--d': `${i * 0.05}s` }}>
                <span className="block aspect-[4/3] overflow-hidden bg-secondary"><img src={s.img} alt={`${s.name} template`} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-110" /></span>
                <span className="block p-3.5">
                  <span className="block text-sm font-bold">{s.name}</span>
                  <span className="block text-[11px] text-muted-foreground">{s.blurb}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* timeline */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="reveal text-center">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[.2em] text-primary">Typical timeline</span>
            <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">From submit to live</h2>
          </div>
          <ol className="mt-14 grid gap-4 md:grid-cols-4">
            {TIMELINE.map(([when, what], i) => (
              <li key={when} className="reveal relative rounded-3xl border border-sand bg-white p-6 shadow-sm" style={{ '--d': `${i * 0.08}s` }}>
                <span className="grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-white shadow-lg shadow-primary/30">{i + 1}</span>
                <p className="mt-4 text-sm font-bold">{when}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{what}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* what we handle */}
      <section className="bg-ink px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mx-auto max-w-2xl text-center">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[.2em] text-gold">Everything included</span>
            <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">We handle the technical stuff</h2>
            <p className="mt-4 text-white/65">So you can spend your time writing, not wrestling with DNS records and plugins.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HANDLED.map(([Icon, t, d], i) => (
              <div key={t} className="reveal rounded-3xl border border-white/10 bg-white/[.04] p-6 transition-colors duration-300 hover:bg-white/[.08]" style={{ '--d': `${(i % 3) * 0.07}s` }}>
                <span className="grid size-11 place-items-center rounded-2xl bg-primary text-white"><Icon className="size-5" /></span>
                <h3 className="mt-5 font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* cta */}
      <section className="px-6 py-24">
        <div className="reveal mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-4xl tracking-tight md:text-5xl">Ready when you are.</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Start with the form, or talk to a real person first. Either way, we’ll help you get there.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg"><a href="/get-started">Start my website <ArrowRight /></a></Button>
            <Button asChild size="lg" variant="outline"><a href="/contact"><MessageCircle />Talk to us</a></Button>
          </div>
        </div>
      </section>

      <GsFooter />
    </div>
  )
}
