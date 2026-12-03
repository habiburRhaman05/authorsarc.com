import { ArrowUpRight, BookOpen, CreditCard, ExternalLink, Globe, Users } from 'lucide-react'
import { Panel, PanelHead } from '../parts'

const BILLING = { trial: 'Free trial', active: 'Active', cancelled: 'Cancelled', pending: 'Waiting for payment' }

function Stat({ icon: Icon, label, value, hint, onClick }) {
  return (
    <button type="button" onClick={onClick} className="group text-left">
      <Panel className="p-5 transition group-hover:-translate-y-0.5 group-hover:shadow-md">
        <span className="grid size-10 place-items-center rounded-xl bg-accent text-primary"><Icon className="size-5" /></span>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="mt-1 font-serif text-3xl">{value}</p>
        {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      </Panel>
    </button>
  )
}

export default function LiveOverview({ data, fansTotal, goTo }) {
  const { profile, billing, site, books } = data
  return (
    <div className="space-y-6">
      <Panel className="relative overflow-hidden bg-gradient-to-br from-ink to-forest p-7 text-white">
        <div className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full bg-primary/40 blur-3xl" />
        <p className="relative text-[11px] font-semibold uppercase tracking-[.2em] text-gold">Your author website</p>
        <h2 className="relative mt-3 font-serif text-3xl sm:text-4xl">
          {site.ready ? 'Your site is live.' : `Building your site · ${site.percent}%`}
        </h2>
        <div className="relative mt-5 flex flex-wrap gap-3">
          {site.previewUrl && (
            <a href={site.previewUrl} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink">
              View site <ExternalLink className="size-4" />
            </a>
          )}
          <button type="button" onClick={() => goTo('website')} className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold hover:bg-white/10">
            Edit website <ArrowUpRight className="size-4" />
          </button>
        </div>
      </Panel>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={Users} label="Fans" value={fansTotal ?? '—'} hint="Readers in your list" onClick={() => goTo('fans')} />
        <Stat icon={BookOpen} label="Books" value={books.length} hint={`${books.filter((b) => b.status === 'published').length} published`} onClick={() => goTo('books')} />
        <Stat icon={Globe} label="Website" value={site.ready ? 'Live' : 'Building'} hint={profile.style ? `${profile.style} style` : ''} onClick={() => goTo('website')} />
        <Stat icon={CreditCard} label="Plan" value={BILLING[billing.status] ?? billing.status} hint={billing.trialEndsAt && billing.status === 'trial' ? `Trial ends ${billing.trialEndsAt}` : ''} onClick={() => goTo('account')} />
      </div>

      <Panel className="p-6">
        <PanelHead title="Your books" desc="What readers see on your site" />
        <ul className="mt-4 divide-y divide-sand">
          {books.length === 0 && <li className="py-4 text-sm text-muted-foreground">No books yet.</li>}
          {books.map((b) => (
            <li key={b.id} className="flex items-center gap-4 py-3">
              {b.coverUrl ? <img src={b.coverUrl} alt="" className="h-14 w-10 rounded object-cover" /> : <span className="grid h-14 w-10 place-items-center rounded bg-sand"><BookOpen className="size-4 text-muted-foreground" /></span>}
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{b.title}</p>
                <p className="truncate text-xs text-muted-foreground">{b.subtitle || b.genre || ''}</p>
              </div>
              <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-semibold capitalize text-muted-foreground">{b.status}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
