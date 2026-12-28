'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Film, FileText, Trash2 } from 'lucide-react'
import { PageSkeleton } from '@/components/dashboard/DashboardShell'
import { Btn, Card, EmptyState, ErrorNote, PageHeader, Section } from '@/components/dashboard/kit'
import { fetchMediaTrash, fetchSite, refreshWebsite, restoreMedia, restorePage } from '../api'
import { forgetSite } from '../useSite'
import { useLoad } from '../useLoad'

const DAYS = 30
const daysLeft = (iso) => Math.max(1, Math.ceil(DAYS - (Date.now() - new Date(iso).getTime()) / 86_400_000))
const leftLabel = (iso) => { const days = daysLeft(iso); return days === 1 ? 'Gone for good tomorrow' : `${days} days left` }

/** Pages and files that were removed in the last 30 days. */
export default function TrashPage() {
  const { data, error, reload } = useLoad(() => Promise.all([fetchSite(), fetchMediaTrash()]))
  if (error && !data) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  if (!data) return <PageSkeleton />
  const [{ trash: pages }, { media }] = data
  const back = async (step, message) => {
    try { await step(); forgetSite(); refreshWebsite(); toast.success(message) } catch (e) { toast.error(e.message) }
    await reload()
  }
  return (
    <>
      <PageHeader title="Trash" desc="What you removed stays here for 30 days. Then it is gone for good." />
      {pages.length + media.length === 0 && <Card><EmptyState icon={Trash2} title="The trash is empty">Removed pages, pictures and videos appear here.</EmptyState></Card>}
      <div className="space-y-6">
        {pages.length > 0 && (
          <Section title="Pages" bodyClass="p-0 sm:p-0">
            <ul className="divide-y divide-sand/70">
              {pages.map((page) => <Row key={page.id} picture={<FileText className="size-5" />} title={page.title} note={`/${page.slug} · removed by ${page.deletedBy}`} at={page.deletedAt}
                onBack={() => back(() => restorePage(page.id), page.liveSlug ? 'The page is back on your website' : 'The page is back')} />)}
            </ul>
          </Section>
        )}
        {media.length > 0 && (
          <Section title="Pictures and videos" bodyClass="p-0 sm:p-0">
            <ul className="divide-y divide-sand/70">
              {media.map((file) => <Row key={file.id} picture={file.kind === 'image' ? <img src={file.url} alt="" loading="lazy" className="size-full object-cover" /> : <Film className="size-5" />} title={file.name} note={file.kind === 'image' ? 'Picture' : 'Video'} at={file.deletedAt}
                onBack={() => back(() => restoreMedia(file.id), 'Back in your media')} />)}
            </ul>
          </Section>
        )}
      </div>
    </>
  )
}

function Row({ picture, title, note, at, onBack }) {
  const [busy, setBusy] = useState(false)
  const run = async () => { setBusy(true); await onBack(); setBusy(false) }
  return (
    <li className="flex items-center gap-3 px-5 py-3.5 sm:gap-4 sm:px-6">
      <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#F6F1E8] text-muted-foreground">{picture}</span>
      <span className="min-w-0 flex-1">
        <b className="block truncate text-sm font-semibold text-ink">{title}</b>
        <span className="block truncate text-[13px] text-muted-foreground">{leftLabel(at)}<span className="hidden sm:inline"> · {note}</span></span>
      </span>
      <Btn size="sm" loading={busy} onClick={run} aria-label={`Bring back ${title}`}>Bring back</Btn>
    </li>
  )
}
