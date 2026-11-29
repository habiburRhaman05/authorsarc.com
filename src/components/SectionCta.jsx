import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function SectionCta({
  eyebrow,
  title,
  accent,
  description,
  primaryLabel = 'Build my author site',
  secondaryLabel = 'Talk to us',
  secondaryHref = '/contact',
}) {
  return (
    <section className="relative overflow-hidden px-6 py-20 md:py-24">
      <div className="pointer-events-none absolute -left-32 top-0 size-[420px] rounded-full bg-rust/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 size-[420px] rounded-full bg-gold/10 blur-[120px]" />
      <div className="reveal relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-rust/15 bg-gradient-to-br from-white via-white to-rust/[0.04] px-6 py-12 text-center shadow-[0_35px_90px_-50px_rgba(11,20,38,.3)] sm:px-10 md:py-16">
        <div className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-gold/15 blur-[90px]" />
        <div className="relative mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-rust/15 bg-white/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[.18em] text-rust">
            <Sparkles className="size-3.5" />{eyebrow}
          </span>
          <h2 className="mt-5 font-serif text-4xl leading-tight tracking-tight md:text-5xl">
            {title} {accent && <span className="text-primary">{accent}</span>}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="/get-started">{primaryLabel} <ArrowRight /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-sand bg-white/70 hover:bg-white">
              <a href={secondaryHref}><MessageCircle />{secondaryLabel}</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
