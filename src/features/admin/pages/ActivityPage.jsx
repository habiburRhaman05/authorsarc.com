'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { History } from 'lucide-react'
import { PageSkeleton } from '@/components/dashboard/DashboardShell'
import { Btn, Card, EmptyState, ErrorNote, PageHeader } from '@/components/dashboard/kit'
import { cn } from '@/lib/utils'
import { fetchActivity } from '../api'
import { ActivityList, AREAS } from '../components/activity'
import { useLoad } from '../useLoad'
import { useSite } from '../useSite'

function dayOf(iso) {
  const day = new Date(iso)
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  if (day.toDateString() === new Date().toDateString()) return 'Today'
  if (day.toDateString() === yesterday.toDateString()) return 'Yesterday'
  return day.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', ...(day.getFullYear() !== new Date().getFullYear() ? { year: 'numeric' } : {}) })
}

/** Who did what, newest first. Everyone sees the areas their role may work in. */
export default function ActivityPage() {
  const [area, setArea] = useState('')
  const { data, error, reload } = useLoad(() => fetchActivity({ area }), [area])
  const [older, setOlder] = useState({ items: [], hasMore: null })
  const [busy, setBusy] = useState(false)
  const { nameOf } = useSite()
  useEffect(() => { setOlder({ items: [], hasMore: null }) }, [data])
  if (error && !data) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  if (!data) return <PageSkeleton />

  const items = [...data.activity, ...older.items]
  const days = Map.groupBy ? [...Map.groupBy(items, (item) => dayOf(item.at))] : [...items.reduce((map, item) => map.set(dayOf(item.at), [...(map.get(dayOf(item.at)) ?? []), item]), new Map())]
  const more = async () => {
    setBusy(true)
    try {
      const next = await fetchActivity({ area, before: items.at(-1).id })
      setOlder({ items: [...older.items, ...next.activity], hasMore: next.hasMore })
    } catch (e) { toast.error(e.message) } finally { setBusy(false) }
  }
  return (
    <>
      <PageHeader title="Activity" desc="What your team changed, newest first." />
      {data.areas.length > 1 && (
        <div role="group" aria-label="Show" className="mb-5 flex w-fit max-w-full overflow-x-auto rounded-full bg-[#F1EBDF] p-1 [scrollbar-width:none]">
          {['', ...data.areas].map((key) => (
            <button key={key} type="button" aria-pressed={area === key} onClick={() => setArea(key)}
              className={cn('shrink-0 rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20', area === key ? 'bg-white text-ink shadow-sm' : 'text-ink/60 hover:text-ink')}>{key ? AREAS[key][0] : 'All'}</button>
          ))}
        </div>
      )}
      {items.length === 0
        ? <Card><EmptyState icon={History} title="Nothing yet">Published pages, new files and other changes appear here.</EmptyState></Card>
        : (
          <div className="space-y-6">
            {days.map(([day, list]) => (
              <section key={day}>
                <h2 className="mb-2 text-[13px] font-semibold text-muted-foreground">{day}</h2>
                <Card className="py-1.5"><ActivityList items={list} nameOf={nameOf} clock /></Card>
              </section>
            ))}
          </div>
        )}
      {(older.hasMore ?? data.hasMore) && <div className="mt-6 text-center"><Btn loading={busy} onClick={more}>Show older</Btn></div>}
    </>
  )
}
