import { useCallback, useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { AlertTriangle, ArrowLeft, BookOpen, ChevronRight, CreditCard, ExternalLink, Globe, LayoutDashboard, LifeBuoy, MessagesSquare, Loader2, LogOut, Menu, Plus, Settings2, Users, X, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LOGO } from '@/components/getstarted/Chrome'
import Building from '@/pages/Building'
import LiveOverview from '@/components/dashboard/live/LiveOverview'
import WebsiteEditor from '@/components/dashboard/live/WebsiteEditor'
import LiveFans from '@/components/dashboard/live/LiveFans'
import LiveConversations from '@/components/dashboard/live/LiveConversations'
import LiveBooks from '@/components/dashboard/live/LiveBooks'
import LiveReviews from '@/components/dashboard/live/LiveReviews'
import Account from '@/components/dashboard/live/Account'
import { trialInfo } from '@/lib/trial'
import { getSession, logout, myFans, myOverview } from '@/lib/api'
import { RequireRole, useAuth } from '@/lib/auth'

const TABS = [
  ['overview', LayoutDashboard, 'Overview', 'Your website, books and readers at a glance.'],
  ['website', Globe, 'Website', 'Change any text on your site, then save - it goes live right away.'],
  ['fans', Users, 'Fans', 'Everyone who joined your reader list.'],
  ['conversations', MessagesSquare, 'Conversations', 'Messages from your readers. Read and reply here.'],
  ['books', BookOpen, 'Books', 'Your catalog.'],
  ['account', Settings2, 'Account', 'Login and plan.'],
]
const BILLING = { trial: 'Free trial', active: 'Active plan', cancelled: 'Cancelled', pending: 'Awaiting payment' }

function Sidebar({ cur, go, data, onNavigate, onLogout }) {
  const name = data?.profile.name || 'Your website'
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center border-b border-sand px-5">
        <Link to="/" aria-label="AuthorsARC home"><img src={LOGO} alt="AuthorsARC" className="h-8 w-auto" /></Link>
      </div>
      <div className="px-4 pt-4">
        <div className="flex items-center gap-3 rounded-2xl border border-sand bg-white p-3 shadow-sm">
          {data?.profile.photoUrl
            ? <img src={data.profile.photoUrl} alt="" className="size-10 shrink-0 rounded-xl object-cover" />
            : <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-gold font-serif text-lg text-white">{name[0]}</span>}
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{name}</p>
            <p className={cn('flex items-center gap-1.5 text-[11px]', data?.site.ready ? 'text-emerald-700' : 'text-amber-700')}>
              <span className={cn('size-1.5 rounded-full', data?.site.ready ? 'animate-pulse bg-emerald-500' : 'bg-amber-500')} />
              {data?.site.ready ? 'Live' : 'Building'}{data?.plan ? ` · ${data.plan.style} ${data.plan.interval === 'year' ? 'yearly' : 'monthly'}` : ''}
            </p>
          </div>
        </div>
      </div>
      <nav className="mt-5 flex-1 space-y-1 px-3" aria-label="Dashboard">
        {TABS.map(([id, Icon, label]) => {
          const on = cur === id
          return (
            <button key={id} type="button" aria-current={on ? 'page' : undefined} onClick={() => { go(id); onNavigate?.() }}
              className={cn('group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition', on ? 'bg-white text-ink shadow-sm ring-1 ring-sand' : 'text-muted-foreground hover:bg-white/70 hover:text-ink')}>
              {on && <span className="absolute -left-3 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-primary" />}
              <Icon className={cn('size-[18px]', on && 'text-primary')} />{label}
            </button>
          )
        })}
        <p className="px-3 pb-1 pt-6 text-[10px] font-semibold uppercase tracking-[.18em] text-muted-foreground">More</p>
        {data?.site.previewUrl && <a href={data.site.previewUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-white/70 hover:text-ink"><ExternalLink className="size-[18px]" />View live site</a>}
        <Link to="/contact" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-white/70 hover:text-ink"><LifeBuoy className="size-[18px]" />Help &amp; support</Link>
        <button type="button" onClick={onLogout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-white/70 hover:text-ink"><LogOut className="size-[18px]" />Sign out</button>
      </nav>
      {data && (
        <div className="p-4">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-forest to-ink p-4 text-white">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold"><CreditCard className="size-3.5" />{BILLING[data.billing.status] ?? data.billing.status}</p>
            {trialInfo(data.billing) && (
              <div className="mt-2">
                <p className="text-2xl font-semibold leading-none">{trialInfo(data.billing).daysLeft}<span className="ml-1 text-xs font-normal text-white/70">{trialInfo(data.billing).daysLeft === 1 ? 'day left' : 'days left'}</span></p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-gold" style={{ width: `${trialInfo(data.billing).percent}%` }} /></div>
                <p className="mt-1.5 text-[11px] text-white/60">Trial ends {data.billing.trialEndsAt}</p>
              </div>
            )}
            <Link to="/pricing" className="mt-3 flex items-center justify-between rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold hover:bg-white/20">Plans &amp; add-ons <ChevronRight className="size-3.5" /></Link>
          </div>
        </div>
      )}
    </div>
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

function AuthorDashboard() {
  const auth = useAuth()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const cur = TABS.some((t) => t[0] === params.get('tab')) ? params.get('tab') : 'overview'
  const tab = TABS.find((t) => t[0] === cur)
  const [drawer, setDrawer] = useState(false)
  const [query, setQuery] = useState('')
  const [addOpen, setAddOpen] = useState(false)
  const [data, setData] = useState(null)
  const [fansTotal, setFansTotal] = useState(null)
  const [error, setError] = useState('')

  const load = useCallback(() => myOverview().then((d) => { setData(d); setError('') }).catch((e) => setError(e.message)), [])
  useEffect(() => { load() }, [load])
  // Any call the server refuses because the plan is locked sends us back to the lock screen.
  useEffect(() => { window.addEventListener('authorsarc-locked', load); return () => window.removeEventListener('authorsarc-locked', load) }, [load])
  const locked = data?.locked === true
  useEffect(() => { if (data && !locked) myFans(1).then((d) => setFansTotal(d.total)).catch(() => setFansTotal(null)) }, [data?.locked]) // eslint-disable-line react-hooks/exhaustive-deps
  // While the site is still building, refresh every 10s.
  useEffect(() => {
    if (!data || data.locked || data.site.ready) return undefined
    const id = setInterval(load, 10_000)
    return () => clearInterval(id)
  }, [data, load])

  const go = useCallback((id) => { setParams(id === 'overview' ? {} : { tab: id }); window.scrollTo({ top: 0, behavior: 'smooth' }) }, [setParams])
  useEffect(() => { document.title = `${tab[2]} · AuthorsARC` }, [tab])
  const onLogout = async () => { await logout(); navigate('/login', { replace: true }) }

  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('authorsarc-sidebar') === 'closed')
  const toggleSidebar = () => setCollapsed((c) => { localStorage.setItem('authorsarc-sidebar', c ? 'open' : 'closed'); return !c })
  const firstName = (data?.profile.name || '').split(' ')[0]
  if (locked) return <LockedDashboard data={data} onLogout={onLogout} onRefresh={load} />
  return (
    <div className="min-h-screen bg-paper text-foreground">
      <aside className={`fixed inset-y-0 left-0 z-30 hidden w-[272px] border-r border-sand bg-[#F2EEE6]/80 backdrop-blur transition-transform duration-300 lg:block ${collapsed ? '-translate-x-full' : ''}`}>
        <Sidebar cur={cur} go={go} data={data} onLogout={onLogout} />
      </aside>
      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setDrawer(false)} />
          <aside className="absolute inset-y-0 left-0 w-[280px] overflow-y-auto bg-[#F2EEE6] shadow-2xl">
            <button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className="absolute right-3 top-3.5 grid size-9 place-items-center rounded-full hover:bg-white"><X className="size-4" /></button>
            <Sidebar cur={cur} go={go} data={data} onNavigate={() => setDrawer(false)} onLogout={onLogout} />
          </aside>
        </div>
      )}
      <div className={`transition-[padding] duration-300 ${collapsed ? 'lg:pl-0' : 'lg:pl-[272px]'}`}>
        <header className="sticky top-0 z-20 border-b border-sand/80 bg-paper/80 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button type="button" onClick={() => setDrawer(true)} aria-label="Open menu" className="grid size-10 place-items-center rounded-full hover:bg-white lg:hidden"><Menu className="size-5" /></button>
            <button type="button" onClick={toggleSidebar} aria-label={collapsed ? 'Show sidebar' : 'Hide sidebar'} title={collapsed ? 'Show sidebar' : 'Hide sidebar'} className="hidden size-10 place-items-center rounded-full hover:bg-white lg:grid">{collapsed ? <PanelLeftOpen className="size-5" /> : <PanelLeftClose className="size-5" />}</button>
            <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 text-sm sm:flex">
              <span className="text-muted-foreground">Dashboard</span><ChevronRight className="size-3.5 text-muted-foreground" /><span className="font-semibold">{tab[2]}</span>
            </nav>
            <span className="ml-auto hidden text-sm text-muted-foreground sm:block">{auth?.user?.email}</span>
            <Link to="/" className="grid size-10 place-items-center rounded-full border border-sand bg-white" aria-label="Back to AuthorsARC"><ArrowLeft className="size-4" /></Link>
          </div>
        </header>
        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className={`mx-auto ${collapsed ? 'max-w-[1600px]' : 'max-w-[1240px]'}`}>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="font-serif text-3xl tracking-tight sm:text-4xl">{cur === 'overview' ? `Welcome back${firstName ? `, ${firstName}` : ''}` : tab[2]}</h1>
                <p className="mt-1 text-sm text-muted-foreground">{tab[3]}</p>
              </div>
              {cur === 'books' && data && <button type="button" disabled={data.books.length >= (data.bookLimit ?? 3)} title={data.books.length >= (data.bookLimit ?? 3) ? 'Book limit reached for your plan' : undefined} onClick={() => setAddOpen(true)} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-white disabled:opacity-50"><Plus className="size-4" />Add book</button>}
            </div>
            {error && <p className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>}
            {!data && !error && <div className="flex justify-center p-20"><Loader2 className="size-6 animate-spin text-muted-foreground" /></div>}
            {data && (
              <div key={cur} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                {cur === 'overview' && <LiveOverview data={data} fansTotal={fansTotal} goTo={go} />}
                {cur === 'website' && <WebsiteEditor />}
                {cur === 'fans' && <LiveFans query={query} setQuery={setQuery} />}
                {cur === 'conversations' && <LiveConversations />}
                {cur === 'books' && <LiveBooks books={data.books} limit={data.bookLimit ?? 3} interval={data.billing.interval} addOpen={addOpen} setAddOpen={setAddOpen} reload={load} />}
                {cur === 'books' && <LiveReviews />}
                {cur === 'account' && <Account user={auth?.user} billing={data.billing} plan={data.plan} style={data.profile.style} upgradeUrl={data.upgradeUrl} domain={data.domain} onChanged={load} />}
              </div>
            )}
          </div>
        </main>
      </div>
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
