import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Loader2, Search } from 'lucide-react'
import { myFans } from '@/lib/api'
import { Panel, initials } from '../parts'

export default function LiveFans({ query, setQuery }) {
  const [page, setPage] = useState(1)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => { setPage(1) }, [query])
  useEffect(() => {
    let live = true
    const id = setTimeout(() => {
      setData(null)
      myFans(page, query).then((d) => live && setData(d)).catch((e) => live && setError(e.message))
    }, 300)
    return () => { live = false; clearTimeout(id) }
  }, [page, query])

  const pages = data ? Math.max(1, Math.ceil(data.total / 25)) : 1
  return (
    <Panel className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand p-4">
        <label className="flex h-10 w-full max-w-sm items-center gap-2 rounded-full border border-sand px-4 text-sm">
          <Search className="size-4 text-muted-foreground" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or email" className="w-full border-0 bg-transparent p-0 text-sm focus:ring-0" />
        </label>
        <p className="text-sm text-muted-foreground">{data ? `${data.total} fan${data.total === 1 ? '' : 's'}` : ''}</p>
      </div>
      {error && <p className="p-6 text-sm text-red-600">{error}</p>}
      {!data && !error && <div className="flex justify-center p-12"><Loader2 className="size-5 animate-spin text-muted-foreground" /></div>}
      {data && data.fans.length === 0 && <p className="p-10 text-center text-sm text-muted-foreground">No fans yet. They appear here when readers join from your website.</p>}
      {data && data.fans.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-paper text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Source</th><th className="px-4 py-3">Joined</th><th className="px-4 py-3">Tags</th></tr>
            </thead>
            <tbody className="divide-y divide-sand">
              {data.fans.map((f) => (
                <tr key={f.id}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="grid size-9 place-items-center rounded-full bg-accent text-xs font-bold text-rustdeep">{initials(f.name || f.email || '?')}</span>
                      <div><p className="font-semibold">{f.name || '—'}</p><p className="text-xs text-muted-foreground">{f.email}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{f.source || '—'}</td>
                  <td className="px-4 py-3 text-muted-foreground">{f.dateAdded ? new Date(f.dateAdded).toLocaleDateString() : '—'}</td>
                  <td className="px-4 py-3"><div className="flex flex-wrap gap-1">{f.tags.slice(0, 3).map((t) => <span key={t} className="rounded-full bg-secondary px-2 py-0.5 text-[11px]">{t}</span>)}</div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {data && pages > 1 && (
        <div className="flex items-center justify-end gap-2 border-t border-sand p-3 text-sm">
          <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)} className="grid size-8 place-items-center rounded-full border border-sand disabled:opacity-40" aria-label="Previous page"><ChevronLeft className="size-4" /></button>
          <span>{page} / {pages}</span>
          <button type="button" disabled={page >= pages} onClick={() => setPage(page + 1)} className="grid size-8 place-items-center rounded-full border border-sand disabled:opacity-40" aria-label="Next page"><ChevronRight className="size-4" /></button>
        </div>
      )}
    </Panel>
  )
}
