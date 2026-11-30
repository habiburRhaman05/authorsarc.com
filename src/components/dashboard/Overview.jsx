import { useMemo, useState } from 'react'
import { ArrowUpRight, Copy, Eye, Mail, MessageSquare, ShoppingCart, Sparkles, TrendingUp, UserPlus, Users } from 'lucide-react'
import { toast } from 'sonner'
import { D, dashBooks, fans } from '@/data'
import { cn } from '@/lib/utils'
import { CountUp, Panel, PanelHead, Sparkline } from './parts'

/* ---------------- sample series (deterministic, demo only) ---------------- */
const makeSeries = (n, seed) =>
  Array.from({ length: n }, (_, i) => {
    const trend = 420 + (i / n) * 260
    const wave = Math.sin((i + seed) * 0.9) * 60 + Math.sin((i + seed) * 0.31) * 45
    const weekend = (i + seed) % 7 === 5 || (i + seed) % 7 === 6 ? 70 : 0
    return Math.round(trend + wave + weekend)
  })
const RANGES = { '7d': { n: 7, label: 'Last 7 days' }, '30d': { n: 30, label: 'Last 30 days' }, '90d': { n: 90, label: 'Last 90 days' } }

const KPIS = [
  { icon: Users, label: 'Fans on list', val: 3482, delta: 12, spark: makeSeries(12, 2) },
  { icon: Eye, label: 'Site visits', val: 18240, delta: 24, spark: makeSeries(12, 5) },
  { icon: ShoppingCart, label: 'Buy clicks', val: 1126, delta: 9, spark: makeSeries(12, 9) },
  { icon: Mail, label: 'Avg. open rate', val: 58, delta: 4, suf: '%', spark: makeSeries(12, 13) },
]

const ACTIVITY = [
  [UserPlus, 'Olivia B.', 'joined your reader list', '2 min ago'],
  [ShoppingCart, 'Amazon click', 'on Carry On', '14 min ago'],
  [MessageSquare, 'Ava M.', 'posted in Community', '1 hr ago'],
  [Mail, 'Campaign', 'delivered to 3,482 fans', 'Yesterday'],
]

const BOOK_CLICKS = [612, 298, 216]

function VisitorsChart() {
  const [range, setRange] = useState('30d')
  const [hover, setHover] = useState(null)
  const data = useMemo(() => makeSeries(RANGES[range].n, 3), [range])
  const max = Math.max(...data) * 1.08, min = Math.min(...data) * 0.85
  const W = 600, H = 220
  const pts = data.map((v, i) => [(i / (data.length - 1)) * W, H - 14 - ((v - min) / (max - min)) * (H - 40)])
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
  const total = data.reduce((a, b) => a + b, 0)
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const i = Math.round(((e.clientX - r.left) / r.width) * (data.length - 1))
    setHover(Math.max(0, Math.min(data.length - 1, i)))
  }
  const h = hover !== null ? pts[hover] : null
  const dayLabel = (i) => {
    const d = new Date(); d.setDate(d.getDate() - (data.length - 1 - i))
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  }

  return (
    <Panel className="p-5 sm:p-6">
      <PanelHead
        title="Site visitors"
        desc={RANGES[range].label}
        action={
          <div className="inline-flex rounded-full border border-sand bg-paper p-1" role="group" aria-label="Date range">
            {Object.keys(RANGES).map((k) => (
              <button key={k} type="button" aria-pressed={range === k} onClick={() => { setRange(k); setHover(null) }} className={cn('rounded-full px-3 py-1 text-xs font-semibold transition', range === k ? 'bg-ink text-white shadow' : 'text-muted-foreground hover:text-ink')}>{k}</button>
            ))}
          </div>
        }
      />
      <div className="mt-4 flex items-end gap-3">
        <span className="font-serif text-4xl tabular-nums"><CountUp key={range} to={total} /></span>
        <span className="mb-1.5 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700"><TrendingUp className="size-3.5" />24%</span>
      </div>
      <div className="relative mt-4 select-none" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-56 w-full overflow-visible" aria-label="Visitors chart">
          <defs><linearGradient id="vgrad" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#D25045" stopOpacity=".28" /><stop offset="1" stopColor="#D25045" stopOpacity="0" /></linearGradient></defs>
          {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="#ECE7DC" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />)}
          <path key={`a-${range}`} d={`${line} L${W} ${H} L0 ${H}Z`} fill="url(#vgrad)" className="animate-in fade-in duration-700" />
          <path key={`l-${range}`} d={line} fill="none" stroke="#D25045" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" pathLength="1" className="dash-line" />
          {h && <line x1={h[0]} x2={h[0]} y1="0" y2={H} stroke="#0B1426" strokeOpacity=".15" vectorEffect="non-scaling-stroke" />}
        </svg>
        {h && (
          <>
            <span className="pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-primary shadow" style={{ left: `${(h[0] / W) * 100}%`, top: `${(h[1] / H) * 100}%` }} />
            <div className="pointer-events-none absolute -translate-x-1/2 -translate-y-[130%] whitespace-nowrap rounded-xl bg-ink px-3 py-2 text-xs text-white shadow-xl" style={{ left: `${Math.min(Math.max((h[0] / W) * 100, 8), 92)}%`, top: `${(h[1] / H) * 100}%` }}>
              <span className="block text-white/60">{dayLabel(hover)}</span>
              <b className="text-sm">{data[hover].toLocaleString()}</b> visitors
            </div>
          </>
        )}
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-muted-foreground"><span>{dayLabel(0)}</span><span>{dayLabel(Math.floor((data.length - 1) / 2))}</span><span>Today</span></div>
    </Panel>
  )
}

export default function Overview({ siteName, goTo, domain }) {
  const sources = useMemo(() => {
    const c = {}
    fans.forEach((f) => { c[f[2]] = (c[f[2]] || 0) + 1 })
    return Object.entries(c).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, Math.round((v / fans.length) * 100)])
  }, [])
  const copyLink = async () => {
    if (!domain) {
      toast('No domain connected yet', { description: 'Add your own domain in Settings to get a shareable link.', action: { label: 'Open settings', onClick: () => goTo('settings') } })
      return
    }
    try { await navigator.clipboard.writeText(`https://${domain}`) } catch { /* ignore */ }
    toast.success('Link copied', { description: `${domain} is on your clipboard.` })
  }

  return (
    <div className="space-y-5">
      {/* welcome banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-forest via-ink to-ink p-6 text-white shadow-[0_30px_70px_-40px_rgba(11,20,38,.9)] sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full bg-primary/30 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 size-60 rounded-full bg-gold/15 blur-[80px]" />
        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[.16em] text-gold"><span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />{siteName || 'Your site'} is live</span>
            <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">Your readers are growing. <span className="text-gold">+124 fans</span> this month.</h2>
            <p className="mt-2 text-sm text-white/65">Keep the momentum going: share your site, or send your list a quick update.</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button type="button" onClick={copyLink} className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:shadow-lg"><Copy className="size-4" />Copy site link</button>
            <button type="button" onClick={() => goTo('fans')} className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white transition hover:bg-white/10">View fans <ArrowUpRight className="size-4" /></button>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {KPIS.map(({ icon: Icon, label, val, delta, suf, spark }, i) => (
          <Panel key={label} className="group p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(11,20,38,.35)] animate-in fade-in slide-in-from-bottom-2" style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'both' }}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">{label}</span>
              <span className="grid size-9 place-items-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-white"><Icon className="size-4" /></span>
            </div>
            <div className="mt-3 font-serif text-3xl tabular-nums"><CountUp to={val} />{suf}</div>
            <div className="mt-1 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600"><TrendingUp className="size-3.5" />{delta}%<span className="font-normal text-muted-foreground">vs last month</span></span>
            </div>
            <Sparkline data={spark} className="mt-3" />
          </Panel>
        ))}
      </div>

      {/* chart + activity */}
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2"><VisitorsChart /></div>
        <Panel className="p-5 sm:p-6">
          <PanelHead title="Recent activity" desc="What your readers did lately" />
          <ul className="mt-5 space-y-1">
            {ACTIVITY.map(([Icon, who, what, when]) => (
              <li key={what} className="flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-paper">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent text-primary"><Icon className="size-4" /></span>
                <div className="min-w-0 text-sm">
                  <p className="leading-snug"><b className="font-semibold">{who}</b> <span className="text-muted-foreground">{what}</span></p>
                  <p className="mt-0.5 text-xs text-muted-foreground/80">{when}</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {/* sources + top books */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel className="p-5 sm:p-6">
          <PanelHead title="Where new fans come from" desc="Signup source, this month" />
          <ul className="mt-5 space-y-4">
            {sources.map(([name, pct], i) => (
              <li key={name}>
                <div className="mb-1.5 flex justify-between text-sm"><span>{name}</span><b className="tabular-nums">{pct}%</b></div>
                <div className="h-2 overflow-hidden rounded-full bg-sand"><div className="h-full rounded-full bg-gradient-to-r from-primary to-gold transition-all duration-1000 ease-out animate-in slide-in-from-left" style={{ width: `${pct}%`, animationDelay: `${i * 80}ms` }} /></div>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel className="p-5 sm:p-6">
          <PanelHead title="Top books" desc="Buy-button clicks this month" action={<button type="button" onClick={() => goTo('books')} className="text-xs font-semibold text-primary hover:underline">All books</button>} />
          <ul className="mt-4 divide-y divide-sand">
            {dashBooks.filter((b) => b[2] === 'Published').map((b, i) => (
              <li key={b[0]} className="flex items-center gap-4 py-3">
                <span className="w-4 text-sm font-bold text-muted-foreground">{i + 1}</span>
                <img src={D[b[4]].img} alt="" className="h-14 w-10 rounded-md object-cover shadow-md" />
                <div className="min-w-0 flex-1"><p className="truncate font-serif text-lg leading-tight">{b[0]}</p><p className="truncate text-xs text-muted-foreground">{b[1]}</p></div>
                <div className="text-right"><b className="tabular-nums"><CountUp to={BOOK_CLICKS[i]} /></b><p className="text-[11px] text-muted-foreground">clicks</p></div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <p className="flex items-center justify-center gap-1.5 pt-2 text-xs text-muted-foreground"><Sparkles className="size-3.5 text-primary" />All numbers on this page are sample data for the demo.</p>
    </div>
  )
}
