import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { ChevronLeft, ChevronRight, Copy, CreditCard, ExternalLink, LayoutDashboard, Loader2, LogOut, Search, ShieldCheck, Users, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LOGO } from '@/components/getstarted/Chrome'
import { Panel, PanelHead } from '@/components/dashboard/parts'
import { adminDeleteLink, adminPlans, adminSetLink, logout, ownerAuthor, ownerAuthors, ownerLoginLink, ownerSetLogin, ownerStats } from '@/lib/api'
import { useAuth } from '@/lib/auth'

const TABS = [
  ['overview', LayoutDashboard, 'Overview'],
  ['authors', Users, 'Authors'],
  ['plans', CreditCard, 'Plans & payment links'],
]
const STATUS_COLORS = {
  content_ready: 'bg-emerald-100 text-emerald-800', trial: 'bg-sky-100 text-sky-800', active: 'bg-emerald-100 text-emerald-800',
  pending_checkout: 'bg-amber-100 text-amber-800', pending: 'bg-amber-100 text-amber-800', error: 'bg-red-100 text-red-700', cancelled: 'bg-stone-200 text-stone-700',
}
const Badge = ({ value }) => value ? <span className={cn('rounded-full px-2 py-0.5 text-[11px] font-semibold', STATUS_COLORS[value] ?? 'bg-secondary text-muted-foreground')}>{value.replace(/_/g, ' ')}</span> : <span className="text-muted-foreground">—</span>
const fmt = (d) => (d ? new Date(d).toLocaleString() : '—')

function Overview() {
  const [s, setS] = useState(null)
  useEffect(() => { ownerStats().then(setS).catch((e) => toast.error(e.message)) }, [])
  if (!s) return <div className="flex justify-center p-16"><Loader2 className="size-6 animate-spin text-muted-foreground" /></div>
  const card = (label, value) => (
    <Panel key={label} className="p-5"><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p><p className="mt-2 font-serif text-3xl">{value ?? 0}</p></Panel>
  )
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {card('Authors', s.total)}
        {card('In trial', s.byBilling.trial)}
        {card('Paying', s.byBilling.active)}
        {card('With a login', s.authorsWithLogin)}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {[['Build status', s.byStatus], ['Billing', s.byBilling]].map(([title, map]) => (
          <Panel key={title} className="p-5">
            <PanelHead title={title} />
            <ul className="mt-3 divide-y divide-sand text-sm">
              {Object.entries(map).sort((a, b) => b[1] - a[1]).map(([k, v]) => <li key={k} className="flex items-center justify-between py-2"><Badge value={k} /><span className="font-semibold tabular-nums">{v}</span></li>)}
            </ul>
          </Panel>
        ))}
      </div>
    </div>
  )
}

function AuthorDrawer({ email, onClose }) {
  const [d, setD] = useState(null)
  const [link, setLink] = useState('')
  const load = useCallback(() => { ownerAuthor(email).then(setD).catch((e) => toast.error(e.message)) }, [email])
  useEffect(() => { load() }, [load])

  const makeLink = async () => {
    try {
      const r = await ownerLoginLink(email)
      setLink(r.url)
      await navigator.clipboard?.writeText(r.url).catch(() => undefined)
      toast.success('Login link copied', { description: `Valid for ${r.expiresInDays} days, single use. Send it to the author.` })
    } catch (e) { toast.error(e.message) }
  }
  const toggle = async () => {
    try { await ownerSetLogin(email, !d.login.disabled); toast.success(d.login.disabled ? 'Login enabled' : 'Login disabled'); load() } catch (e) { toast.error(e.message) }
  }
  const a = d?.author
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose} />
      <aside className="absolute inset-y-0 right-0 w-full max-w-xl overflow-y-auto bg-paper shadow-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-sand bg-paper/90 px-5 py-4 backdrop-blur">
          <div className="min-w-0"><p className="truncate font-serif text-2xl">{a?.name || email}</p><p className="truncate text-xs text-muted-foreground">{email}</p></div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-9 place-items-center rounded-full hover:bg-white"><X className="size-4" /></button>
        </div>
        {!d ? <div className="flex justify-center p-16"><Loader2 className="size-6 animate-spin text-muted-foreground" /></div> : (
          <div className="space-y-5 p-5">
            <Panel className="p-5">
              <PanelHead title="Status" />
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div><dt className="text-xs text-muted-foreground">Build</dt><dd><Badge value={a.status} /></dd></div>
                <div><dt className="text-xs text-muted-foreground">Billing</dt><dd><Badge value={a.billingStatus} /></dd></div>
                <div><dt className="text-xs text-muted-foreground">Style</dt><dd className="capitalize">{a.template || '—'}</dd></div>
                <div><dt className="text-xs text-muted-foreground">Trial ends</dt><dd>{a.trialEndAt || '—'}</dd></div>
                <div className="col-span-2"><dt className="text-xs text-muted-foreground">Sub-account</dt><dd className="font-mono text-xs">{a.locationId || 'not created yet'}</dd></div>
                {a.customDomain && <div className="col-span-2"><dt className="text-xs text-muted-foreground">Domain request</dt><dd className="font-mono text-xs">{a.customDomain} <span className="text-muted-foreground">({a.domainStatus})</span></dd></div>}
                {a.error && <div className="col-span-2"><dt className="text-xs text-muted-foreground">Last error</dt><dd className="text-red-700">{a.error}</dd></div>}
                {a.buildState?.previewUrl && <div className="col-span-2"><a href={a.buildState.previewUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-primary">Open site preview <ExternalLink className="size-3.5" /></a></div>}
              </dl>
            </Panel>
            <Panel className="p-5">
              <PanelHead title="Dashboard login" desc={d.login ? (d.login.hasPassword ? `Last sign-in: ${fmt(d.login.lastLoginAt)}` : 'Password not chosen yet') : 'No login yet'} />
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" onClick={makeLink} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-semibold text-white"><Copy className="size-3.5" />Create login / reset link</button>
                {d.login?.hasPassword && <button type="button" onClick={toggle} className="inline-flex h-9 items-center rounded-full border border-sand px-4 text-xs font-semibold">{d.login.disabled ? 'Enable login' : 'Disable login'}</button>}
              </div>
              {link && <p className="mt-3 break-all rounded-xl bg-white p-3 font-mono text-[11px]">{link}</p>}
            </Panel>
            <Panel className="p-5">
              <PanelHead title="Book & profile" />
              <dl className="mt-3 space-y-2 text-sm">
                {[['Book', a.title], ['Subtitle', a.subtitle], ['Genre', a.genre], ['ISBN', a.isbn], ['Publisher', a.publisher], ['Amazon', a.amazonLink], ['Phone', a.signup?.phone], ['Website', a.website]].map(([k, v]) => v ? <div key={k} className="flex gap-3"><dt className="w-24 shrink-0 text-muted-foreground">{k}</dt><dd className="min-w-0 break-words">{v}</dd></div> : null)}
              </dl>
              {d.books.length > 1 && <p className="mt-3 text-xs text-muted-foreground">{d.books.length} books in catalog</p>}
            </Panel>
            <Panel className="p-5">
              <PanelHead title="History" desc="Latest 50 events" />
              <ol className="mt-3 space-y-2 text-sm">
                {d.events.map((e) => <li key={e.id} className="flex justify-between gap-3"><span className="font-medium">{e.kind.replace(/_/g, ' ')}</span><span className="shrink-0 text-xs text-muted-foreground">{fmt(e.createdAt)}</span></li>)}
              </ol>
            </Panel>
          </div>
        )}
      </aside>
    </div>
  )
}

function Authors() {
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [d, setD] = useState(null)
  const [open, setOpen] = useState('')
  useEffect(() => { setPage(1) }, [q, status])
  useEffect(() => {
    let live = true
    const id = setTimeout(() => ownerAuthors({ q, status, page }).then((r) => live && setD(r)).catch((e) => toast.error(e.message)), 250)
    return () => { live = false; clearTimeout(id) }
  }, [q, status, page])
  const pages = d ? Math.max(1, Math.ceil(d.total / d.pageSize)) : 1
  return (
    <Panel className="overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b border-sand p-4">
        <label className="flex h-10 w-full max-w-sm items-center gap-2 rounded-full border border-sand px-4 text-sm">
          <Search className="size-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, email or book" className="w-full border-0 bg-transparent p-0 text-sm focus:ring-0" />
        </label>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 rounded-full border border-sand px-4 text-sm">
          <option value="">All</option><option value="pending_checkout">Waiting for payment</option><option value="trial">In trial</option><option value="active">Paying</option>
          <option value="content_ready">Site ready</option><option value="error">Error</option><option value="cancelled">Cancelled</option>
        </select>
        <p className="ml-auto text-sm text-muted-foreground">{d ? `${d.total} authors` : ''}</p>
      </div>
      {!d ? <div className="flex justify-center p-12"><Loader2 className="size-5 animate-spin text-muted-foreground" /></div> : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-paper text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr><th className="px-4 py-3">Author</th><th className="px-4 py-3">Book</th><th className="px-4 py-3">Build</th><th className="px-4 py-3">Billing</th><th className="px-4 py-3">Login</th><th className="px-4 py-3">Signed up</th></tr>
            </thead>
            <tbody className="divide-y divide-sand">
              {d.authors.map((a) => (
                <tr key={a.email} onClick={() => setOpen(a.email)} className="cursor-pointer hover:bg-paper">
                  <td className="px-4 py-3"><p className="font-semibold">{a.name || '—'}</p><p className="text-xs text-muted-foreground">{a.email}</p></td>
                  <td className="max-w-[220px] truncate px-4 py-3">{a.title || '—'}</td>
                  <td className="px-4 py-3"><Badge value={a.status} /></td>
                  <td className="px-4 py-3"><Badge value={a.billingStatus} /></td>
                  <td className="px-4 py-3">{a.hasLogin ? <ShieldCheck className="size-4 text-emerald-600" /> : <span className="text-muted-foreground">—</span>}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{new Date(a.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {pages > 1 && (
        <div className="flex items-center justify-end gap-2 border-t border-sand p-3 text-sm">
          <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)} className="grid size-8 place-items-center rounded-full border border-sand disabled:opacity-40" aria-label="Previous page"><ChevronLeft className="size-4" /></button>
          <span>{page} / {pages}</span>
          <button type="button" disabled={page >= pages} onClick={() => setPage(page + 1)} className="grid size-8 place-items-center rounded-full border border-sand disabled:opacity-40" aria-label="Next page"><ChevronRight className="size-4" /></button>
        </div>
      )}
      {open && <AuthorDrawer email={open} onClose={() => setOpen('')} />}
    </Panel>
  )
}

function PlanLinks() {
  const [plans, setPlans] = useState(null)
  const [drafts, setDrafts] = useState({})
  const load = useCallback(() => adminPlans().then((d) => setPlans(d.plans)).catch((e) => toast.error(e.message)), [])
  useEffect(() => { load() }, [load])
  const save = async (p, interval, value) => {
    try { await adminSetLink(p.id, interval, value); toast.success('Payment link saved'); setDrafts((x) => ({ ...x, [`${p.id}:${interval}`]: undefined })); load() } catch (e) { toast.error(e.message) }
  }
  const remove = async (p, interval) => {
    if (!window.confirm('Remove this payment link?')) return
    try { await adminDeleteLink(p.id, interval); toast.success('Link removed'); load() } catch (e) { toast.error(e.message) }
  }
  if (!plans) return <div className="flex justify-center p-16"><Loader2 className="size-6 animate-spin text-muted-foreground" /></div>
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Plans come live from GoHighLevel. Paste a payment link or just its id (the part after <code>/payment-link/</code>).</p>
      {plans.map((p) => (
        <Panel key={p.id} className="p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="font-serif text-xl">{p.name}</h3><span className="font-mono text-[11px] text-muted-foreground">{p.id}</span></div>
          {['month', 'year'].map((interval) => {
            const price = p.prices.find((x) => x.interval === interval)
            const key = `${p.id}:${interval}`
            const current = price?.paymentUrl?.split('?')[0] || ''
            const value = drafts[key] ?? current
            return (
              <div key={interval} className="mt-3 flex flex-wrap items-center gap-2">
                <span className="w-44 text-sm font-semibold">{interval === 'month' ? 'Monthly' : 'Yearly'} <span className="font-normal text-muted-foreground">{price ? price.label : '(no price in GHL)'}</span></span>
                <input value={value} onChange={(e) => setDrafts({ ...drafts, [key]: e.target.value })} placeholder="Payment link or id" className="min-w-0 flex-1 rounded-xl border border-input px-3 py-2 text-sm" />
                <button type="button" disabled={!value.trim() || value === current} onClick={() => save(p, interval, value.trim())} className="h-9 rounded-full bg-primary px-4 text-xs font-semibold text-white disabled:opacity-40">Save</button>
                {current && <button type="button" onClick={() => remove(p, interval)} className="h-9 rounded-full border border-sand px-4 text-xs font-semibold">Remove</button>}
              </div>
            )
          })}
        </Panel>
      ))}
    </div>
  )
}

export default function Owner() {
  const auth = useAuth()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const cur = TABS.some((t) => t[0] === params.get('tab')) ? params.get('tab') : 'overview'
  const onLogout = async () => { await logout(); navigate('/login', { replace: true }) }
  useEffect(() => { document.title = 'Owner panel · AuthorsARC' }, [])
  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-20 border-b border-sand bg-paper/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-4 px-4 sm:px-6">
          <Link to="/"><img src={LOGO} alt="AuthorsARC" className="h-7 w-auto" /></Link>
          <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">Owner</span>
          <nav className="ml-4 hidden gap-1 md:flex">
            {TABS.map(([id, Icon, label]) => (
              <button key={id} type="button" onClick={() => setParams(id === 'overview' ? {} : { tab: id })} className={cn('inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-medium', cur === id ? 'bg-white shadow-sm ring-1 ring-sand' : 'text-muted-foreground hover:text-ink')}><Icon className="size-4" />{label}</button>
            ))}
          </nav>
          <span className="ml-auto hidden text-sm text-muted-foreground sm:block">{auth?.user?.email}</span>
          <button type="button" onClick={onLogout} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-sand px-3 text-sm"><LogOut className="size-4" />Sign out</button>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-4 pb-2 md:hidden">
          {TABS.map(([id, Icon, label]) => (
            <button key={id} type="button" onClick={() => setParams(id === 'overview' ? {} : { tab: id })} className={cn('inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-medium', cur === id ? 'bg-white ring-1 ring-sand' : 'text-muted-foreground')}><Icon className="size-3.5" />{label}</button>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6">
        <h1 className="mb-6 font-serif text-3xl sm:text-4xl">{TABS.find((t) => t[0] === cur)[2]}</h1>
        {cur === 'overview' && <Overview />}
        {cur === 'authors' && <Authors />}
        {cur === 'plans' && <PlanLinks />}
      </main>
    </div>
  )
}
