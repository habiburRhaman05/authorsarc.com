import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Globe, Loader2, LogOut } from 'lucide-react'
import { cancelMySubscription, changePassword, logout, saveMyDomain } from '@/lib/api'
import { trialInfo } from '@/lib/trial'
import { Panel, PanelHead } from '../parts'

const BILLING = { trial: 'Free trial', active: 'Active', cancelled: 'Cancelled', pending: 'Waiting for payment' }

export default function Account({ user, billing, domain, onChanged }) {
  const navigate = useNavigate()
  const [cur, setCur] = useState('')
  const [next, setNext] = useState('')
  const [busy, setBusy] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [host, setHost] = useState(domain?.name || '')
  const [domainBusy, setDomainBusy] = useState(false)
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
      toast.success('Subscription cancelled', { description: 'Your website has been switched off.' })
      onChanged?.()
    } catch (err) { toast.error(err.message) } finally { setBusy(false) }
  }
  const onDomain = async (e) => {
    e.preventDefault()
    setDomainBusy(true)
    try {
      const d = await saveMyDomain(host)
      setHost(d.name)
      toast.success(d.name ? 'Domain request saved' : 'Domain removed', { description: d.name ? 'We will connect it and email you when it is live.' : undefined })
      onChanged?.()
    } catch (err) { toast.error(err.message) } finally { setDomainBusy(false) }
  }
  const onLogout = async () => { await logout(); navigate('/login', { replace: true }) }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel className="p-6">
        <PanelHead title="Account" desc="Your login and plan" />
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Email</dt><dd className="font-medium">{user?.email}</dd></div>
          {billing && <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Plan</dt><dd className="font-medium">{BILLING[billing.status] ?? billing.status}</dd></div>}
          {billing?.trialEndsAt && <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Trial ends</dt><dd className="font-medium">{billing.trialEndsAt}</dd></div>}
        </dl>
        <button type="button" onClick={onLogout} className="mt-6 inline-flex h-10 items-center gap-2 rounded-full border border-sand px-4 text-sm font-semibold"><LogOut className="size-4" />Sign out</button>
      </Panel>
      <Panel className="p-6">
        <PanelHead title="Subscription" desc="Your plan, trial and billing" />
        {trial && (
          <div className="mt-4 rounded-2xl bg-secondary p-4">
            <p className="text-3xl font-semibold leading-none">{trial.daysLeft}<span className="ml-1.5 text-sm font-normal text-muted-foreground">{trial.daysLeft === 1 ? 'day' : 'days'} left in your free trial</span></p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-sand"><div className="h-full rounded-full bg-primary" style={{ width: `${trial.percent}%` }} /></div>
            <p className="mt-2 text-xs text-muted-foreground">Ends {trial.endsOn}. Cancel before then and you will not be charged.</p>
          </div>
        )}
        {billing?.status === 'cancelled' && <p className="mt-4 rounded-2xl bg-secondary p-4 text-sm">Your subscription is cancelled and your website is switched off. Pick a plan to bring it back.</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to="/choose-plan" className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-white">{billing?.status === 'cancelled' ? 'Choose a plan' : 'Change plan'}</Link>
          {billing?.status !== 'cancelled' && !confirming && <button type="button" onClick={() => setConfirming(true)} className="inline-flex h-10 items-center rounded-full border border-sand px-5 text-sm font-semibold text-destructive">Cancel subscription</button>}
        </div>
        {confirming && (
          <div className="mt-4 rounded-2xl border border-destructive/30 p-4 text-sm">
            <p className="font-semibold">Cancel your subscription?</p>
            <p className="mt-1 text-muted-foreground">Your website is switched off straight away. You can come back any time by choosing a plan.</p>
            <div className="mt-3 flex gap-2">
              <button type="button" disabled={busy} onClick={onCancel} className="inline-flex h-9 items-center gap-2 rounded-full bg-destructive px-4 text-sm font-semibold text-white disabled:opacity-60">{busy && <Loader2 className="size-4 animate-spin" />}Yes, cancel</button>
              <button type="button" onClick={() => setConfirming(false)} className="inline-flex h-9 items-center rounded-full border border-sand px-4 text-sm font-semibold">Keep my website</button>
            </div>
          </div>
        )}
      </Panel>
      <Panel className="p-6">
        <PanelHead title="Custom domain" desc="Use your own address, like books.yourname.com" />
        <form onSubmit={onDomain} className="mt-4 space-y-3">
          <div className="relative"><Globe className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><input value={host} onChange={(e) => setHost(e.target.value)} placeholder="books.yourname.com" className={`${input} pl-9`} /></div>
          {domain?.name && <p className="text-xs text-muted-foreground">Status: <b>{domain.status === 'connected' ? 'Connected' : 'Requested, we are connecting it'}</b></p>}
          <button type="submit" disabled={domainBusy} className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white disabled:opacity-60">{domainBusy && <Loader2 className="size-4 animate-spin" />}{domain?.name ? 'Update domain' : 'Request domain'}</button>
          <p className="text-xs text-muted-foreground">After you save, we send the DNS records to add at your domain provider and connect it to your site.</p>
        </form>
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
