'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { ChevronLeft, ChevronRight, Download, Gift, Search, Users } from 'lucide-react'
import { myFans, sendFreeBook } from '@/features/dashboard/api'
import { Avatar, Badge, Btn, Card, EmptyState, ErrorNote, PageHeader, Skeleton, ago } from '@/components/dashboard/kit'

const PER = 25
function sourceOf(f) {
  if (f.tags.includes('contact-form')) return ['Contact form', 'blue']
  if (f.tags.includes('fan-club') || f.tags.includes('website-form')) return ['Reader list', 'coral']
  return [f.source || 'Other', 'neutral']
}
const csvCell = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`

function FreeBook({ fan }) {
  const [busy, setBusy] = useState(false)
  const send = async () => {
    setBusy(true)
    try {
      const res = await sendFreeBook(fan.id)
      toast.success('Free book sent', { description: `A new download link and code went to ${res.sentTo}.` })
    } catch (e) {
      toast.error('Could not send the free book', { description: e.message })
    } finally { setBusy(false) }
  }
  return (
    <div className="flex items-center justify-end gap-2">
      {fan.downloads > 0 && <Badge tone="green">{fan.downloads}× downloaded</Badge>}
      <Btn size="sm" variant="ghost" icon={Gift} loading={busy} disabled={!fan.email} onClick={send} title="Email this fan a new download link and code">Send</Btn>
    </div>
  )
}

export default function FansPage({ onTotal, momentum = false }) {
  const [q, setQ] = useState('')
  const [page, setPage] = useState(1)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [exporting, setExporting] = useState(false)
  const [nonce, setNonce] = useState(0)

  useEffect(() => { setPage(1) }, [q])
  useEffect(() => {
    let live = true
    setLoading(true)
    const t = setTimeout(() => {
      myFans(page, q).then((d) => { if (!live) return; setData(d); setError(''); if (!q && page === 1) onTotal?.(d.total) })
        .catch((e) => live && setError(e.message)).finally(() => live && setLoading(false))
    }, q ? 300 : 0)
    return () => { live = false; clearTimeout(t) }
  }, [page, q, nonce, onTotal])

  const pages = data ? Math.max(1, Math.ceil(data.total / PER)) : 1

  const exportCsv = async () => {
    setExporting(true)
    const t = toast.loading('Preparing your list…')
    try {
      const all = []
      for (let p = 1; p <= 80; p += 1) {
        const d = await myFans(p, q)
        all.push(...d.fans)
        if (all.length >= d.total || d.fans.length === 0) break
      }
      const rows = [['Name', 'Email', 'Source', 'Joined', 'Tags'], ...all.map((f) => [f.name, f.email, sourceOf(f)[0], f.dateAdded ? new Date(f.dateAdded).toISOString().slice(0, 10) : '', f.tags.join('; ')])]
      const blob = new Blob([rows.map((r) => r.map(csvCell).join(',')).join('\n')], { type: 'text/csv;charset=utf-8' })
      const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `readers-${new Date().toISOString().slice(0, 10)}.csv` })
      a.click(); URL.revokeObjectURL(a.href)
      toast.success(`Downloaded ${all.length} reader${all.length === 1 ? '' : 's'}`, { id: t })
    } catch (e) {
      toast.error('Could not export the list', { id: t, description: e.message })
    } finally { setExporting(false) }
  }

  return (
    <>
      <PageHeader title="Fans" desc="Readers who joined your list or wrote to you from your website."
        actions={data?.total > 0 && <Btn icon={Download} loading={exporting} onClick={exportCsv}>Export CSV</Btn>} />
      {error && <ErrorNote onRetry={() => setNonce((n) => n + 1)}>{error}</ErrorNote>}
      {!error && (
        <Card className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand px-4 py-3 sm:px-5">
            <label className="flex h-10 w-full max-w-sm items-center gap-2 rounded-full bg-[#F6F1E8] px-4 focus-within:ring-2 focus-within:ring-primary/20">
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or email" className="w-full border-0 bg-transparent p-0 text-sm focus:ring-0" />
            </label>
            {data && <p className="text-sm text-muted-foreground"><b className="font-semibold text-ink tabular-nums">{data.total.toLocaleString()}</b> {q ? 'found' : data.total === 1 ? 'reader' : 'readers'}</p>}
          </div>
          {loading && !data && <div className="divide-y divide-sand">{[0, 1, 2, 3, 4].map((i) => <div key={i} className="flex items-center gap-3 px-5 py-4"><Skeleton className="size-10 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-3 w-40" /><Skeleton className="h-3 w-56" /></div></div>)}</div>}
          {data && data.fans.length === 0 && (
            q ? <p className="py-14 text-center text-sm text-muted-foreground">No reader matches “{q}”.</p>
              : <EmptyState icon={Users} title="Your reader list is empty">When someone joins from your website’s reader list or contact form, they appear here.</EmptyState>
          )}
          {data && data.fans.length > 0 && (
            <div className={loading ? 'opacity-60 transition-opacity' : 'transition-opacity'}>
              <table className="hidden w-full text-sm md:table">
                <thead><tr className="border-b border-sand text-left text-xs font-semibold text-muted-foreground"><th className="px-5 py-3 font-semibold">Reader</th><th className="px-5 py-3 font-semibold">Source</th><th className="px-5 py-3 font-semibold">Joined</th><th className="px-5 py-3 font-semibold">Tags</th>{momentum && <th className="px-5 py-3 text-right font-semibold">Free book</th>}</tr></thead>
                <tbody className="divide-y divide-sand/70">
                  {data.fans.map((f) => {
                    const [src, tone] = sourceOf(f)
                    return (
                      <tr key={f.id} className="transition hover:bg-[#FBF8F2]">
                        <td className="px-5 py-3.5"><div className="flex items-center gap-3"><Avatar name={f.name || f.email} /><div className="min-w-0"><p className="truncate font-semibold text-ink">{f.name || '—'}</p><p className="truncate text-xs text-muted-foreground">{f.email}</p></div></div></td>
                        <td className="px-5 py-3.5"><Badge tone={tone}>{src}</Badge></td>
                        <td className="px-5 py-3.5 text-muted-foreground" title={f.dateAdded ? new Date(f.dateAdded).toLocaleString() : ''}>{ago(f.dateAdded) || '—'}</td>
                        <td className="px-5 py-3.5"><div className="flex flex-wrap gap-1">{f.tags.filter((t) => !['fan-club', 'contact-form', 'website-form'].includes(t)).slice(0, 3).map((t) => <Badge key={t}>{t}</Badge>)}</div></td>
                        {momentum && <td className="px-5 py-3.5"><FreeBook fan={f} /></td>}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              <ul className="divide-y divide-sand/70 md:hidden">
                {data.fans.map((f) => {
                  const [src, tone] = sourceOf(f)
                  return (
                    <li key={f.id} className="flex items-center gap-3 px-4 py-3.5">
                      <Avatar name={f.name || f.email} />
                      <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{f.name || '—'}</p><p className="truncate text-xs text-muted-foreground">{f.email}</p></div>
                      <div className="flex flex-col items-end gap-1"><Badge tone={tone}>{src}</Badge><span className="text-[11px] text-muted-foreground">{ago(f.dateAdded)}</span>{momentum && f.downloads > 0 && <span className="text-[11px] font-semibold text-emerald-700">{f.downloads}× downloaded</span>}</div>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
          {data && pages > 1 && (
            <div className="flex items-center justify-between gap-3 border-t border-sand px-4 py-3 text-sm sm:px-5">
              <span className="text-muted-foreground">Page {page} of {pages}</span>
              <div className="flex gap-2">
                <Btn size="icon-sm" disabled={page <= 1 || loading} onClick={() => setPage(page - 1)} aria-label="Previous page"><ChevronLeft className="size-4" /></Btn>
                <Btn size="icon-sm" disabled={page >= pages || loading} onClick={() => setPage(page + 1)} aria-label="Next page"><ChevronRight className="size-4" /></Btn>
              </div>
            </div>
          )}
        </Card>
      )}
    </>
  )
}
