'use client'

import { useEffect, useState } from 'react'
import { Link, useSearchParams } from '@/lib/router'
import { ArrowUpRight, BookOpen, Check, Eye, Loader2, X } from 'lucide-react'
import { GsFooter, GsHeader } from '@/components/layout/Chrome'
import { AriaSays, Body, Eyebrow, Hl, Title } from '@/components/brand/Brand'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { fetchPlans } from '@/features/onboarding/api'
import { getAuth, getSession } from '@/lib/session'
import { myOverview } from '@/features/dashboard/api'
import { useOffers } from '@/content/ContentProvider'
import { plansToChoose } from '@/content/offers'
import { PLAN_LEVELS } from '@/content/pricing'
import { templateId } from '@/content/templates'

const MONTHLY_BOOKS = 3
const tierOf = (p) => (p?.tier === 'momentum' ? 'momentum' : 'foundation')
function savings(plan) {
  const m = plan.prices.find((p) => p.interval === 'month')?.amount
  const y = plan.prices.find((p) => p.interval === 'year')?.amount
  if (!m || !y || y >= m * 12) return 0
  return Math.round(((m * 12 - y) / (m * 12)) * 100)
}

/** What a plan includes, in the words of its card on the website. */
function Included({ card, plan, limit }) {
  const all = card?.points.length ? card.points : (plan.includes ?? []).map((title) => ({ title, soon: false }))
  return all.slice(0, limit).map(({ title, soon }) => (
    <li key={title} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-forest" /><span>{title}{soon && <span className="ml-1.5 whitespace-nowrap rounded-full border border-black/15 px-1.5 text-[10.5px] font-semibold text-muted-foreground">Rolling out soon</span>}</span></li>
  ))
}

/** Side panel: the website this plan gives you. */
function Preview({ plan, meta, card, interval, action, onClose }) {
  const price = plan.prices.find((p) => p.interval === interval) ?? plan.prices[0]
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button type="button" aria-label="Close preview" onClick={onClose} className="absolute inset-0 bg-ink/40 backdrop-blur-sm animate-in fade-in" />
      <aside className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-white shadow-2xl animate-in slide-in-from-right duration-300">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-sand bg-white/95 px-6 py-4 backdrop-blur">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-primary">Website preview</p>
            <h3 className="font-serif text-2xl">{plan.style}{meta && <span className="text-muted-foreground"> · {meta.blurb}</span>}</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-10 place-items-center rounded-full hover:bg-secondary"><X className="size-5" /></button>
        </div>
        <div className="space-y-6 p-6">
          {meta?.image.src && (
            <div className="overflow-hidden rounded-2xl border border-sand shadow-lg">
              <div className="flex items-center gap-1.5 border-b border-sand bg-secondary px-3 py-2"><span className="size-2.5 rounded-full bg-[#F87171]" /><span className="size-2.5 rounded-full bg-[#FBBF24]" /><span className="size-2.5 rounded-full bg-[#34D399]" /><span className="ml-3 truncate text-xs text-muted-foreground">yourname.com</span></div>
              <img src={meta.image.src} alt={`${plan.style} website template`} className="w-full" />
            </div>
          )}
          {meta && (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground"><b className="text-foreground">Best for:</b> {meta.best}</p>
              <div className="flex gap-2">{meta.colors.map((c) => <span key={c} className="size-7 rounded-full border border-black/10" style={{ background: c }} />)}</div>
            </div>
          )}
          <div className="rounded-2xl bg-secondary p-5">
            <p className="text-2xl font-bold">{price.label}</p>
            {plan.trialDays > 0 && <p className="mt-1 text-sm text-muted-foreground">{plan.trialDays}-day free trial, cancel any time</p>}
            <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
              <li className="flex gap-2"><BookOpen className="mt-0.5 size-4 shrink-0 text-primary" />{interval === 'year' ? 'Unlimited books' : `Up to ${MONTHLY_BOOKS} books`}</li>
              <Included card={card} plan={plan} />
            </ul>
          </div>
          <div className="flex flex-wrap gap-3">
            {action}
            {meta?.demo && <a href={meta.demo} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-1.5 rounded-full border border-sand px-5 text-sm font-semibold hover:bg-secondary">Open the live template <ArrowUpRight className="size-4" /></a>}
          </div>
        </div>
      </aside>
    </div>
  )
}

export default function ChoosePlan() {
  const offers = useOffers()
  const session = getSession()
  const auth = getAuth()
  const isAuthor = auth?.token && auth?.user?.role === 'author'
  const [plans, setPlans] = useState(null)
  const [mine, setMine] = useState(null) // overview of a signed-in author: { plan, upgradeUrl, billing }
  const [error, setError] = useState('')
  const [interval, setInterval] = useState('month')
  const [params] = useSearchParams()
  const [tier, setTier] = useState(params.get('tier') === 'momentum' || session?.tier === 'momentum' ? 'momentum' : 'foundation')
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    fetchPlans(session?.email || auth?.user?.email).then((d) => setPlans(d.plans ?? d)).catch((e) => setError(e.message))
    if (isAuthor) myOverview().then((d) => { setMine(d); if (d.plan?.interval) setInterval(d.plan.interval); if (d.tier) setTier(d.tier) }).catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const current = mine?.plan
  const subscribed = Boolean(current) && mine?.billing?.status !== 'cancelled'
  const chosen = (session?.style || current?.style || '').toLowerCase()
  // Both tiers are listed only once Momentum is on sale; until then this page shows Foundation as before.
  // Someone who already has a plan sees every plan, also one that is no longer offered to new authors.
  const choice = subscribed ? plans || [] : plansToChoose(plans || [], offers)
  const cardFor = (level) => offers.cards.find((card) => card.plan === level)
  const nameOf = (level) => cardFor(level)?.name ?? PLAN_LEVELS[level]
  const styleMeta = (style) => offers.templates.find((t) => t.id === templateId(String(style)))
  const tiers = [...new Set(choice.map(tierOf))]
  const shownTier = tiers.includes(tier) ? tier : tiers[0] ?? 'foundation'
  const visible = choice.filter((p) => tierOf(p) === shownTier && p.prices.some((x) => x.interval === interval))
  const bestSaving = Math.max(0, ...choice.map(savings))

  const actionFor = (p, price, big = false) => {
    const isCurrent = subscribed && current.planId === p.id && current.interval === interval
    const cls = cn('w-full', big && 'h-11')
    if (isCurrent) return <Button disabled className={cls}>Your current plan</Button>
    // Already subscribed: another payment link would create a second sub-account and a second charge.
    if (subscribed) {
      return mine?.upgradeUrl
        ? <Button asChild className={cls}><a href={mine.upgradeUrl} target="_blank" rel="noopener">Switch in billing <ArrowUpRight /></a></Button>
        : <Button disabled className={cls}>Contact support to switch</Button>
    }
    return price?.paymentUrl
      ? <Button asChild className={cls}><a href={price.paymentUrl}>Start free trial</a></Button>
      : <Button disabled className={cls}>Coming soon</Button>
  }

  return (
    <div className="min-h-screen bg-paper text-foreground">
      <GsHeader />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-32 sm:px-6 md:pt-40">
        <div className="text-center">
          <Eyebrow>{subscribed ? 'Your plan' : 'Chapter two · Choose'}</Eyebrow>
          <Title as="h1" className="mt-3 md:text-[58px]">{subscribed ? <>Your AuthorsARC <Hl>plan.</Hl></> : <>Choose the look that feels like <Hl>you.</Hl></>}</Title>
          {!subscribed && <AriaSays className="mt-4">This one says mysterious novelist. This one says I own bookmarks.</AriaSays>}
        </div>
        <Body className="mx-auto mt-4 max-w-2xl text-center">
          {subscribed
            ? 'Every plan includes your author website. The style decides how it looks; yearly plans add unlimited books.'
            : 'Your details are saved. Pick the look you love and start your free trial - your website is built right after.'}
        </Body>

        {subscribed && (
          <div className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-between gap-4 rounded-[28px] border-2 border-black bg-white p-6 shadow-[8px_9px_14px_0_rgba(112,112,112,.55)]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">Current plan</p>
              <p className="mt-1 font-serif text-2xl">{nameOf(tierOf(current))} · {current.style} <span className="font-sans text-base font-semibold text-muted-foreground">· {current.label}</span></p>
              <p className="text-sm text-muted-foreground">{current.status === 'trialing' ? 'Free trial' : current.status === 'active' ? 'Active' : current.status}{' · '}{current.interval === 'year' ? 'Unlimited books' : `Up to ${MONTHLY_BOOKS} books`}</p>
            </div>
            <p className="max-w-xs text-xs text-muted-foreground">To switch plan or go yearly, use <b>Switch in billing</b>. Your website, books and fans stay as they are.</p>
          </div>
        )}

        {tiers.length > 1 && (
          <div role="tablist" aria-label="Plan" className="mx-auto mt-8 grid max-w-2xl grid-cols-2 gap-3">
            {tiers.map((t) => (
              <button key={t} type="button" role="tab" aria-selected={shownTier === t} onClick={() => setTier(t)}
                className={cn('rounded-2xl border-2 bg-white p-4 text-left transition', shownTier === t ? 'border-rust ring-4 ring-rust/15' : 'border-black/15 hover:border-black/40')}>
                <span className="block font-serif text-xl font-semibold text-ink">{nameOf(t)}</span>
                <span className="mt-1 block text-xs leading-snug text-muted-foreground sm:text-[13px]">{cardFor(t)?.text}</span>
              </button>
            ))}
          </div>
        )}

        <div className="mt-8 flex justify-center">
          <div className="inline-flex rounded-full bg-[#EDE6DA] p-1">
            {['month', 'year'].map((i) => (
              <button key={i} type="button" onClick={() => setInterval(i)} className={cn('rounded-full px-5 py-2 text-sm font-semibold transition', interval === i ? 'border border-rust bg-white text-ink' : 'text-ink/50 hover:text-ink')}>
                {i === 'month' ? 'Monthly' : 'Yearly'}
                {i === 'year' && bestSaving > 0 && <span className={cn('ml-2 rounded-full px-2 py-0.5 text-[10px]', 'text-rust')}>Save {bestSaving}%</span>}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="mt-10 text-center text-red-600">Could not load plans: {error}</p>}
        {!plans && !error && <div className="mt-16 flex justify-center"><Loader2 className="size-6 animate-spin" /></div>}

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => {
            const price = p.prices.find((x) => x.interval === interval)
            const meta = styleMeta(p.style)
            const isCurrent = subscribed && current.planId === p.id && current.interval === interval
            const highlight = isCurrent || (!subscribed && chosen && p.style.toLowerCase() === chosen)
            const card = cardFor(tierOf(p))
            const extra = (card?.points ?? p.includes ?? []).length - 5
            return (
              <div key={p.id} className={cn('group flex flex-col overflow-hidden rounded-[32px] border-2 bg-white shadow-[8px_9px_14px_0_rgba(112,112,112,.5)] transition hover:-translate-y-1', highlight ? 'border-rust ring-4 ring-rust/20' : 'border-black')}>
                <button type="button" onClick={() => setPreview(p)} className="relative block aspect-[3/2] overflow-hidden bg-secondary text-left" aria-label={`Preview the ${p.style} website`}>
                  {meta?.image.src && <img src={meta.image.src} alt="" loading="lazy" className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />}
                  <span className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition group-hover:bg-ink/35 group-hover:opacity-100"><span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold"><Eye className="size-4" />Preview website</span></span>
                  {highlight && <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white shadow">{isCurrent ? 'Current plan' : 'Your chosen style'}</span>}
                </button>
                <div className="flex flex-1 flex-col p-6">
                  {tiers.length > 1 && <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-rust">{nameOf(tierOf(p))}</p>}
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-serif text-[26px] font-semibold text-ink">{p.style}</h2>
                    {meta && <span className="text-xs text-muted-foreground">{meta.blurb}</span>}
                  </div>
                  <p className="mt-2 font-serif text-[36px] font-bold text-rust">{price.label.split('/')[0]}<span className="text-base font-medium text-muted-foreground">/{interval === 'year' ? 'year' : 'month'}</span></p>
                  {interval === 'year' && savings(p) > 0 && <p className="text-xs font-semibold text-forest">Save {savings(p)}% vs monthly</p>}
                  {p.trialDays > 0 && <p className="mt-1 text-sm text-muted-foreground">{p.trialDays}-day free trial</p>}
                  {p.description && <p className="mt-3 text-sm text-muted-foreground">{p.description}</p>}
                  <ul className="mt-4 flex-1 space-y-2 border-t border-sand pt-4 text-sm">
                    <li className="flex gap-2 font-semibold"><BookOpen className="mt-0.5 size-4 shrink-0 text-primary" />{interval === 'year' ? 'Unlimited books' : `Up to ${MONTHLY_BOOKS} books`}</li>
                    <Included card={card} plan={p} limit={5} />
                    {extra > 0 && <li><button type="button" onClick={() => setPreview(p)} className="text-xs font-semibold text-primary hover:underline">+ {extra} more</button></li>}
                  </ul>
                  <div className="mt-5 grid gap-2">
                    {actionFor(p, price)}
                    <button type="button" onClick={() => setPreview(p)} className="text-sm font-semibold text-muted-foreground hover:text-foreground">Preview website</button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        {!subscribed && <p className="mt-10 text-center text-sm text-muted-foreground">Already paid? <Link className="underline" to="/building">See your build progress</Link></p>}
      </main>
      <GsFooter />
      {preview && (
        <Preview
          plan={preview}
          meta={styleMeta(preview.style)}
          card={cardFor(tierOf(preview))}
          interval={interval}
          onClose={() => setPreview(null)}
          action={<div className="min-w-[200px]">{actionFor(preview, preview.prices.find((x) => x.interval === interval) ?? preview.prices[0], true)}</div>}
        />
      )}
    </div>
  )
}
