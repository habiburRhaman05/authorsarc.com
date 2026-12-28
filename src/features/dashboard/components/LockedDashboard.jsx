'use client'

import { useState } from 'react'
import { AlertTriangle, ExternalLink, Loader2, LogOut } from 'lucide-react'
import Logo from '@/components/layout/Logo'
import { Link } from '@/lib/router'
import { useSettings } from '@/content/ContentProvider'

/**
 * Cancelled / trial ended. The server only answers the plan screen for this author, so nothing else can be
 * opened. The banner is fixed, has no close button, and stays until a plan is bought (the server then unlocks).
 */
export default function LockedDashboard({ data, onLogout, onRefresh }) {
  const { contact: { email: supportEmail } } = useSettings()
  const [busy, setBusy] = useState(false)
  const recheck = async () => { setBusy(true); try { await onRefresh() } finally { setBusy(false) } }
  const planUrl = data.upgradeUrl
  return (
    <div className="min-h-screen bg-paper text-foreground">
      <div role="alert" className="fixed inset-x-0 top-0 z-50 border-b border-amber-300 bg-amber-100 text-amber-950 shadow-md">
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
          <AlertTriangle className="size-5 shrink-0" />
          <p className="min-w-0 flex-1 text-sm font-medium">{data.message}</p>
          {planUrl
            ? <a href={planUrl} target="_blank" rel="noopener" className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-semibold text-white">Upgrade plan<ExternalLink className="size-4" /></a>
            : <Link to="/choose-plan" className="inline-flex h-9 items-center rounded-full bg-primary px-5 text-sm font-semibold text-white">Upgrade plan</Link>}
        </div>
      </div>
      <main className="mx-auto max-w-[760px] px-4 pb-16 pt-28 sm:px-6">
        <Logo className="h-9" />
        <h1 className="mt-8 font-serif text-3xl tracking-tight sm:text-4xl">{data.profile.name ? `${data.profile.name.split(' ')[0]}, your plan needs attention` : 'Your plan needs attention'}</h1>
        <p className="mt-2 text-muted-foreground">Everything you built is saved. As soon as a plan is active your website, books, fans and conversations come back exactly as you left them.</p>
        <div className="mt-8 rounded-3xl border border-sand bg-white p-6 shadow-sm">
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Account</dt><dd className="font-medium">{data.profile.email}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Status</dt><dd className="font-medium">{data.reason === 'trial_ended' ? 'Free trial ended' : 'Cancelled'}</dd></div>
            {data.plan && <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Last plan</dt><dd className="font-medium">{data.plan.style} · {data.plan.label}</dd></div>}
            {data.billing?.trialEndsAt && <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Trial ended</dt><dd className="font-medium">{data.billing.trialEndsAt}</dd></div>}
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">
            {planUrl
              ? <a href={planUrl} target="_blank" rel="noopener" className="inline-flex h-11 items-center gap-1.5 rounded-full bg-primary px-6 text-sm font-semibold text-white">Choose a plan<ExternalLink className="size-4" /></a>
              : <Link to="/choose-plan" className="inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-white">Choose a plan</Link>}
            <button type="button" onClick={recheck} disabled={busy} className="inline-flex h-11 items-center gap-2 rounded-full border border-sand px-5 text-sm font-semibold disabled:opacity-60">{busy && <Loader2 className="size-4 animate-spin" />}I have paid, check again</button>
            <button type="button" onClick={onLogout} className="inline-flex h-11 items-center gap-2 rounded-full border border-sand px-5 text-sm font-semibold"><LogOut className="size-4" />Sign out</button>
          </div>
          <p className="mt-5 text-xs text-muted-foreground">Questions? Email <a className="font-semibold text-primary underline" href={`mailto:${data.supportEmail || supportEmail}`}>{data.supportEmail || supportEmail}</a></p>
        </div>
      </main>
    </div>
  )
}
