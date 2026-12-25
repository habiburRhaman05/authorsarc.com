import { useCallback, useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { AlertTriangle, BookOpen, ChevronRight, ExternalLink, Globe, LayoutDashboard, LifeBuoy, Loader2, Lock, LogOut, Menu, PanelLeftClose, PanelLeftOpen, Settings2, UserRound, Users, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LOGO } from '@/components/getstarted/Chrome'
import Building from '@/pages/Building'
import { ConfirmProvider, ErrorNote, Skeleton } from '@/components/dashboard/app/ui'
import { SaveBar, SiteProvider, useSite } from '@/components/dashboard/app/site'
import OverviewPage from '@/components/dashboard/app/OverviewPage'
import AuthorPage from '@/components/dashboard/app/AuthorPage'
import BooksPage from '@/components/dashboard/app/BooksPage'
import ReviewsPage from '@/components/dashboard/app/ReviewsPage'
import WebsitePage from '@/components/dashboard/app/WebsitePage'
import SeoPage from '@/components/dashboard/app/SeoPage'
import InboxPage from '@/components/dashboard/app/InboxPage'
import EmailsPage from '@/components/dashboard/app/EmailsPage'
import LeadMagnetPage from '@/components/dashboard/app/LeadMagnetPage'
import FansPage from '@/components/dashboard/app/FansPage'
import AccountPage from '@/components/dashboard/app/AccountPage'
import PremiumPage, { PREMIUM } from '@/components/dashboard/app/PremiumPage'
import { trialInfo } from '@/lib/trial'
import { getSession, logout, myConversations, myFans, myOverview } from '@/lib/api'
import { RequireRole, useAuth } from '@/lib/auth'

// [group label, [[id, icon, label]]]
const NAV = [
  ['', [['overview', LayoutDashboard, 'Overview']]],
  ['Content', [['author', UserRound, 'Author profile'], ['books', BookOpen, 'Books']]],
  ['Website', [['website', Globe, 'Website']]],
  ['Readers', [['fans', Users, 'Fans']]],
  // Momentum plan areas: locked for Foundation (the server refuses them too, see PremiumPage).
  ['Momentum', PREMIUM.map((f) => [f.id, f.icon, f.label])],
  ['', [['account', Settings2, 'Account']]],
]
const PREMIUM_IDS = new Set(PREMIUM.map((f) => f.id))
const PAGES = NAV.flatMap(([, items]) => items)
const ALIASES = { conversations: 'inbox' }

function Sidebar({ cur, go, data, counts, onNavigate, onLogout }) {
  const name = data?.profile.name || 'Your website'
  const trial = data ? trialInfo(data.billing) : null
  const momentum = data?.tier === 'momentum'
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center px-5">
        <Link to="/" aria-label="AuthorsARC home"><img src={LOGO} alt="AuthorsARC" className="h-8 w-auto" /></Link>
      </div>
      <div className="px-3">
        <div className="flex items-center gap-3 rounded-2xl bg-[#F6F1E8] p-2.5">
          {data?.profile.photoUrl
            ? <img src={data.profile.photoUrl} alt="" className="size-10 shrink-0 rounded-xl object-cover object-top" />
            : <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-gold font-serif text-lg text-white">{name[0]}</span>}
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">{name}</p>
            <p className={cn('flex items-center gap-1.5 text-[11px] font-medium', data?.site.ready ? 'text-emerald-700' : 'text-amber-700')}>
              <span className={cn('size-1.5 rounded-full', data?.site.ready ? 'bg-emerald-500' : 'animate-pulse bg-amber-500')} />
              {data?.site.ready ? 'Website live' : 'Building website'}
            </p>
          </div>
        </div>
      </div>
      <nav className="mt-4 flex-1 overflow-y-auto px-3 pb-4" aria-label="Dashboard">
        {NAV.map(([group, items], gi) => (
          <div key={gi} className={cn(gi > 0 && 'mt-5')}>
            {group && <p className="px-3 pb-1.5 text-[11px] font-semibold text-muted-foreground/80">{group}</p>}
            <div className="space-y-0.5">
              {items.map(([id, Icon, label]) => {
                const on = cur === id
                const badge = counts[id]
                return (
                  <button key={id} type="button" aria-current={on ? 'page' : undefined} onClick={() => { go(id); onNavigate?.() }}
                    className={cn('group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-medium transition-colors', on ? 'bg-ink text-white' : 'text-ink/70 hover:bg-ink/[.04] hover:text-ink')}>
                    <Icon className={cn('size-[18px] shrink-0', on ? 'text-gold' : 'text-ink/45 group-hover:text-ink/70')} />
                    <span className="flex-1 text-left">{label}</span>
                    {PREMIUM_IDS.has(id) && !momentum && <Lock aria-label="Momentum plan" className={cn('size-3.5 shrink-0', on ? 'text-gold' : 'text-ink/35')} />}
                    {badge > 0 && <span className={cn('min-w-5 rounded-full px-1.5 py-px text-center text-[11px] font-semibold tabular-nums', id === 'inbox' ? 'bg-primary text-white' : on ? 'bg-white/15 text-white' : 'bg-ink/[.06] text-ink/60')}>{badge > 999 ? '999+' : badge}</span>}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </nav>
      <div className="shrink-0 space-y-1 border-t border-sand p-3">
        {trial && (
          <button type="button" onClick={() => { go('account'); onNavigate?.() }} className="mb-2 block w-full rounded-xl border border-sand bg-white p-3 text-left hover:border-ink/20">
            <span className="flex items-center justify-between text-xs"><span className="font-semibold text-ink">Free trial</span><span className="text-muted-foreground">{trial.daysLeft} {trial.daysLeft === 1 ? 'day' : 'days'} left</span></span>
            <span className="mt-2 block h-1 overflow-hidden rounded-full bg-[#F1EADF]"><span className="block h-full rounded-full bg-gold" style={{ width: `${trial.percent}%` }} /></span>
          </button>
        )}
        <Link to="/contact" className="flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-medium text-ink/70 hover:bg-ink/[.04] hover:text-ink"><LifeBuoy className="size-[18px] text-ink/45" />Help &amp; support</Link>
        <button type="button" onClick={onLogout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-medium text-ink/70 hover:bg-ink/[.04] hover:text-ink"><LogOut className="size-[18px] text-ink/45" />Sign out</button>
      </div>
    </div>
  )
}

function PageSkeleton() {
  return (
    <div>
      <Skeleton className="h-9 w-64" /><Skeleton className="mt-3 h-4 w-96 max-w-full" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-36 rounded-2xl" />)}</div>
      <Skeleton className="mt-6 h-72 rounded-2xl" />
    </div>
  )
}

/** Unsaved site texts stay in memory when switching pages; the save bar follows the author. */
function Pages({ cur, sub, setSub, data, load, go, auth, fansTotal, setFansTotal, setUnread }) {
  const p = { data, reload: load, goTo: go, sub, setSub }
  // Momentum areas: the server is asked first; a Foundation author only ever gets the upgrade screen.
  const real = { reviews: () => <ReviewsPage />, seo: () => <SeoPage {...p} />, inbox: () => <InboxPage onUnread={setUnread} />, emails: () => <EmailsPage />, 'lead-magnet': () => <LeadMagnetPage /> }
  if (PREMIUM_IDS.has(cur)) return <PremiumPage key={cur} id={cur} data={data} reload={load} render={real[cur]} />
  switch (cur) {
    case 'author': return <AuthorPage {...p} />
    case 'books': return <BooksPage {...p} />
    case 'website': return <WebsitePage {...p} />
    case 'fans': return <FansPage onTotal={setFansTotal} momentum={data?.tier === 'momentum'} />
    case 'account': return <AccountPage {...p} user={auth?.user} />
    default: return <OverviewPage data={data} fansTotal={fansTotal} goTo={go} />
  }
}

function TopBar({ cur, data, collapsed, toggleSidebar, openDrawer }) {
  const site = useSite()
  const page = PAGES.find((t) => t[0] === cur)
  return (
    <header className="sticky top-0 z-30 border-b border-sand/80 bg-paper/85 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-2 px-4 sm:px-6 lg:px-8">
        <button type="button" onClick={openDrawer} aria-label="Open menu" className="grid size-10 place-items-center rounded-full hover:bg-white lg:hidden"><Menu className="size-5" /></button>
        <button type="button" onClick={toggleSidebar} aria-label={collapsed ? 'Show sidebar' : 'Hide sidebar'} title={collapsed ? 'Show sidebar' : 'Hide sidebar'} className="hidden size-10 place-items-center rounded-full text-ink/60 hover:bg-white hover:text-ink lg:grid">{collapsed ? <PanelLeftOpen className="size-5" /> : <PanelLeftClose className="size-5" />}</button>
        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm">
          <span className="hidden text-muted-foreground sm:inline">Dashboard</span><ChevronRight className="hidden size-3.5 text-muted-foreground sm:block" /><span className="truncate font-semibold text-ink">{page?.[2]}</span>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          {site?.dirty > 0 && <span className="hidden items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-[#8A6410] md:inline-flex"><span className="size-1.5 rounded-full bg-gold" />Unsaved changes</span>}
          {data?.site.previewUrl && (
            <a href={data.site.previewUrl} target="_blank" rel="noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-full border border-sand bg-white px-3.5 text-sm font-semibold text-ink hover:border-ink/20">
              <span className="hidden sm:inline">View site</span><ExternalLink className="size-3.5" />
            </a>
          )}
        </div>
      </div>
    </header>
  )
}

function AuthorDashboard() {
  const auth = useAuth()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const raw = ALIASES[params.get('tab')] ?? params.get('tab')
  const cur = PAGES.some((t) => t[0] === raw) ? raw : 'overview'
  const sub = params.get('sub') || ''
  const [drawer, setDrawer] = useState(false)
  const [data, setData] = useState(null)
  const [fansTotal, setFansTotal] = useState(null)
  const [unread, setUnread] = useState(0)
  const [error, setError] = useState('')

  const load = useCallback(() => myOverview().then((d) => { setData(d); setError('') }).catch((e) => setError(e.message)), [])
  useEffect(() => { load() }, [load])
  useEffect(() => { window.addEventListener('authorsarc-locked', load); return () => window.removeEventListener('authorsarc-locked', load) }, [load])
  // The server said "Momentum only" (e.g. the plan was downgraded): reload so the locks show.
  useEffect(() => { window.addEventListener('authorsarc-premium', load); return () => window.removeEventListener('authorsarc-premium', load) }, [load])
  const locked = data?.locked === true
  const hasSite = Boolean(data && !locked && data.site.hasSubAccount)
  useEffect(() => {
    if (!data || locked) return
    myFans(1).then((d) => setFansTotal(d.total)).catch(() => setFansTotal(0))
    if (hasSite && data.tier === 'momentum') myConversations().then((d) => setUnread(d.conversations.filter((c) => c.unread > 0).length)).catch(() => {})
  }, [data?.locked, hasSite]) // eslint-disable-line react-hooks/exhaustive-deps
  // While the site is still building, refresh every 10s.
  useEffect(() => {
    if (!data || data.locked || data.site.ready) return undefined
    const id = setInterval(load, 10_000)
    return () => clearInterval(id)
  }, [data, load])

  const go = useCallback((id, s) => {
    setParams(id === 'overview' ? {} : { tab: id, ...(s ? { sub: s } : {}) })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [setParams])
  const setSub = useCallback((s) => setParams({ tab: cur, sub: s }, { replace: true }), [cur, setParams])
  useEffect(() => { document.title = `${PAGES.find((t) => t[0] === cur)[2]} · AuthorsARC` }, [cur])
  const onLogout = async () => { await logout(); navigate('/login', { replace: true }) }

  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('authorsarc-sidebar') === 'closed')
  const toggleSidebar = () => setCollapsed((c) => { localStorage.setItem('authorsarc-sidebar', c ? 'open' : 'closed'); return !c })
  const counts = { inbox: unread, fans: fansTotal ?? 0, books: data?.books.length ?? 0 }

  if (locked) return <LockedDashboard data={data} onLogout={onLogout} onRefresh={load} />
  return (
    <ConfirmProvider>
      <SiteProvider enabled={Boolean(hasSite && data.site.ready)} momentum={data?.tier === 'momentum'}>
        <div className="min-h-screen bg-paper text-foreground">
          <aside className={cn('fixed inset-y-0 left-0 z-30 hidden w-[264px] border-r border-sand bg-[#FDFBF7] transition-transform duration-300 lg:block', collapsed && '-translate-x-full')}>
            <Sidebar cur={cur} go={go} data={data} counts={counts} onLogout={onLogout} />
          </aside>
          {drawer && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-ink/45 backdrop-blur-[2px] animate-in fade-in duration-200" onClick={() => setDrawer(false)} />
              <aside className="absolute inset-y-0 left-0 w-[284px] max-w-[85vw] bg-[#FDFBF7] shadow-2xl animate-in slide-in-from-left duration-300">
                <button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className="absolute right-3 top-3.5 z-10 grid size-9 place-items-center rounded-full hover:bg-ink/5"><X className="size-4" /></button>
                <Sidebar cur={cur} go={go} data={data} counts={counts} onNavigate={() => setDrawer(false)} onLogout={onLogout} />
              </aside>
            </div>
          )}
          <div className={cn('transition-[padding] duration-300', collapsed ? 'lg:pl-0' : 'lg:pl-[264px]')}>
            <TopBar cur={cur} data={data} collapsed={collapsed} toggleSidebar={toggleSidebar} openDrawer={() => setDrawer(true)} />
            <main className="px-4 pb-28 pt-6 sm:px-6 lg:px-10 lg:pt-9">
              <div className="mx-auto max-w-[1320px]">
                {error && <ErrorNote onRetry={load}>{error}</ErrorNote>}
                {!data && !error && <PageSkeleton />}
                {data && (
                  <div key={cur} className="animate-in fade-in slide-in-from-bottom-1 duration-300">
                    <Pages cur={cur} sub={sub} setSub={setSub} data={data} load={load} go={go} auth={auth} fansTotal={fansTotal} setFansTotal={setFansTotal} setUnread={setUnread} />
                  </div>
                )}
              </div>
            </main>
          </div>
          <SaveBar />
        </div>
      </SiteProvider>
    </ConfirmProvider>
  )
}

/**
 * Cancelled / trial ended. The server only answers the plan screen for this author, so nothing else can be
 * opened. The banner is fixed, has no close button, and stays until a plan is bought (the server then unlocks).
 */
function LockedDashboard({ data, onLogout, onRefresh }) {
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
        <img src={LOGO} alt="AuthorsARC" className="h-9 w-auto" />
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
          <p className="mt-5 text-xs text-muted-foreground">Questions? Email <a className="font-semibold text-primary underline" href={`mailto:${data.supportEmail || 'plottwist@authorsarc.com'}`}>{data.supportEmail || 'plottwist@authorsarc.com'}</a></p>
        </div>
      </main>
    </div>
  )
}

/**
 * /dashboard. After payment GHL sends the author here:
 *  - signed in            -> the author dashboard (owners go to /owner)
 *  - just signed up       -> live build progress, then "choose your password"
 *  - otherwise            -> sign in
 */
export default function Dashboard() {
  const auth = useAuth()
  const navigate = useNavigate()
  const session = getSession()
  if (auth?.token) return <RequireRole role="author"><AuthorDashboard /></RequireRole>
  if (session?.email && session?.token) return <Building onReady={() => navigate('/set-password', { replace: true })} />
  return <Navigate to="/login?next=/dashboard" replace />
}
