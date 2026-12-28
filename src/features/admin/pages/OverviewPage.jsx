'use client'

import { ArrowRight, CheckCircle2, ChevronRight, History, ImageUp, MessageSquarePlus, PencilLine } from 'lucide-react'
import { PageSkeleton } from '@/components/dashboard/DashboardShell'
import { ago, Card, EmptyState, ErrorNote, PageHeader, Section } from '@/components/dashboard/kit'
import { Link } from '@/lib/router'
import { cn } from '@/lib/utils'
import { useStaff } from '../AdminShell'
import { fetchActivity, fetchAttention, fetchSite, fetchStats } from '../api'
import { ActivityList } from '../components/activity'
import { eventLabel, StatusBadge } from '../components/status'
import { ADMIN_HOME } from '../nav'
import { useLoad } from '../useLoad'
import { nameIn } from '../useSite'

const authorUrl = (email) => `${ADMIN_HOME}/authors/${encodeURIComponent(email)}`
const listUrl = (status) => `${ADMIN_HOME}/authors${status ? `?status=${status}` : ''}`

/** Where each role starts: what waits for them, what happened, and the way to what they do most. */
export default function OverviewPage() {
  const { user, can } = useStaff()
  const seesAuthors = can('authors.view')
  const editsSite = can('content')
  const { data, error, reload } = useLoad(async () => {
    const [activity, site, stats, attention] = await Promise.all([fetchActivity(), editsSite ? fetchSite() : null, seesAuthors ? fetchStats() : null, seesAuthors ? fetchAttention() : null])
    return { activity: activity.activity.slice(0, 8), site, stats, attention }
  })
  if (error && !data) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  if (!data) return <PageSkeleton />
  const { activity, site, stats, attention } = data
  const nameOf = nameIn(site ?? { pages: [], trash: [] })
  const firstName = user.name?.trim().split(/\s+/)[0]

  return (
    <>
      <PageHeader title={firstName ? `Welcome, ${firstName}` : 'Overview'} desc={seesAuthors ? 'How AuthorsARC is doing today, and what needs you.' : 'What is waiting for you, and what changed lately.'} />
      {stats && <Numbers stats={stats} />}
      <div className={cn('grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]', stats && 'mt-6')}>
        <div className="min-w-0 space-y-6">
          {attention && <Attention attention={attention} />}
          {site && <Drafts states={site.states.filter((state) => state.hasDraft)} nameOf={nameOf} />}
          <Section title="Latest activity" bodyClass="p-0 py-1.5 sm:p-0 sm:py-1.5" action={activity.length > 0 && <Link to={`${ADMIN_HOME}/activity`} className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:underline">See all<ArrowRight className="size-3.5" /></Link>}>
            {activity.length === 0 ? <EmptyState icon={History} title="Nothing yet" className="py-10">What your team changes appears here.</EmptyState> : <ActivityList items={activity} nameOf={nameOf} />}
          </Section>
        </div>
        <div className="space-y-6">
          {editsSite && <Shortcuts />}
          {stats && <Breakdown title="Websites" counts={stats.byStatus} />}
          {stats && <Breakdown title="Billing" counts={stats.byBilling} extra={[['Locked dashboards', stats.locked], ['Authors with a login', stats.authorsWithLogin]]} />}
        </div>
      </div>
    </>
  )
}

function Numbers({ stats }) {
  const main = [
    ['Authors', stats.total, `${stats.newThisWeek} new this week`, ''],
    ['Paying', stats.byBilling.active, 'Active subscriptions', 'active'],
    ['In trial', stats.byBilling.trial, '14-day free trial', 'trial'],
    ['Build errors', stats.buildErrors, stats.buildErrors ? 'Needs a look' : 'All websites built', 'error'],
  ]
  return (
    <Card className="grid grid-cols-2 overflow-hidden lg:grid-cols-4">
      {main.map(([label, value, note, status], i) => (
        <Link key={label} to={listUrl(status)} className={`group border-sand p-5 transition-colors hover:bg-paper sm:p-6 ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className={`mt-1 font-serif text-4xl tabular-nums ${status === 'error' && value ? 'text-red-700' : 'text-ink'}`}>{value ?? 0}</p>
          <p className="mt-1 text-xs text-muted-foreground">{note}</p>
        </Link>
      ))}
    </Card>
  )
}

/** A list whose lines lead to where the work is. */
const Lines = ({ items }) => (
  <ul className="divide-y divide-sand/70">
    {items.map(({ key, to, title, text, at }) => (
      <li key={key}>
        <Link to={to} className="flex items-center gap-4 px-5 py-3.5 hover:bg-paper focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-primary/20 sm:px-6">
          <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-ink">{title}</span><span className="block truncate text-[13px] text-muted-foreground">{text}</span></span>
          <span className="shrink-0 text-xs text-muted-foreground">{ago(at)}</span>
          <ChevronRight className="size-4 shrink-0 text-ink/30" />
        </Link>
      </li>
    ))}
  </ul>
)

function Attention({ attention }) {
  const problems = [
    ...attention.failedAuthors.map((a) => ({ key: `a-${a.email}`, to: authorUrl(a.email), title: a.name || a.email, text: a.error || 'Website build failed', at: a.updatedAt })),
    ...attention.events.map((e, i) => ({ key: `e-${i}`, to: authorUrl(e.email), title: e.email, text: eventLabel(e.kind), at: e.createdAt })),
  ]
  return (
    <Section title="Needs attention" desc="Failed builds, and problems from the last 7 days." bodyClass="p-0 sm:p-0">
      {problems.length === 0 ? <EmptyState icon={CheckCircle2} title="Nothing to fix" className="py-10">Every build and sync from the last 7 days went through.</EmptyState> : <Lines items={problems} />}
    </Section>
  )
}

/** Changes that were saved but that no visitor sees yet. */
function Drafts({ states, nameOf }) {
  if (states.length === 0) return null
  return (
    <Section title="Waiting to be published" desc="Saved changes your visitors do not see yet." bodyClass="p-0 sm:p-0">
      <Lines items={states.map((state) => ({ key: state.key, to: `${ADMIN_HOME}/content/${state.key}`, title: nameOf(state.key), text: `Saved by ${state.updatedBy}`, at: state.updatedAt }))} />
    </Section>
  )
}

const SHORTCUTS = [['Edit the home page', '/content/home', PencilLine], ['Add a review or video', '/content/reviews', MessageSquarePlus], ['Upload pictures', '/media', ImageUp]]
const Shortcuts = () => (
  <Section title="Go straight to" bodyClass="p-2 sm:p-2">
    <ul>
      {SHORTCUTS.map(([label, to, Icon]) => (
        <li key={to}><Link to={ADMIN_HOME + to} className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-paper focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"><Icon className="size-4 text-primary" /><span className="flex-1">{label}</span><ChevronRight className="size-4 text-ink/30 transition-transform group-hover:translate-x-0.5" /></Link></li>
      ))}
    </ul>
  </Section>
)

function Breakdown({ title, counts, extra = [] }) {
  return (
    <Section title={title} bodyClass="py-2 sm:py-2">
      <ul className="divide-y divide-sand/70 text-sm">
        {Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([key, count]) => <li key={key} className="flex items-center justify-between py-2.5"><StatusBadge value={key} /><span className="font-semibold tabular-nums">{count}</span></li>)}
        {extra.map(([label, count]) => <li key={label} className="flex items-center justify-between py-2.5 text-muted-foreground"><span>{label}</span><span className="font-semibold tabular-nums text-ink">{count ?? 0}</span></li>)}
      </ul>
    </Section>
  )
}
