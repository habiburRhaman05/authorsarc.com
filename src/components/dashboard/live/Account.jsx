import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Loader2, LogOut } from 'lucide-react'
import { changePassword, logout } from '@/lib/api'
import { Panel, PanelHead } from '../parts'

const BILLING = { trial: 'Free trial', active: 'Active', cancelled: 'Cancelled', pending: 'Waiting for payment' }

export default function Account({ user, billing }) {
  const navigate = useNavigate()
  const [cur, setCur] = useState('')
  const [next, setNext] = useState('')
  const [busy, setBusy] = useState(false)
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
