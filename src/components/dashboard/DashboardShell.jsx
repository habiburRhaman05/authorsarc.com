'use client'

import { useState } from 'react'
import { ChevronRight, Lock, Menu, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react'
import { Skeleton } from '@/components/dashboard/kit'
import Logo from '@/components/layout/Logo'
import { Link } from '@/lib/router'
import { cn } from '@/lib/utils'

/**
 * The frame of every signed-in page: sidebar (drawer on phones), top bar, content. Used by the author dashboard
 * and the admin area. sidebar = (onNavigate) => element; call onNavigate after a click so the drawer closes.
 */
export default function DashboardShell({ sidebar, title, crumb = 'Dashboard', actions, footer, children }) {
  const [drawer, setDrawer] = useState(false)
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('authorsarc-sidebar') === 'closed')
  const toggle = () => setCollapsed((c) => { localStorage.setItem('authorsarc-sidebar', c ? 'open' : 'closed'); return !c })
  const Toggle = collapsed ? PanelLeftOpen : PanelLeftClose
  const toggleLabel = collapsed ? 'Show sidebar' : 'Hide sidebar'
  return (
    <div className="min-h-screen bg-paper text-foreground">
      <aside className={cn('fixed inset-y-0 left-0 z-30 hidden w-[264px] border-r border-sand bg-[#FDFBF7] transition-transform duration-300 lg:block', collapsed && 'invisible -translate-x-full')}>
        {sidebar()}
      </aside>
      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/45 backdrop-blur-[2px] animate-in fade-in duration-200" onClick={() => setDrawer(false)} />
          <aside className="absolute inset-y-0 left-0 w-[284px] max-w-[85vw] bg-[#FDFBF7] shadow-2xl animate-in slide-in-from-left duration-300">
            <button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className="absolute right-3 top-3.5 z-10 grid size-9 place-items-center rounded-full hover:bg-ink/5"><X className="size-4" /></button>
            {sidebar(() => setDrawer(false))}
          </aside>
        </div>
      )}
      <div className={cn('transition-[padding] duration-300', collapsed ? 'lg:pl-0' : 'lg:pl-[264px]')}>
        <header className="sticky top-0 z-30 border-b border-sand/80 bg-paper/85 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-2 px-4 sm:px-6 lg:px-8">
            <button type="button" onClick={() => setDrawer(true)} aria-label="Open menu" className="grid size-10 place-items-center rounded-full hover:bg-white lg:hidden"><Menu className="size-5" /></button>
            <button type="button" onClick={toggle} aria-label={toggleLabel} title={toggleLabel} className="hidden size-10 place-items-center rounded-full text-ink/60 hover:bg-white hover:text-ink lg:grid"><Toggle className="size-5" /></button>
            <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm">
              <span className="hidden text-muted-foreground sm:inline">{crumb}</span><ChevronRight className="hidden size-3.5 text-muted-foreground sm:block" /><span className="truncate font-semibold text-ink">{title}</span>
            </nav>
            <div className="ml-auto flex items-center gap-2">{actions}</div>
          </div>
        </header>
        <main className="px-4 pb-28 pt-6 sm:px-6 lg:px-10 lg:pt-9">
          <div className="mx-auto max-w-[1320px]">{children}</div>
        </main>
      </div>
      {footer}
    </div>
  )
}

/** Logo, who is signed in (a link to their profile if `to` is given), the menu, and the links at the bottom (children). */
export function ShellSidebar({ photo, name, note, to, onNavigate, nav, children }) {
  const Who = to ? Link : 'div'
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center px-5">
        <Link to="/" aria-label="AuthorsARC home"><Logo className="h-8" /></Link>
      </div>
      <div className="px-3">
        <Who {...(to ? { to, onClick: onNavigate, 'aria-label': `${name}, my account` } : {})} className={cn('flex items-center gap-3 rounded-2xl bg-[#F6F1E8] p-2.5', to && 'transition-colors hover:bg-[#EFE7D8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20')}>
          {photo
            ? <img src={photo} alt="" className="size-10 shrink-0 rounded-xl object-cover object-top" />
            : <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-gold font-serif text-lg text-white">{name[0]}</span>}
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">{name}</p>
            <div className="text-[11px] font-medium text-muted-foreground">{note}</div>
          </div>
        </Who>
      </div>
      {nav}
      <div className="shrink-0 space-y-1 border-t border-sand p-3">{children}</div>
    </div>
  )
}

/** groups: [{ label, items: [{ id, icon, label, on, to | onClick, badge, alert, locked }] }] */
export function ShellNav({ groups }) {
  return (
    <nav className="mt-4 flex-1 overflow-y-auto px-3 pb-4" aria-label="Dashboard">
      {groups.map((group, i) => (
        <div key={i} className={cn(i > 0 && 'mt-5')}>
          {group.label && <p className="px-3 pb-1.5 text-[11px] font-semibold text-muted-foreground/80">{group.label}</p>}
          <div className="space-y-0.5">{group.items.map((item) => <NavItem key={item.id} {...item} />)}</div>
        </div>
      ))}
    </nav>
  )
}

function NavItem({ icon: Icon, label, on, to, onClick, badge, alert, locked }) {
  const Tag = to ? Link : 'button'
  return (
    <Tag {...(to ? { to } : { type: 'button' })} onClick={onClick} aria-current={on ? 'page' : undefined}
      className={cn('group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-medium transition-colors', on ? 'bg-ink text-white' : 'text-ink/70 hover:bg-ink/[.04] hover:text-ink')}>
      <Icon className={cn('size-[18px] shrink-0', on ? 'text-gold' : 'text-ink/45 group-hover:text-ink/70')} />
      <span className="flex-1 text-left">{label}</span>
      {locked && <Lock aria-label="Momentum plan" className={cn('size-3.5 shrink-0', on ? 'text-gold' : 'text-ink/35')} />}
      {badge > 0 && <span className={cn('min-w-5 rounded-full px-1.5 py-px text-center text-[11px] font-semibold tabular-nums', alert ? 'bg-primary text-white' : on ? 'bg-white/15 text-white' : 'bg-ink/[.06] text-ink/60')}>{badge > 999 ? '999+' : badge}</span>}
    </Tag>
  )
}

/** A quiet link or button at the bottom of the sidebar. */
export function ShellAction({ icon: Icon, to, onClick, children }) {
  const Tag = to ? Link : 'button'
  return (
    <Tag {...(to ? { to } : { type: 'button' })} onClick={onClick} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-medium text-ink/70 hover:bg-ink/[.04] hover:text-ink">
      <Icon className="size-[18px] text-ink/45" />{children}
    </Tag>
  )
}

export function PageSkeleton() {
  return (
    <div>
      <Skeleton className="h-9 w-64" /><Skeleton className="mt-3 h-4 w-96 max-w-full" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-36 rounded-2xl" />)}</div>
      <Skeleton className="mt-6 h-72 rounded-2xl" />
    </div>
  )
}
