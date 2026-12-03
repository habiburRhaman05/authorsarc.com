import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Building from '@/pages/Building'
import { getSession, setSession } from '@/lib/api'
import {
  ArrowLeft, Bell, BookOpen, ChevronRight, CreditCard, ExternalLink, LayoutDashboard, LifeBuoy, Menu, Plus, Search, Settings2, UserPlus, Users, X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { dashTabs } from '@/data'
import { LOGO } from '@/components/getstarted/Chrome'
import { useClickOutside } from '@/components/dashboard/parts'
import Overview from '@/components/dashboard/Overview'
import Fans from '@/components/dashboard/Fans'
import Books from '@/components/dashboard/Books'
import Settings from '@/components/dashboard/Settings'

const ICONS = { overview: LayoutDashboard, fans: Users, books: BookOpen, settings: Settings2 }
const BADGES = { fans: '3.4k', books: '4' }
const IS_MAC = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
const SITE_URL = 'https://authorsarc.com/classic-home' // demo: link to a live template

const INITIAL_SITE = {
  websiteName: 'Sarah Thorne',
  heroHeading: 'Stories worth sharing. Words worth remembering.',
  metaTitle: 'Sarah Thorne | Historical Fiction Author',
  metaDescription: 'Discover historical novels, explore Sarah Thorne’s latest books, and join her reader community.',
}

const NOTES = [
  { icon: UserPlus, text: <><b>12 new fans</b> joined from your homepage form</>, time: '10 min ago' },
  { icon: BookOpen, text: <><b>Carry On</b> passed 600 buy-button clicks</>, time: '2 hr ago' },
  { icon: LifeBuoy, text: <>Your site preview is ready to review</>, time: 'Yesterday' },
]

function Sidebar({ cur, go, siteName, onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center border-b border-sand px-5">
        <Link to="/" aria-label="AuthorsARC home"><img src={LOGO} alt="AuthorsARC" className="h-8 w-auto" /></Link>
      </div>

      {/* workspace */}
      <div className="px-4 pt-4">
        <div className="flex items-center gap-3 rounded-2xl border border-sand bg-white p-3 shadow-sm">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-gold font-serif text-lg text-white">{(siteName || 'A')[0]}</span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{siteName || 'Your website'}</p>
            <p className="flex items-center gap-1.5 text-[11px] text-emerald-700"><span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />Live · Classic style</p>
          </div>
        </div>
      </div>

      <nav className="mt-5 flex-1 space-y-1 px-3" aria-label="Dashboard">
        <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[.18em] text-muted-foreground">Manage</p>
        {dashTabs.map(([id, , label]) => {
          const Icon = ICONS[id] || LayoutDashboard
          const on = cur === id
          return (
            <button
              key={id}
              type="button"
              aria-current={on ? 'page' : undefined}
              onClick={() => { go(id); onNavigate?.() }}
              className={cn('group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200', on ? 'bg-white text-ink shadow-sm ring-1 ring-sand' : 'text-muted-foreground hover:bg-white/70 hover:text-ink')}
            >
              {on && <span className="absolute -left-3 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-primary" />}
              <Icon className={cn('size-[18px] transition-colors', on ? 'text-primary' : 'group-hover:text-ink')} />
              {label}
              {BADGES[id] && <span className={cn('ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums', on ? 'bg-accent text-rustdeep' : 'bg-secondary text-muted-foreground')}>{BADGES[id]}</span>}
            </button>
          )
        })}

        <p className="px-3 pb-1 pt-6 text-[10px] font-semibold uppercase tracking-[.18em] text-muted-foreground">More</p>
        <a href={SITE_URL} target="_blank" rel="noopener" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-white/70 hover:text-ink"><ExternalLink className="size-[18px]" />View live site</a>
        <Link to="/contact" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-white/70 hover:text-ink"><LifeBuoy className="size-[18px]" />Help &amp; support</Link>
        <Link to="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-white/70 hover:text-ink"><ArrowLeft className="size-[18px]" />Back to AuthorsARC</Link>
      </nav>

      {/* plan */}
      <div className="p-4">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-forest to-ink p-4 text-white">
          <div className="pointer-events-none absolute -right-8 -top-8 size-24 rounded-full bg-primary/40 blur-2xl" />
          <p className="relative flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold"><CreditCard className="size-3.5" />Foundation plan</p>
          <p className="relative mt-1.5 font-serif text-2xl">$9.97<span className="font-sans text-xs text-white/60"> / month</span></p>
          <Link to="/pricing" className="relative mt-3 flex items-center justify-between rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold transition hover:bg-white/20">Explore add-ons <ChevronRight className="size-3.5" /></Link>
        </div>
      </div>
    </div>
  )
}

function DashboardHome() {
  const [params, setParams] = useSearchParams()
  const valid = dashTabs.map((t) => t[0])
  const cur = valid.includes(params.get('tab')) ? params.get('tab') : 'overview'
  const [drawer, setDrawer] = useState(false)
  const [query, setQuery] = useState('')
  const [notesOpen, setNotesOpen] = useState(false)
  const [unread, setUnread] = useState(NOTES.length)
  const [addOpen, setAddOpen] = useState(false)
  const [site, setSite] = useState(INITIAL_SITE)
  const [saved, setSaved] = useState(INITIAL_SITE)
  const [domain, setDomain] = useState('') // no default: users connect their own
  const notesRef = useRef(null)
  const searchRef = useRef(null)
  useClickOutside(notesRef, () => setNotesOpen(false), notesOpen)

  const go = useCallback((id) => {
    setParams(id === 'overview' ? {} : { tab: id }, { replace: false })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [setParams])

  const tab = dashTabs.find((t) => t[0] === cur)
  useEffect(() => { document.title = `${tab[2]} · AuthorsARC Dashboard` }, [tab])
  useEffect(() => {
    const onKey = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); searchRef.current?.focus() } }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => { document.body.style.overflow = drawer ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [drawer])

  const onSearch = (e) => { e.preventDefault(); if (cur !== 'fans') go('fans') }

  const actions = {
    fans: null,
    books: <button type="button" onClick={() => setAddOpen(true)} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(210,80,69,.9)] transition hover:-translate-y-0.5"><Plus className="size-4" />Add book</button>,
  }

  return (
    <div className="min-h-screen bg-paper text-foreground">
      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[272px] border-r border-sand bg-[#F2EEE6]/80 backdrop-blur lg:block">
        <Sidebar cur={cur} go={go} siteName={saved.websiteName} />
      </aside>

      {/* mobile drawer */}
      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setDrawer(false)} />
          <aside className="absolute inset-y-0 left-0 w-[280px] overflow-y-auto bg-[#F2EEE6] shadow-2xl animate-in slide-in-from-left duration-300">
            <button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className="absolute right-3 top-3.5 grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-white"><X className="size-4" /></button>
            <Sidebar cur={cur} go={go} siteName={saved.websiteName} onNavigate={() => setDrawer(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-[272px]">
        {/* top bar */}
        <header className="sticky top-0 z-20 border-b border-sand/80 bg-paper/80 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button type="button" onClick={() => setDrawer(true)} aria-label="Open menu" className="grid size-10 place-items-center rounded-full text-ink hover:bg-white lg:hidden"><Menu className="size-5" /></button>
            <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 text-sm sm:flex">
              <span className="text-muted-foreground">Dashboard</span><ChevronRight className="size-3.5 text-muted-foreground" /><span className="font-semibold">{tab[2]}</span>
            </nav>
            <form onSubmit={onSearch} className="ml-auto w-full max-w-xs" role="search">
              <label className="flex h-10 items-center gap-2 rounded-full border border-sand bg-white px-4 text-sm shadow-sm transition focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10">
                <Search className="size-4 shrink-0 text-muted-foreground" />
                <input ref={searchRef} value={query} onChange={(e) => { setQuery(e.target.value); if (cur !== 'fans' && e.target.value) go('fans') }} placeholder="Search fans…" aria-label="Search fans" className="w-full border-0 bg-transparent p-0 text-sm focus:ring-0" />
                <kbd className="hidden shrink-0 whitespace-nowrap rounded-md border border-sand bg-paper px-1.5 py-0.5 font-sans text-[10px] font-semibold text-muted-foreground md:inline">{IS_MAC ? '⌘K' : 'Ctrl K'}</kbd>
              </label>
            </form>
            <div ref={notesRef} className="relative">
              <button type="button" onClick={() => setNotesOpen((o) => !o)} aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`} aria-expanded={notesOpen} className="relative grid size-10 place-items-center rounded-full border border-sand bg-white text-ink shadow-sm transition hover:shadow">
                <Bell className="size-[18px]" />
                {unread > 0 && <span className="absolute -right-0.5 -top-0.5 grid size-[18px] place-items-center rounded-full bg-primary text-[10px] font-bold text-white ring-2 ring-paper">{unread}</span>}
              </button>
              {notesOpen && (
                <div className="absolute right-0 top-12 w-[320px] overflow-hidden rounded-2xl border border-sand bg-white shadow-2xl animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200">
                  <div className="flex items-center justify-between border-b border-sand px-4 py-3">
                    <p className="text-sm font-semibold">Notifications</p>
                    <button type="button" onClick={() => setUnread(0)} className="text-xs font-semibold text-primary hover:underline">Mark all as read</button>
                  </div>
                  <ul>
                    {NOTES.map(({ icon: Icon, text, time }, i) => (
                      <li key={time} className={cn('flex gap-3 border-b border-sand/60 px-4 py-3 text-sm last:border-0', i < unread && 'bg-accent/40')}>
                        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white text-primary shadow-sm ring-1 ring-sand"><Icon className="size-4" /></span>
                        <div><p className="leading-snug">{text}</p><p className="mt-0.5 text-xs text-muted-foreground">{time}</p></div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <span className="hidden size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-gold text-xs font-bold text-white shadow-sm sm:grid" title="Sarah Thorne">ST</span>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-[1240px]">
            {/* page header */}
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="font-serif text-3xl tracking-tight sm:text-4xl">{cur === 'overview' ? `Welcome back, ${(saved.websiteName || 'Sarah').split(' ')[0]}` : tab[3]}</h1>
                <p className="mt-1 text-sm text-muted-foreground">{tab[4]}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="hidden items-center gap-1.5 rounded-full border border-sand bg-white px-3 py-1.5 text-xs font-semibold text-muted-foreground sm:inline-flex"><span className="size-1.5 rounded-full bg-amber-500" />Demo data</span>
                {actions[cur]}
              </div>
            </div>

            <div key={cur} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
              {cur === 'overview' && <Overview siteName={saved.websiteName} goTo={go} domain={domain} />}
              {cur === 'fans' && <Fans query={query} setQuery={setQuery} />}
              {cur === 'books' && <Books addOpen={addOpen} setAddOpen={setAddOpen} />}
              {cur === 'settings' && <Settings site={site} setSite={setSite} saved={saved} setSaved={setSaved} domain={domain} setDomain={setDomain} />}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

/** After payment GHL sends the author here: show the live build first, then the site editor. */
export default function Dashboard() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const session = getSession()
  if (session?.email && !session.built && params.get('view') !== 'home') {
    return <Building onReady={() => { setSession({ ...session, built: true }); navigate('/edit-site', { replace: true }) }} />
  }
  return <DashboardHome />
}
