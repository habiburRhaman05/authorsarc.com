'use client'

import { useCallback, useEffect, useState } from 'react'
import { Link } from '@/lib/router'
import { toast } from 'sonner'
import { ArrowUpRight, BarChart3, Check, CreditCard, Gift, Hammer, Inbox, Lock, Mail, MessageSquareQuote, Package, ReceiptText, RefreshCw, Search } from 'lucide-react'
import { myPremium, refreshMyPlan } from '@/features/dashboard/api'
import { Btn, Card, EmptyState, ErrorNote, PageHeader, Skeleton } from '@/components/dashboard/kit'

/**
 * The Momentum areas of the dashboard. The tab id is also the server's feature name: the server answers
 * GET /api/me/premium/<id> with 402 for a Foundation author, so the lock never depends on this page alone.
 */
export const PREMIUM = [
  {
    id: 'reviews', icon: MessageSquareQuote, label: 'Reviews',
    title: 'Show off what readers say', desc: 'Reader reviews on your website, managed from here.',
    benefits: ['Add, edit and reorder reader reviews', 'A reviews slider on your home and book pages', 'A dedicated Reviews page on your site'],
  },
  {
    id: 'seo', icon: Search, label: 'SEO & sharing',
    title: 'Get found on Google', desc: 'Control how your site looks in search results and when it is shared.',
    benefits: ['Your own Google title and description', 'Custom share image and text for Facebook, X and messages', 'Your own favicon in the browser tab'],
  },
  {
    id: 'inbox', icon: Inbox, label: 'Inbox',
    title: 'Talk to your readers', desc: 'Read and answer messages from your website, right here.',
    benefits: ['Every message from your contact form in one inbox', 'Reply without leaving the dashboard', 'See who is waiting for an answer'],
  },
  {
    id: 'emails', icon: Mail, label: 'Emails',
    title: 'Email your readers', desc: 'A welcome series that turns new fans into readers.',
    benefits: ['An 11-email welcome series sent to every new fan for you', 'Write and change each email in a simple editor', 'Sent from your own account, so replies come straight to you'],
  },
  {
    id: 'lead-magnet', icon: Gift, label: 'Lead magnet',
    title: 'Give away a free read', desc: 'Offer a free chapter or short story in return for an email address.',
    benefits: ['Upload a free chapter, novella or bonus', 'Sent by email the moment a reader signs up', 'Each download link works once'],
  },
  {
    id: 'products', icon: Package, label: 'Products',
    title: 'Sell your books directly', desc: 'Ebooks and audiobooks sold from your own website.',
    benefits: ['Ebooks (PDF, EPUB, MOBI, TXT) and audiobooks (MP4)', 'A Shop page added to your site when you publish your first book', 'Your price, paid straight into your own Stripe account'],
  },
  {
    id: 'orders', icon: ReceiptText, label: 'Orders',
    title: 'Every sale in one place', desc: 'See who bought what, and when.',
    benefits: ['Buyers get a download link and a one-time code by email', 'Each code works once and is tied to the purchase', 'A refund switches the download off'],
  },
  {
    id: 'payments', icon: CreditCard, label: 'Payments',
    title: 'Get paid with Stripe', desc: 'Connect your own Stripe account to sell from your site.',
    benefits: ['Connect Stripe from this dashboard', 'Money goes straight to you, not through us', 'Stripe handles cards, receipts and payouts'],
  },
  {
    id: 'analytics', icon: BarChart3, label: 'Analytics',
    title: 'See what works', desc: 'Simple numbers for your emails, fans and sales.',
    benefits: ['Opens and clicks for each email', 'New fans over time', 'Sales over time'],
  },
]

/** Locked screen for a Foundation author: what Momentum adds, Upgrade, and "Already upgraded? Refresh". */
function PremiumGate({ feature, data, onUnlocked }) {
  const [busy, setBusy] = useState(false)
  const Icon = feature.icon
  const refresh = async () => {
    setBusy(true)
    try {
      const res = await refreshMyPlan()
      if (res.tier === 'momentum') {
        toast.success('Momentum is on', { description: 'Your premium tabs are unlocked.' })
        onUnlocked()
      } else {
        toast('Still on Foundation', { description: 'If you just upgraded, give it a minute and try again.' })
      }
    } catch (e) {
      toast.error('Could not check your plan', { description: e.message })
    } finally {
      setBusy(false)
    }
  }
  return (
    <Card className="overflow-hidden">
      <div className="grid md:grid-cols-[1.1fr_1fr]">
        <div className="p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-2.5 py-1 text-[11px] font-semibold text-[#8A6410]"><Lock className="size-3" />Momentum plan</span>
          <h2 className="mt-4 font-serif text-[26px] leading-tight text-ink sm:text-3xl">{feature.title}</h2>
          <p className="mt-2 text-[15px] text-muted-foreground">{feature.desc}</p>
          <ul className="mt-6 space-y-3 text-sm">
            {feature.benefits.map((b) => <li key={b} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-emerald-600" /><span>{b}</span></li>)}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {data.upgradeUrl
              ? <a href={data.upgradeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-1.5 rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-[0_6px_16px_-8px_rgba(240,91,69,.7)] hover:bg-rustdeep">Upgrade to Momentum<ArrowUpRight className="size-4" /></a>
              : <Link to="/choose-plan" className="inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-white hover:bg-rustdeep">See plans</Link>}
            <Btn variant="ghost" icon={RefreshCw} loading={busy} onClick={refresh}>Already upgraded? Refresh</Btn>
          </div>
          {data.upgradeUrl && <p className="mt-4 text-xs text-muted-foreground">The upgrade opens your billing page. Your website, books and fans stay exactly as they are.</p>}
        </div>
        <div className="relative hidden items-center justify-center overflow-hidden bg-gradient-to-br from-ink to-[#3A2E26] p-8 md:flex">
          <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-primary/30 blur-3xl" />
          <span className="relative grid size-24 place-items-center rounded-3xl bg-white/10 text-gold ring-1 ring-white/15"><Icon className="size-10" /></span>
        </div>
      </div>
    </Card>
  )
}

export default function PremiumPage({ id, data, reload, render }) {
  const feature = PREMIUM.find((f) => f.id === id) ?? PREMIUM[0]
  // 'loading' | 'locked' | 'open' | error message
  const [state, setState] = useState('loading')
  const check = useCallback(() => {
    setState('loading')
    myPremium(feature.id)
      .then(() => setState('open'))
      .catch((e) => setState(e.status === 402 ? 'locked' : e.message))
  }, [feature.id])
  useEffect(() => { check() }, [check])
  const unlocked = () => { reload(); check() }

  // Unlocked and built: the real screen (it brings its own header).
  if (state === 'open' && render) return render()
  return (
    <div>
      <PageHeader title={feature.label} desc={state === 'locked' ? undefined : feature.desc} />
      {state === 'loading' && <Skeleton className="h-80 rounded-2xl" />}
      {state === 'locked' && <PremiumGate feature={feature} data={data} onUnlocked={unlocked} />}
      {state === 'open' && (
        <Card>
          <EmptyState icon={Hammer} title="We're getting this ready">
            {feature.label} is part of your Momentum plan and is being set up. We'll email you as soon as it's ready to use.
          </EmptyState>
        </Card>
      )}
      {!['loading', 'locked', 'open'].includes(state) && <ErrorNote onRetry={check}>{state}</ErrorNote>}
    </div>
  )
}
