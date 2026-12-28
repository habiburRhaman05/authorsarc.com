'use client'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Search, Users } from 'lucide-react'
import { Avatar, Badge, Btn, Card, EmptyState, ErrorNote, PageHeader, Select, Skeleton, TextInput } from '@/components/dashboard/kit'
import { Link, useSearchParams } from '@/lib/router'
import { fetchAuthors } from '../api'
import { dateOnly, statusLabel, StatusBadge, TierBadge } from '../components/status'
import { ADMIN_HOME } from '../nav'
import { useLoad } from '../useLoad'

const FILTERS = ['pending_checkout', 'trial', 'active', 'content_ready', 'error', 'cancelled']

export default function AuthorsPage() {
  const [params, setParams] = useSearchParams()
  const status = params.get('status') || ''
  const page = Math.max(1, Number(params.get('page')) || 1)
  const q = params.get('q') || ''
  const [typed, setTyped] = useState(q)
  const go = (next) => setParams(Object.fromEntries(Object.entries({ q, status, page, ...next }).filter(([k, v]) => v && !(k === 'page' && v === 1))), { replace: true })
  // The address follows the search box shortly after typing stops, so a search can be shared or reopened.
  useEffect(() => {
    if (typed.trim() === q) return undefined
    const id = setTimeout(() => go({ q: typed.trim(), page: 1 }), 300)
    return () => clearTimeout(id)
  }, [typed]) // eslint-disable-line react-hooks/exhaustive-deps
  const { data, error, reload } = useLoad(() => fetchAuthors({ q, status, page }), [q, status, page])
  const pages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1

  return (
    <>
      <PageHeader title="Authors" desc={data ? `${data.total} ${data.total === 1 ? 'author' : 'authors'}${q || status ? ' match' : ''}` : 'Everyone who signed up.'} />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1 sm:max-w-md">
          <span className="sr-only">Search authors</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <TextInput type="search" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Name, email or book" className="pl-10" />
        </label>
        <Select aria-label="Filter" value={status} onChange={(e) => go({ status: e.target.value, page: 1 })} className="sm:w-56">
          <option value="">All authors</option>
          {FILTERS.map((key) => <option key={key} value={key}>{statusLabel(key)}</option>)}
        </Select>
      </div>
      {error && <div className="mb-4"><ErrorNote onRetry={reload}>{error}</ErrorNote></div>}
      <Card className="overflow-hidden">
        {!data && !error && <div className="space-y-3 p-5">{[0, 1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-12" />)}</div>}
        {data?.authors.length === 0 && <EmptyState icon={Users} title="No authors found">{q || status ? 'Try another search or filter.' : 'New sign-ups will show here.'}</EmptyState>}
        {data?.authors.length > 0 && (
          <ul className="divide-y divide-sand/70">
            <li className="hidden grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_150px_110px_110px_110px] gap-4 bg-[#FBF8F2] px-6 py-2.5 text-xs font-semibold text-muted-foreground lg:grid" aria-hidden="true">
              <span>Author</span><span>Book</span><span>Website</span><span>Billing</span><span>Plan</span><span>Signed up</span>
            </li>
            {data.authors.map((a) => (
              <li key={a.email}>
                <Link to={`${ADMIN_HOME}/authors/${encodeURIComponent(a.email)}`} className="grid grid-cols-1 items-center gap-x-4 gap-y-3 px-4 py-3.5 text-sm hover:bg-paper sm:px-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_150px_110px_110px_110px]">
                  <span className="flex min-w-0 items-center gap-3">
                    <Avatar name={a.name || a.email} />
                    <span className="min-w-0"><span className="block truncate font-semibold text-ink">{a.name || a.email}</span><span className="block truncate text-[13px] text-muted-foreground">{a.email}</span></span>
                  </span>
                  <span className="hidden truncate text-ink/80 lg:block">{a.title || '-'}</span>
                  <span className="flex flex-wrap items-center gap-1.5 lg:contents">
                    <span><StatusBadge value={a.status} /></span>
                    <span className="flex flex-wrap gap-1.5"><StatusBadge value={a.billingStatus} />{a.locked && <Badge tone="red">Locked</Badge>}{!a.locked && a.adminManaged && <Badge>By hand</Badge>}</span>
                    <span><TierBadge tier={a.tier} /></span>
                  </span>
                  <span className="hidden text-[13px] text-muted-foreground lg:block">{dateOnly(a.createdAt)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {pages > 1 && (
          <div className="flex items-center justify-end gap-3 border-t border-sand px-4 py-3 text-sm sm:px-6">
            <span className="text-muted-foreground">Page {page} of {pages}</span>
            <Btn size="icon" icon={ChevronLeft} aria-label="Previous page" disabled={page <= 1} onClick={() => go({ page: page - 1 })} />
            <Btn size="icon" icon={ChevronRight} aria-label="Next page" disabled={page >= pages} onClick={() => go({ page: page + 1 })} />
          </div>
        )}
      </Card>
    </>
  )
}
