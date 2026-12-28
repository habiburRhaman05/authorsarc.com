'use client'

import { useState } from 'react'
import { Link } from '@/lib/router'
import { toast } from 'sonner'
import { ArrowUpRight, CalendarClock, Check } from 'lucide-react'
import { cancelMySubscription } from '@/features/dashboard/api'
import SecuritySettings from '@/features/auth/components/SecuritySettings'
import { trialInfo } from '@/features/dashboard/lib/trial'
import { Badge, Btn, Card, Dialog, PageHeader, SubTabs, Tip, TwoCol } from '@/components/dashboard/kit'

const BILLING = { trial: ['Free trial', 'amber'], active: ['Active', 'green'], cancelled: ['Cancelled', 'red'], pending: ['Waiting for payment', 'amber'] }

function Plan({ data, reload }) {
  const { billing, plan, upgradeUrl } = data
  const momentum = data.tier === 'momentum'
  const trial = trialInfo(billing)
  const [label, tone] = BILLING[billing.status] ?? [billing.status, 'neutral']
  const [confirming, setConfirming] = useState(false)
  const [busy, setBusy] = useState(false)
  const yearly = plan?.interval === 'year'
  const onCancel = async () => {
    setBusy(true)
    try {
      await cancelMySubscription()
      setConfirming(false)
      toast.success('Subscription cancelled', { description: 'Your website is offline. Pick a plan any time to switch it back on.' })
      reload()
    } catch (e) { toast.error('Could not cancel', { description: e.message }) } finally { setBusy(false) }
  }
  return (
    <TwoCol aside={<Tip icon={CalendarClock} title="About your trial"><p>Your card is not charged during the 14-day trial. Cancel before it ends and you pay nothing.</p></Tip>}>
      <Card className="overflow-hidden">
        <div className="relative overflow-hidden bg-gradient-to-br from-ink to-[#3A2E26] p-6 text-white sm:p-7">
          <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-primary/30 blur-3xl" />
          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-gold">Current plan</p>
              <p className="mt-1 font-serif text-3xl">{plan ? `${momentum ? 'Momentum' : 'Foundation'} · ${plan.style}` : momentum ? 'Momentum' : 'No plan yet'}</p>
              {plan && <p className="mt-1 text-sm text-white/70">{plan.label} · billed {yearly ? 'yearly' : 'monthly'}</p>}
            </div>
            <Badge tone={tone} className="bg-white/95">{label}</Badge>
          </div>
          {trial && (
            <div className="relative mt-6">
              <div className="flex items-baseline justify-between text-sm"><span><b className="font-serif text-2xl">{trial.daysLeft}</b> <span className="text-white/70">{trial.daysLeft === 1 ? 'day' : 'days'} left in your trial</span></span><span className="text-xs text-white/60">Ends {trial.endsOn}</span></div>
              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-gold" style={{ width: `${trial.percent}%` }} /></div>
            </div>
          )}
        </div>
        <div className="p-6 sm:p-7">
          <ul className="grid gap-2.5 text-sm sm:grid-cols-2">
            {['Your author website', yearly ? 'Unlimited books' : 'Up to 3 books', 'Reader list & inbox', 'Custom domain', ...(momentum ? ['Email series & lead magnet', 'Sell ebooks & audiobooks'] : [])].map((f) => <li key={f} className="flex items-center gap-2"><Check className="size-4 text-emerald-600" />{f}</li>)}
          </ul>
          {!momentum && billing.status !== 'cancelled' && (
            <p className="mt-5 rounded-xl bg-gold/10 p-4 text-sm text-ink/80 ring-1 ring-gold/30"><b className="font-semibold text-ink">Want more?</b> Momentum adds an email series, a free lead magnet and selling your books from your site.{upgradeUrl ? ' Use Change plan below to upgrade.' : ''}</p>
          )}
          {billing.status === 'cancelled' && <p className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-800">Your subscription is cancelled and your website is offline. Choose a plan to bring it back.</p>}
          <div className="mt-6 flex flex-wrap gap-2 border-t border-sand pt-5">
            {plan && upgradeUrl && billing.status !== 'cancelled'
              ? <a href={upgradeUrl} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-semibold text-white hover:bg-rustdeep">Change plan<ArrowUpRight className="size-4" /></a>
              : <Link to="/choose-plan" className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-white hover:bg-rustdeep">{billing.status === 'cancelled' ? 'Choose a plan' : 'Change plan'}</Link>}
            {billing.status !== 'cancelled' && <Btn variant="danger-ghost" onClick={() => setConfirming(true)}>Cancel subscription</Btn>}
          </div>
        </div>
      </Card>
      <Dialog open={confirming} onClose={() => setConfirming(false)} title="Cancel your subscription?"
        desc="Your website goes offline straight away and the dashboard locks. Everything stays saved: pick a plan any time to switch it all back on."
        footer={<><Btn onClick={() => setConfirming(false)}>Keep my website</Btn><Btn variant="danger" loading={busy} onClick={onCancel}>Yes, cancel</Btn></>}>
        <p className="rounded-xl bg-[#F6F1E8] p-3 text-xs leading-relaxed text-muted-foreground"><b className="text-ink">First stop the payments:</b> cancel the subscription on your billing page{upgradeUrl ? <> (<a href={upgradeUrl} target="_blank" rel="noopener" className="font-semibold text-primary underline">open billing</a>, then “Want to modify / cancel the subscription?”)</> : ''}, then come back and press Yes, cancel.</p>
      </Dialog>
    </TwoCol>
  )
}

export default function AccountPage({ data, user, reload, sub, setSub }) {
  const tab = sub === 'security' ? 'security' : 'plan'
  return (
    <>
      <PageHeader title="Account" desc="Your plan, billing and sign-in.">
        <SubTabs items={[['plan', 'Plan & billing'], ['security', 'Sign-in & security']]} value={tab} onChange={setSub} />
      </PageHeader>
      {tab === 'plan' ? <Plan data={data} reload={reload} /> : <SecuritySettings user={user} />}
    </>
  )
}
