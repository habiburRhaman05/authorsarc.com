'use client'

import { LifeBuoy, LogOut } from 'lucide-react'
import { ShellAction, ShellNav, ShellSidebar } from '@/components/dashboard/DashboardShell'
import { cn } from '@/lib/utils'
import { NAV, PREMIUM_IDS } from '../nav'
import { trialInfo } from '../lib/trial'

export default function AuthorSidebar({ cur, go, data, counts, onNavigate, onLogout }) {
  const name = data?.profile.name || 'Your website'
  const trial = data ? trialInfo(data.billing) : null
  const momentum = data?.tier === 'momentum'
  const open = (id) => { go(id); onNavigate?.() }
  const groups = NAV.map(([label, items]) => ({
    label,
    items: items.map(([id, icon, text]) => ({ id, icon, label: text, on: cur === id, onClick: () => open(id), badge: counts[id], alert: id === 'inbox', locked: PREMIUM_IDS.has(id) && !momentum })),
  }))
  return (
    <ShellSidebar
      photo={data?.profile.photoUrl} name={name}
      note={(
        <span className={cn('flex items-center gap-1.5', data?.site.ready ? 'text-emerald-700' : 'text-amber-700')}>
          <span className={cn('size-1.5 rounded-full', data?.site.ready ? 'bg-emerald-500' : 'animate-pulse bg-amber-500')} />
          {data?.site.ready ? 'Website live' : 'Building website'}
        </span>
      )}
      nav={<ShellNav groups={groups} />}
    >
      {trial && (
        <button type="button" onClick={() => open('account')} className="mb-2 block w-full rounded-xl border border-sand bg-white p-3 text-left hover:border-ink/20">
          <span className="flex items-center justify-between text-xs"><span className="font-semibold text-ink">Free trial</span><span className="text-muted-foreground">{trial.daysLeft} {trial.daysLeft === 1 ? 'day' : 'days'} left</span></span>
          <span className="mt-2 block h-1 overflow-hidden rounded-full bg-[#F1EADF]"><span className="block h-full rounded-full bg-gold" style={{ width: `${trial.percent}%` }} /></span>
        </button>
      )}
      <ShellAction to="/contact" icon={LifeBuoy}>Help &amp; support</ShellAction>
      <ShellAction onClick={onLogout} icon={LogOut}>Sign out</ShellAction>
    </ShellSidebar>
  )
}
