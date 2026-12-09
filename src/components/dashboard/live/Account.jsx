import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Globe, Loader2, LogOut, ArrowUpRight } from 'lucide-react'
import { cancelMySubscription, changePassword, clearAuth, logout } from '@/lib/api'
import DomainConnect from './DomainConnect'
import { trialInfo } from '@/lib/trial'
import { Panel, PanelHead } from '../parts'

const BILLING = { trial: 'Free trial', active: 'Active', cancelled: 'Cancelled', pending: 'Waiting for payment' }

export default function Account({ user, billing, plan, style, upgradeUrl, domain, onChanged }) {
  const navigate = useNavigate()
  const [cur, setCur] = useState('')
  const [next, setNext] = useState('')
  const [busy, setBusy] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [domainOpen, setDomainOpen] = useState(false)
  const trial = trialInfo(billing)
  const input = 'w-full rounded-xl border border-input px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10'

  const onChange = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      await changePassword(cur, next)
      setCur(''); setNext('')
      toast.success('Password changed', { description: 'Other devices were signed out.' })
    } catch (err) { toast.error(err.message) } finally { setBusy(false) }
  }
  const onCancel = async () => {
    setBusy(true)
    try {
      await cancelMySubscription()
      setConfirming(false)
      toast.success('Subscription cancelled', { description: 'Your website and dashboard are now closed.' })
      clearAuth()
      navigate('/login?cancelled=1', { replace: true })
    } catch (err) { toast.error(err.message) } finally { setBusy(false) }
  }
  const onLogout = async () => { await logout(); navigate('/login', { replace: true }) }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel className="p-6">
        <PanelHead title="Account" desc="Your login and plan" />
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Email</dt><dd className="font-medium">{user?.email}</dd></div>
          <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Website style</dt><dd className="font-medium capitalize">{style || '-'}</dd></div>
          <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Plan</dt><dd className="font-medium">{plan ? `${plan.style} · ${plan.interval === 'year' ? 'Yearly' : 'Monthly'}` : '-'}</dd></div>
          {plan && <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Price</dt><dd className="font-medium">{plan.label}</dd></div>}
          {billing && <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Status</dt><dd className="font-medium">{BILLING[billing.status] ?? billing.status}</dd></div>}
          <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Books</dt><dd className="font-medium">{plan?.interval === 'year' ? 'Unlimited' : 'Up to 3'}</dd></div>
          {billing?.trialEndsAt && <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Trial ends</dt><dd className="font-medium">{billing.trialEndsAt}</dd></div>}
        </dl>
        <button type="button" onClick={onLogout} className="mt-6 inline-flex h-10 items-center gap-2 rounded-full border border-sand px-4 text-sm font-semibold"><LogOut className="size-4" />Sign out</button>
      </Panel>
      <Panel className="p-6">
        <PanelHead title="Subscription" desc="Your plan, trial and billing" />
        {plan && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-sand p-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">Current plan</p>
              <p className="mt-0.5 font-serif text-xl">{plan.style} <span className="font-sans text-sm font-semibold text-muted-foreground">· {plan.label}</span></p>
            </div>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">{plan.interval === 'year' ? 'Unlimited books' : 'Up to 3 books'}</span>
          </div>
        )}
        {trial && (
          <div className="mt-4 rounded-2xl bg-secondary p-4">
            <p className="text-3xl font-semibold leading-none">{trial.daysLeft}<span className="ml-1.5 text-sm font-normal text-muted-foreground">{trial.daysLeft === 1 ? 'day' : 'days'} left in your free trial</span></p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-sand"><div className="h-full rounded-full bg-primary" style={{ width: `${trial.percent}%` }} /></div>
            <p className="mt-2 text-xs text-muted-foreground">Ends {trial.endsOn}. Cancel before then and you will not be charged.</p>
          </div>
        )}
        {billing?.status === 'cancelled' && <p className="mt-4 rounded-2xl bg-secondary p-4 text-sm">Your subscription is cancelled and your website is switched off. Pick a plan to bring it back.</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          {plan && upgradeUrl && billing?.status !== 'cancelled'
            ? <a href={upgradeUrl} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-semibold text-white">Change plan<ArrowUpRight className="size-4" /></a>
            : <Link to="/choose-plan" className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-white">{billing?.status === 'cancelled' ? 'Choose a plan' : 'Change plan'}</Link>}
          {billing?.status !== 'cancelled' && !confirming && <button type="button" onClick={() => setConfirming(true)} className="inline-flex h-10 items-center rounded-full border border-sand px-5 text-sm font-semibold text-destructive">Cancel subscription</button>}
        </div>
        {confirming && (
          <div className="mt-4 rounded-2xl border border-destructive/30 p-4 text-sm">
            <p className="font-semibold">Cancel your subscription?</p>
            <p className="mt-1 text-muted-foreground">Straight away, your website goes offline and you lose access to this dashboard: books, fans list and conversations. You will be signed out and can't log in again unless you come back.</p>
            <p className="mt-2 rounded-xl bg-secondary p-3 text-xs text-muted-foreground"><b className="text-foreground">First stop the payments:</b> cancel the subscription in your billing page{upgradeUrl ? <> - <a href={upgradeUrl} target="_blank" rel="noopener" className="font-semibold text-primary underline">open billing</a>, then choose "Want to modify / cancel the subscription?". Then come back here and press Yes, cancel.</> : '.'}</p>
            <div className="mt-3 flex gap-2">
              <button type="button" disabled={busy} onClick={onCancel} className="inline-flex h-9 items-center gap-2 rounded-full bg-destructive px-4 text-sm font-semibold text-white disabled:opacity-60">{busy && <Loader2 className="size-4 animate-spin" />}Yes, cancel</button>
              <button type="button" onClick={() => setConfirming(false)} className="inline-flex h-9 items-center rounded-full border border-sand px-4 text-sm font-semibold">Keep my website</button>
            </div>
          </div>
        )}
      </Panel>
      <Panel className="p-6">
        <PanelHead title="Custom domain" desc="Use your own address, like yourname.com" />
        {domain?.name ? (
          <p className="mt-4 text-sm"><span className="font-semibold">{domain.name}</span><span className="ml-2 rounded-full bg-secondary px-2 py-0.5 text-xs">{domain.status === 'connected' ? 'Connected' : 'Requested, we are connecting it'}</span></p>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">Your site lives at an AuthorsARC address now. Connect your own domain in a few minutes.</p>
        )}
        <button type="button" onClick={() => setDomainOpen(true)} className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white"><Globe className="size-4" />{domain?.name ? 'Manage domain' : 'Connect domain'}</button>
        {domainOpen && <DomainConnect domain={domain} onClose={() => setDomainOpen(false)} onSaved={() => onChanged?.()} />}
      </Panel>
      <Panel className="p-6">
        <PanelHead title="Change password" desc="At least 10 characters, with a number" />
        <form onSubmit={onChange} className="mt-4 space-y-3">
          <input type="password" autoComplete="current-password" placeholder="Current password" value={cur} onChange={(e) => setCur(e.target.value)} className={input} required />
          <input type="password" autoComplete="new-password" placeholder="New password" minLength={10} value={next} onChange={(e) => setNext(e.target.value)} className={input} required />
          <button type="submit" disabled={busy} className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white disabled:opacity-60">
            {busy && <Loader2 className="size-4 animate-spin" />}Update password
          </button>
        </form>
      </Panel>
    </div>
  )
}
