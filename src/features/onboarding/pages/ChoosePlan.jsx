'use client'

import { useEffect, useState } from 'react'
import { Link, useSearchParams } from '@/lib/router'
import { ArrowUpRight, BookOpen, Check, Copy, Loader2 } from 'lucide-react'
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
const LEVELS = Object.keys(PLAN_LEVELS)
const tierOf = (p) => (p?.tier === 'momentum' ? 'momentum' : 'foundation')
const priceIn = (plan, interval) => plan?.prices.find((p) => p.interval === interval)
const amountOf = (price) => price.label.split('/')[0]
const inDays = (days) => new Date(Date.now() + days * 86_400_000).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
function savings(plan) {
  const [m, y] = [priceIn(plan, 'month')?.amount, priceIn(plan, 'year')?.amount]
  return m && y && y < m * 12 ? Math.round((1 - y / (m * 12)) * 100) : 0
}

/** Payments are matched by email, so it has to be the same one on GHL's payment page. */
function SameEmail({ email }) {
  const [copied, setCopied] = useState(false)
  const copy = () => navigator.clipboard?.writeText(email).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2500) }, () => {})
  return (
    <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-4 rounded-[20px] bg-[#FFE0D3] p-5 text-ink sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <div className="min-w-0">
        <p className="font-serif text-[20px] font-semibold leading-tight">Use this same email on the payment page</p>
        <p className="mt-1.5 text-[17px] font-semibold [overflow-wrap:anywhere]">{email}</p>
        <p className="mt-1 text-[15px] leading-snug text-ink/75">That’s how we know the payment is yours and start building your website.</p>
      </div>
      <button type="button" onClick={copy} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-ink bg-white px-5 text-[15px] font-semibold hover:bg-paper">{copied ? <Check className="size-4 text-forest" /> : <Copy className="size-4" />}<span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span></button>
    </div>
  )
}

/** Foundation or Momentum, monthly or yearly. The style was chosen at sign-up: GHL has one plan per style, so it only picks the payment link. */
export default function ChoosePlan() {
  const offers = useOffers()
  const [params] = useSearchParams()
  const [session] = useState(getSession)
  const [auth] = useState(getAuth)
  const isAuthor = auth?.token && auth?.user?.role === 'author'
  const email = session?.email || (isAuthor ? auth.user.email : '')
  const [plans, setPlans] = useState(null)
  const [mine, setMine] = useState(null) // overview of a signed-in author: { plan, upgradeUrl, billing }
  const [error, setError] = useState('')
  const [interval, setInterval] = useState('month')

  useEffect(() => {
    fetchPlans(session?.email || auth?.user?.email).then((d) => setPlans(d.plans ?? d)).catch((e) => setError(e.message))
    if (isAuthor) myOverview().then((d) => { setMine(d); if (d.plan?.interval) setInterval(d.plan.interval) }).catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const current = mine?.plan
  const subscribed = Boolean(current) && mine?.billing?.status !== 'cancelled'
  const style = templateId(String((subscribed ? current.style : session?.style || current?.style || mine?.profile?.style) || ''))
  // Someone who already has a plan sees every plan, also one that is no longer offered to new authors.
  const choice = subscribed ? plans || [] : plansToChoose(plans || [], offers)
  const cardFor = (level) => offers.cards.find((card) => card.plan === level)
  const nameOf = (level) => cardFor(level)?.name ?? PLAN_LEVELS[level]
  const styleName = offers.templates.find((t) => t.id === style)?.name ?? current?.style
  const levels = LEVELS.map((level) => {
    const all = choice.filter((p) => tierOf(p) === level)
    // An author who has a website keeps its look, so any style's plan does when theirs is not known.
    return { level, card: cardFor(level), plan: all.find((p) => templateId(p.style) === style) ?? (isAuthor ? all[0] : undefined), any: all[0] }
  }).filter((x) => x.any)
  const bestSaving = Math.max(0, ...levels.map((x) => savings(x.plan ?? x.any)))
  const wanted = params.get('tier') || session?.tier

  const actionFor = ({ level, plan }, price) => {
    const cls = 'h-12 w-full text-[16px]'
    if (subscribed) {
      if (tierOf(current) === level && current.interval === interval) return <Button disabled className={cls}>Your current plan</Button>
      // Another payment link would create a second sub-account and a second charge.
      return mine?.upgradeUrl
        ? <Button asChild className={cls}><a href={mine.upgradeUrl} target="_blank" rel="noopener">Switch in billing <ArrowUpRight /></a></Button>
        : <Button disabled className={cls}>Contact support to switch</Button>
    }
    // Paying without a sign-up would leave a payment nobody belongs to.
    if (!session?.email && !isAuthor) return <Button asChild className={cls}><Link to={`/get-started${level === 'momentum' ? '?tier=momentum' : ''}`}>Start my website</Link></Button>
    if (!plan || !price?.paymentUrl) return <Button disabled className={cls}>Coming soon for your style</Button>
    return <Button asChild className={cls}><a href={price.paymentUrl}>{plan.trialDays > 0 ? `Start my ${plan.trialDays}-day free trial` : `Choose ${nameOf(level)}`}</a></Button>
  }

  return (
    <div className="min-h-screen bg-paper text-foreground">
      <GsHeader />
      <main className="mx-auto max-w-5xl px-4 pb-16 pt-32 sm:px-6 md:pt-40">
        <div className="text-center">
          <Eyebrow>{subscribed ? 'Your plan' : 'Chapter two · Choose your plan'}</Eyebrow>
          <Title as="h1" className="mt-3 md:text-[58px]">{subscribed ? <>Your AuthorsARC <Hl>plan.</Hl></> : <>Pick your plan. <Hl>Start free.</Hl></>}</Title>
          {!subscribed && <AriaSays className="mt-4">Only two choices. I promised Paul I’d keep it short.</AriaSays>}
        </div>
        <Body className="mx-auto mt-4 max-w-2xl text-center">
          {subscribed
            ? 'Every plan includes your author website. Yearly plans add unlimited books.'
            : session?.email && styleName
              ? <>Your details are saved, and your website will use the <b className="font-semibold text-ink">{styleName}</b> style. We build it as soon as your trial starts.</>
              : 'Both plans include your author website, in the style you choose.'}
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

        <div className="mt-8 flex justify-center">
          <div role="group" aria-label="Billing period" className="inline-flex rounded-full bg-[#EDE6DA] p-1">
            {['month', 'year'].map((i) => (
              <button key={i} type="button" aria-pressed={interval === i} onClick={() => setInterval(i)} className={cn('min-h-11 rounded-full border px-5 text-sm font-semibold transition', interval === i ? 'border-rust bg-white text-ink' : 'border-transparent text-ink/60 hover:text-ink')}>
                {i === 'month' ? 'Monthly' : 'Yearly'}
                {i === 'year' && bestSaving > 0 && <span className="ml-2 text-[12px] text-rustdeep">Save up to {bestSaving}%</span>}
              </button>
            ))}
          </div>
        </div>

        {error && <p role="alert" className="mt-10 text-center text-red-700">Could not load plans: {error}</p>}
        {!plans && !error && <div className="mt-16 flex justify-center"><Loader2 className="size-6 animate-spin" /></div>}

        {!subscribed && email && levels.length > 0 && <SameEmail email={email} />}

        <div className={cn('mx-auto mt-8 grid gap-6', levels.length > 1 ? 'md:grid-cols-2' : 'max-w-xl')}>
          {levels.map((x) => {
            const { level, card, any } = x
            const plan = x.plan ?? any
            const price = priceIn(plan, interval) ?? plan.prices[0]
            if (!price) return null
            const yearly = price.interval === 'year'
            const saving = yearly ? savings(plan) : 0
            const mark = subscribed ? tierOf(current) === level : wanted === level
            const points = card?.points.length ? card.points : (plan.includes ?? []).map((title) => ({ title, soon: false }))
            return (
              <section key={level} aria-label={nameOf(level)} className={cn('flex flex-col rounded-[28px] border-2 bg-white p-6 sm:p-8', mark ? 'border-rust ring-4 ring-rust/15' : 'border-black/15')}>
                <h2 className="font-serif text-[30px] font-semibold leading-tight text-ink">{nameOf(level)}</h2>
                {card?.text && <p className="mt-1.5 text-[15.5px] leading-snug text-[#5B5E67]">{card.text}</p>}
                <p className="mt-5 font-serif text-[46px] font-bold leading-none text-ink">{amountOf(price)}<span className="font-sans text-[16px] font-medium text-[#5B5E67]"> / {yearly ? 'year' : 'month'}</span></p>
                {saving > 0 && <p className="mt-2 text-sm font-semibold text-forest">Save {saving}% compared with monthly</p>}
                {!subscribed && plan.trialDays > 0 && (
                  <div className="mt-5 rounded-2xl bg-[#FFF3EA] p-4 text-[14.5px] leading-snug text-ink">
                    <p className="font-semibold">Free for {plan.trialDays} days. You pay $0 today.</p>
                    <p className="mt-1 text-ink/75">We ask for a card to start. Your first payment of {amountOf(price)} is on {inDays(plan.trialDays)}. Cancel before then and you pay nothing.</p>
                  </div>
                )}
                <div className="mt-5">{actionFor(x, priceIn(x.plan, interval))}</div>
                <ul className="mt-6 space-y-2.5 border-t border-sand pt-6 text-[15px]">
                  <li className="flex gap-2.5 font-semibold"><BookOpen className="mt-0.5 size-[18px] shrink-0 text-rust" />{yearly ? 'Unlimited books' : `Up to ${MONTHLY_BOOKS} books`}</li>
                  {level === 'momentum' && card?.pointsTitle && <li className="font-semibold">{card.pointsTitle}</li>}
                  {points.map(({ title, soon }) => (
                    <li key={title} className="flex gap-2.5"><Check className="mt-0.5 size-[18px] shrink-0 text-forest" /><span>{title}{soon && <span className="ml-1.5 whitespace-nowrap rounded-full border border-black/15 px-2 py-px text-[11px] font-semibold text-muted-foreground">Rolling out soon</span>}</span></li>
                  ))}
                </ul>
              </section>
            )
          })}
        </div>

        {!subscribed && <p className="mt-8 text-center text-sm text-muted-foreground">Already paid? <Link className="underline" to="/building">See your build progress</Link></p>}
      </main>
      <GsFooter />
    </div>
  )
}
