import { useMemo, useState } from 'react'
import { ArrowUpDown, Check, Download, Mail, Search, UserPlus, Users, X } from 'lucide-react'
import { toast } from 'sonner'
import { fans as ALL } from '@/data'
import { cn } from '@/lib/utils'
import { Panel, initials } from './parts'

const SEG = {
  VIP: 'bg-amber-50 text-amber-700 ring-amber-200',
  'ARC team': 'bg-violet-50 text-violet-700 ring-violet-200',
  Reader: 'bg-sky-50 text-sky-700 ring-sky-200',
}
const AVATAR = ['from-primary to-gold', 'from-forest to-primary', 'from-rustdeep to-gold', 'from-ink to-forest']

const toCsv = (rows) =>
  'Name,Email,Source,Joined,Segment\n' + rows.map((f) => f.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(',')).join('\n')

const download = (rows, name = 'fan-list.csv') => {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([toCsv(rows)], { type: 'text/csv' }))
  a.download = name
  a.click()
  URL.revokeObjectURL(a.href)
}

export default function Fans({ query, setQuery }) {
  const [seg, setSeg] = useState('All')
  const [sort, setSort] = useState({ key: 'joined', dir: 'desc' })
  const [sel, setSel] = useState(new Set())

  const counts = useMemo(() => ALL.reduce((c, f) => ({ ...c, [f[4]]: (c[f[4]] || 0) + 1 }), {}), [])
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    const r = ALL.filter((f) => (seg === 'All' || f[4] === seg) && (!q || (f[0] + ' ' + f[1] + ' ' + f[2]).toLowerCase().includes(q)))
    // sample data is stored newest-first, so list order doubles as "joined" order
    const out = sort.key === 'name' ? [...r].sort((a, b) => a[0].localeCompare(b[0])) : [...r].sort((a, b) => ALL.indexOf(a) - ALL.indexOf(b))
    const flip = (sort.key === 'name' && sort.dir === 'desc') || (sort.key === 'joined' && sort.dir === 'asc')
    return flip ? out.reverse() : out
  }, [query, seg, sort])

  const allOn = rows.length > 0 && rows.every((r) => sel.has(r[1]))
  const toggleAll = () => setSel(allOn ? new Set() : new Set(rows.map((r) => r[1])))
  const toggle = (id) => setSel((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })
  const sortBy = (key) => setSort((s) => ({ key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc' }))

  const exportRows = (subset) => {
    download(subset)
    toast.success(`Exported ${subset.length} ${subset.length === 1 ? 'fan' : 'fans'}`, { description: 'Your CSV file has downloaded.' })
  }

  return (
    <div className="space-y-5">
      {/* summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[[Users, 'Total fans', '3,482', 'Across all signup forms'], [UserPlus, 'New this month', '+124', 'Up 12% on last month'], [Mail, 'Avg. open rate', '58%', 'Last 3 campaigns']].map(([Icon, l, v, s]) => (
          <Panel key={l} className="flex items-center gap-4 p-5">
            <span className="grid size-11 place-items-center rounded-2xl bg-accent text-primary"><Icon className="size-5" /></span>
            <div><p className="text-xs text-muted-foreground">{l}</p><p className="font-serif text-2xl leading-tight">{v}</p><p className="text-[11px] text-muted-foreground">{s}</p></div>
          </Panel>
        ))}
      </div>

      <Panel className="overflow-hidden">
        {/* toolbar */}
        <div className="flex flex-col gap-3 border-b border-sand p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by segment">
            {['All', 'VIP', 'Reader', 'ARC team'].map((s) => (
              <button key={s} type="button" aria-pressed={seg === s} onClick={() => setSeg(s)} className={cn('inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition', seg === s ? 'bg-ink text-white shadow' : 'bg-paper text-muted-foreground hover:text-ink')}>
                {s}<span className={cn('rounded-full px-1.5 text-[10px] tabular-nums', seg === s ? 'bg-white/15' : 'bg-white')}>{s === 'All' ? ALL.length : counts[s] || 0}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex h-10 min-w-[220px] flex-1 items-center gap-2 rounded-full border border-sand bg-paper px-4 text-sm transition focus-within:border-primary focus-within:bg-white focus-within:ring-4 focus-within:ring-primary/10">
              <Search className="size-4 text-muted-foreground" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, email or source" className="w-full border-0 bg-transparent p-0 text-sm focus:ring-0" aria-label="Search fans" />
              {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="text-muted-foreground hover:text-ink"><X className="size-3.5" /></button>}
            </label>
            <button type="button" onClick={() => exportRows(rows)} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-semibold text-white shadow-[0_8px_20px_-10px_rgba(210,80,69,.8)] transition hover:-translate-y-0.5"><Download className="size-4" />Export CSV</button>
          </div>
        </div>

        {/* bulk bar */}
        {sel.size > 0 && (
          <div className="flex items-center justify-between gap-3 border-b border-sand bg-accent/60 px-4 py-2.5 text-sm animate-in fade-in slide-in-from-top-1 duration-200">
            <span className="font-semibold text-rustdeep">{sel.size} selected</span>
            <div className="flex gap-2">
              <button type="button" onClick={() => exportRows(ALL.filter((f) => sel.has(f[1])))} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold shadow-sm hover:shadow">Export selected</button>
              <button type="button" onClick={() => setSel(new Set())} className="rounded-full px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:text-ink">Clear</button>
            </div>
          </div>
        )}

        {/* table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-paper/70 text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="w-12 px-4 py-3"><button type="button" role="checkbox" aria-checked={allOn} aria-label="Select all" onClick={toggleAll} className={cn('grid size-5 place-items-center rounded-md border transition', allOn ? 'border-primary bg-primary text-white' : 'border-input bg-white')}>{allOn && <Check className="size-3.5" strokeWidth={3} />}</button></th>
                <th className="px-4 py-3 text-left"><button type="button" onClick={() => sortBy('name')} className="inline-flex items-center gap-1 hover:text-ink">Fan <ArrowUpDown className="size-3" /></button></th>
                <th className="px-4 py-3 text-left">Source</th>
                <th className="px-4 py-3 text-left"><button type="button" onClick={() => sortBy('joined')} className="inline-flex items-center gap-1 hover:text-ink">Joined <ArrowUpDown className="size-3" /></button></th>
                <th className="px-4 py-3 text-left">Segment</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((f, i) => {
                const on = sel.has(f[1])
                return (
                  <tr key={f[1]} className={cn('border-t border-sand transition-colors', on ? 'bg-accent/40' : 'hover:bg-paper/70')}>
                    <td className="px-4 py-3"><button type="button" role="checkbox" aria-checked={on} aria-label={`Select ${f[0]}`} onClick={() => toggle(f[1])} className={cn('grid size-5 place-items-center rounded-md border transition', on ? 'border-primary bg-primary text-white' : 'border-input bg-white')}>{on && <Check className="size-3.5" strokeWidth={3} />}</button></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className={cn('grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br text-[11px] font-bold text-white', AVATAR[ALL.indexOf(f) % 4])}>{initials(f[0])}</span>
                        <div className="min-w-0"><b className="block truncate font-semibold">{f[0]}</b><span className="block truncate text-xs text-muted-foreground">{f[1]}</span></div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{f[2]}</td>
                    <td className="px-4 py-3 tabular-nums text-muted-foreground">{f[3]}</td>
                    <td className="px-4 py-3"><span className={cn('rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset', SEG[f[4]])}>{f[4]}</span></td>
                  </tr>
                )
              })}
              {!rows.length && (
                <tr><td colSpan="5" className="px-4 py-16 text-center">
                  <Search className="mx-auto size-8 text-muted-foreground/50" />
                  <p className="mt-3 font-semibold">No fans match “{query || seg}”</p>
                  <button type="button" onClick={() => { setQuery(''); setSeg('All') }} className="mt-2 text-sm font-semibold text-primary hover:underline">Clear filters</button>
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-sand px-4 py-3 text-xs text-muted-foreground">
          <span>Showing {rows.length} of {ALL.length} sample fans</span>
          <span>You own this list. Export it any time.</span>
        </div>
      </Panel>
    </div>
  )
}
