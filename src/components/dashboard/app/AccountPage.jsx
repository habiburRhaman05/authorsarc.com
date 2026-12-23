import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { ArrowUpRight, CalendarClock, Check, Eye, EyeOff, LogOut, ShieldCheck } from 'lucide-react'
import { cancelMySubscription, changePassword, logout } from '@/lib/api'
import { trialInfo } from '@/lib/trial'
import { cn } from '@/lib/utils'
import { Badge, Btn, Card, Dialog, Field, PageHeader, Section, SubTabs, TextInput, Tip, TwoCol } from './ui'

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

function PasswordInput({ id, value, onChange, error, autoComplete }) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative">
      <TextInput id={id} type={show ? 'text' : 'password'} autoComplete={autoComplete} value={value} onChange={onChange} error={error} className="pr-11" />
      <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-1.5 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground hover:text-ink">{show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
    </div>
  )
}

function Security({ user }) {
  const navigate = useNavigate()
  const [f, setF] = useState({ cur: '', next: '', again: '' })
  const [tried, setTried] = useState(false)
  const [busy, setBusy] = useState(false)
  const rules = [[f.next.length >= 10, 'At least 10 characters'], [/\d/.test(f.next), 'Contains a number'], [f.next && f.next === f.again, 'Both new passwords match']]
  const errors = tried ? {
    cur: f.cur ? '' : 'Enter your current password.',
    next: rules[0][0] && rules[1][0] ? '' : 'Use at least 10 characters with a number.',
    again: rules[2][0] ? '' : 'The passwords do not match.',
  } : {}
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }))
  const submit = async (e) => {
    e.preventDefault()
    setTried(true)
    if (!f.cur || !rules.every(([ok]) => ok)) return
    setBusy(true)
    try {
      await changePassword(f.cur, f.next)
      setF({ cur: '', next: '', again: '' }); setTried(false)
      toast.success('Password changed', { description: 'Other devices were signed out.' })
    } catch (err) { toast.error('Could not change the password', { description: err.message }) } finally { setBusy(false) }
  }
  return (
    <TwoCol aside={<Tip icon={ShieldCheck} title="Keep your account safe"><p>Use a password you don’t use anywhere else. Changing it signs you out on other devices.</p></Tip>}>
      <Section title="Sign-in" desc="The email you use to sign in.">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div><p className="text-xs text-muted-foreground">Email</p><p className="font-semibold">{user?.email}</p></div>
          <Btn icon={LogOut} onClick={async () => { await logout(); navigate('/login', { replace: true }) }}>Sign out</Btn>
        </div>
      </Section>
      <Section title="Change password">
        <form onSubmit={submit} noValidate className="max-w-md space-y-5">
          <Field label="Current password" error={errors.cur}>{(id) => <PasswordInput id={id} autoComplete="current-password" value={f.cur} onChange={set('cur')} error={errors.cur} />}</Field>
          <Field label="New password" error={errors.next}>{(id) => <PasswordInput id={id} autoComplete="new-password" value={f.next} onChange={set('next')} error={errors.next} />}</Field>
          <Field label="Repeat new password" error={errors.again}>{(id) => <PasswordInput id={id} autoComplete="new-password" value={f.again} onChange={set('again')} error={errors.again} />}</Field>
          <ul className="space-y-1.5">{rules.map(([ok, t]) => <li key={t} className={cn('flex items-center gap-2 text-xs', ok ? 'text-emerald-700' : 'text-muted-foreground')}><Check className={cn('size-3.5', ok ? 'opacity-100' : 'opacity-30')} />{t}</li>)}</ul>
          <Btn type="submit" variant="primary" loading={busy}>Update password</Btn>
        </form>
      </Section>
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
      {tab === 'plan' ? <Plan data={data} reload={reload} /> : <Security user={user} />}
    </>
  )
}
