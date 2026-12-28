'use client'

import { useCallback, useEffect, useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from '@/lib/router'
import { ExternalLink } from 'lucide-react'
import Building from '@/features/onboarding/pages/Building'
import DashboardShell, { PageSkeleton } from '@/components/dashboard/DashboardShell'
import { ConfirmProvider, ErrorNote } from '@/components/dashboard/kit'
import { SaveBar, SiteProvider, useSite } from './components/site'
import OverviewPage from './pages/OverviewPage'
import AuthorPage from './pages/AuthorPage'
import BooksPage from './pages/BooksPage'
import ReviewsPage from './pages/ReviewsPage'
import WebsitePage from './pages/WebsitePage'
import SeoPage from './pages/SeoPage'
import InboxPage from './pages/InboxPage'
import EmailsPage from './pages/EmailsPage'
import LeadMagnetPage from './pages/LeadMagnetPage'
import FansPage from './pages/FansPage'
import AccountPage from './pages/AccountPage'
import PremiumPage from './pages/PremiumPage'
import { getSession } from '@/lib/session'
import { logout } from '@/features/auth/api'
import { myConversations, myFans, myOverview } from './api'
import { RequireAuthor, useAuth } from '@/features/auth/auth'
import AuthorSidebar from './components/AuthorSidebar'
import LockedDashboard from './components/LockedDashboard'
import { ALIASES, PAGES, PREMIUM_IDS } from './nav'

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

function TopActions({ previewUrl }) {
  const site = useSite()
  return (
    <>
      {site?.dirty > 0 && <span className="hidden items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-[#8A6410] md:inline-flex"><span className="size-1.5 rounded-full bg-gold" />Unsaved changes</span>}
      {previewUrl && (
        <a href={previewUrl} target="_blank" rel="noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-full border border-sand bg-white px-3.5 text-sm font-semibold text-ink hover:border-ink/20">
          <span className="hidden sm:inline">View site</span><ExternalLink className="size-3.5" />
        </a>
      )}
    </>
  )
}

function AuthorDashboard() {
  const auth = useAuth()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const raw = ALIASES[params.get('tab')] ?? params.get('tab')
  const cur = PAGES.some((t) => t[0] === raw) ? raw : 'overview'
  const sub = params.get('sub') || ''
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

  const counts = { inbox: unread, fans: fansTotal ?? 0, books: data?.books.length ?? 0 }

  if (locked) return <LockedDashboard data={data} onLogout={onLogout} onRefresh={load} />
  return (
    <ConfirmProvider>
      <SiteProvider enabled={Boolean(hasSite && data.site.ready)} momentum={data?.tier === 'momentum'}>
        <DashboardShell
          title={PAGES.find((t) => t[0] === cur)[2]}
          actions={<TopActions previewUrl={data?.site.previewUrl} />}
          sidebar={(onNavigate) => <AuthorSidebar cur={cur} go={go} data={data} counts={counts} onNavigate={onNavigate} onLogout={onLogout} />}
          footer={<SaveBar />}
        >
          {error && <ErrorNote onRetry={load}>{error}</ErrorNote>}
          {!data && !error && <PageSkeleton />}
          {data && (
            <div key={cur} className="animate-in fade-in slide-in-from-bottom-1 duration-300">
              <Pages cur={cur} sub={sub} setSub={setSub} data={data} load={load} go={go} auth={auth} fansTotal={fansTotal} setFansTotal={setFansTotal} setUnread={setUnread} />
            </div>
          )}
        </DashboardShell>
      </SiteProvider>
    </ConfirmProvider>
  )
}

/**
 * /dashboard. After payment GHL sends the author here:
 *  - signed in            -> the author dashboard (the team goes to /admin/dashboard)
 *  - just signed up       -> live build progress, then "choose your password"
 *  - otherwise            -> sign in
 */
export default function Dashboard() {
  const auth = useAuth()
  const navigate = useNavigate()
  const session = getSession()
  if (auth?.token) return <RequireAuthor><AuthorDashboard /></RequireAuthor>
  if (session?.email && session?.token) return <Building onReady={() => navigate('/set-password', { replace: true })} />
  return <Navigate to="/login?next=/dashboard" replace />
}
