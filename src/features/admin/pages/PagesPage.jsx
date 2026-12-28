'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { ChevronRight, ExternalLink, EyeOff, FilePlus2, Plus, Trash2 } from 'lucide-react'
import { PageSkeleton } from '@/components/dashboard/DashboardShell'
import { ago, Badge, Btn, EmptyState, ErrorNote, PageHeader, Section, useConfirm } from '@/components/dashboard/kit'
import { SITE_PAGES } from '@/content/pages'
import { Link } from '@/lib/router'
import { refreshWebsite, restorePage, takePageOffline, trashPage } from '../api'
import MoreMenu from '../components/MoreMenu'
import { ADMIN_HOME } from '../nav'
import { useSiteList } from '../useSite'
import NewPageDialog from './NewPageDialog'

/** Every page of the website: the ones it was built with, and the ones the team made. */
export default function PagesPage() {
  const { data: site, error, reload } = useSiteList()
  const [creating, setCreating] = useState(false)
  const confirm = useConfirm()
  if (error && !site) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  if (!site) return <PageSkeleton />
  const stateOf = (key) => site.states.find((state) => state.key === key)

  const act = async (step, message, more) => {
    try {
      await step()
      refreshWebsite()
      toast.success(message, more)
    } catch (e) { toast.error(e.message) }
    reload()
  }
  const offline = async (page) => {
    if (!(await confirm({ title: `Take “${page.title}” offline?`, desc: 'Visitors can no longer open it. The page stays here as a draft, and you can publish it again.', confirmLabel: 'Take offline' }))) return
    act(() => takePageOffline(page.id), 'The page is offline')
  }
  const remove = async (page) => {
    if (page.liveSlug && !(await confirm({ title: `Move “${page.title}” to the trash?`, desc: 'Visitors can no longer open it. You can bring it back within 30 days.', confirmLabel: 'Move to trash', tone: 'danger' }))) return
    act(() => trashPage(page.id), 'Moved to the trash', { duration: 8000, action: { label: 'Undo', onClick: () => act(() => restorePage(page.id), 'The page is back') } })
  }

  return (
    <>
      <PageHeader title="Pages" desc="Change the words, pictures and order of any page, or make a new one." actions={<Btn variant="primary" icon={Plus} onClick={() => setCreating(true)}>New page</Btn>} />
      <div className="space-y-6">
        <Section title="Your website" bodyClass="p-0 sm:p-0">
          <ul className="divide-y divide-sand/70">
            {Object.entries(SITE_PAGES).map(([key, page]) => <Row key={key} id={key} title={page.title} path={page.path} live={page.path} state={stateOf(key)} />)}
          </ul>
        </Section>
        <Section title="Pages you made" bodyClass="p-0 sm:p-0">
          {site.pages.length === 0
            ? <EmptyState icon={FilePlus2} title="No pages of your own yet" className="py-10" action={<Btn icon={Plus} onClick={() => setCreating(true)}>New page</Btn>}>For Terms of Service, a special offer or anything else.</EmptyState>
            : (
              <ul className="divide-y divide-sand/70">
                {site.pages.map((page) => (
                  <Row key={page.id} id={page.id} title={page.title} path={`/${page.slug}`} live={page.liveSlug && `/${page.liveSlug}`} state={stateOf(page.id)} own inMenu={page.inMenu} menu={(
                    <MoreMenu label={`More for “${page.title}”`} items={[
                      page.liveSlug && { label: 'Take offline', icon: EyeOff, onSelect: () => offline(page) },
                      { label: 'Move to trash', icon: Trash2, danger: true, onSelect: () => remove(page) },
                    ]} />
                  )} />
                ))}
              </ul>
            )}
        </Section>
      </div>
      {creating && <NewPageDialog onClose={() => setCreating(false)} />}
    </>
  )
}

function Row({ id, title, path, live, state, own, inMenu, menu }) {
  const note = state?.hasDraft ? `Saved ${ago(state.updatedAt)} by ${state.updatedBy}` : state?.publishedAt ? `Published ${ago(state.publishedAt)} by ${state.publishedBy}` : 'As the website was built'
  return (
    <li className="flex items-center gap-1 pr-2 sm:pr-4">
      <Link to={`${ADMIN_HOME}/content/${id}`} className="group flex min-w-0 flex-1 items-center gap-3 rounded-xl px-5 py-3.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-primary/20 sm:px-6">
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <b className="min-w-0 truncate text-sm font-semibold text-ink group-hover:underline">{title}</b>
            {own && (live ? <Badge tone="green">Live</Badge> : <Badge>Not published</Badge>)}
            {state?.hasDraft && (live || !own) && <Badge tone="gold">Unpublished changes</Badge>}
            {inMenu && <Badge tone="blue">In the menu</Badge>}
          </span>
          <span className="mt-0.5 block truncate text-[13px] text-muted-foreground">{path}<span className="hidden sm:inline"> · {note}</span></span>
        </span>
        <ChevronRight className="size-4 shrink-0 text-ink/30 transition-transform group-hover:translate-x-0.5" />
      </Link>
      {live && <a href={live} target="_blank" rel="noopener" aria-label={`Open “${title}” on the website`} title="Open on the website" className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-ink/[.04] hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"><ExternalLink className="size-4" /></a>}
      {own && menu}
    </li>
  )
}
