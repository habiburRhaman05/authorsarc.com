import { useState } from 'react'
import { toast } from 'sonner'
import { ArrowLeft, Eye, History, PencilLine } from 'lucide-react'
import { ago, Btn, Card, PageHeader, Tip, useConfirm } from '@/components/dashboard/kit'
import { Link } from '@/lib/router'
import { createPreview } from '../api'
import { ADMIN_HOME } from '../nav'
import HistoryDrawer from './HistoryDrawer'

/* Save, look at it, publish: the same on every page of the admin area that changes the website. */

/** "just now", "yesterday" inside a sentence; dates keep their capital. */
const when = (iso) => ago(iso).replace(/^(Just|Yesterday)/, (word) => word.toLowerCase())

/** The steps with their messages. onProblem(where) shows the first field that needs attention, onProblem('') when all is fine. */
export function usePublishing(editor, onProblem) {
  const { page, doc, problems } = editor
  const confirm = useConfirm()

  /** Runs a step; a conflict with a colleague offers to load their version. */
  const attempt = async (step) => {
    try { return await step() } catch (e) {
      if (e.data?.code !== 'content_changed') { toast.error(e.message); return undefined }
      if (await confirm({ title: 'Someone else changed this page', desc: 'A colleague saved this page after you opened it. Load their version? What you typed since your last save will be lost.', confirmLabel: 'Load their version', cancelLabel: 'Not yet' })) editor.load()
      return undefined
    }
  }
  const isFine = () => {
    const first = Object.keys(problems)[0] ?? ''
    onProblem?.(first)
    if (!first) return true
    toast.error('Something still needs your attention.', { description: 'It is marked in red.' })
    setTimeout(() => document.querySelector('[data-problem]')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 80)
    return false
  }
  return {
    attempt,
    save: async () => { if (isFine() && (await attempt(() => editor.save()))) toast.success('Draft saved', { description: 'Visitors will see it once you publish.' }) },
    preview: async (path = page.path) => {
      if (!isFine()) return
      const tab = window.open('', '_blank') // opened right away: after waiting, a browser would block it
      const pass = await attempt(async () => { await editor.save('preview'); return createPreview() })
      if (!pass) { tab?.close(); return }
      const url = `/preview?${new URLSearchParams({ token: pass.token, to: path })}`
      if (tab) tab.location.href = url
      else window.location.href = url
    },
    publish: async () => {
      if (!isFine()) return
      if (!(await confirm({ title: 'Publish these changes?', desc: 'Everyone who visits the website will see them right away. You can bring back the version before at any time.', confirmLabel: 'Publish' }))) return
      const refreshed = await attempt(editor.publish)
      if (refreshed !== undefined) toast.success('Published', { description: refreshed ? 'Your website shows it now.' : 'Your website shows it within five minutes.' })
    },
    discard: async () => {
      if (!(await confirm({ title: 'Drop the unpublished changes?', desc: 'The form goes back to what visitors see now.', confirmLabel: 'Drop changes', tone: 'danger' }))) return
      if (doc.hasDraft) await attempt(editor.discard)
      else editor.undo()
    },
  }
}

export function EditorHeader({ editor, publishing, children }) {
  const { page, doc, busy, dirty } = editor
  const [history, setHistory] = useState(false)
  const restore = async (version) => {
    const done = await publishing.attempt(() => (version ? editor.restore(version.id) : editor.restoreOriginal()))
    if (!done) return
    setHistory(false)
    toast.success(done.hasDraft ? 'Brought back as a draft' : 'This is already what visitors see', { description: done.hasDraft ? 'Look at it, then publish it.' : undefined })
  }
  return (
    <>
      {page.layout && <Link to={`${ADMIN_HOME}/pages`} className="mb-3 inline-flex items-center gap-1.5 rounded text-[13px] font-semibold text-muted-foreground hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"><ArrowLeft className="size-3.5" />All pages</Link>}
      <PageHeader title={page.title} desc={page.desc} actions={(
        <>
          <Btn icon={History} onClick={() => setHistory(true)}>Earlier versions</Btn>
          <Btn icon={Eye} loading={busy === 'preview'} disabled={Boolean(busy)} onClick={() => publishing.preview()}>Preview</Btn>
        </>
      )}>{children}</PageHeader>
      {history && <HistoryDrawer page={page} doc={doc} dirty={dirty} busy={busy === 'restore'} onClose={() => setHistory(false)} onRestore={restore} />}
    </>
  )
}

export const HowItWorks = () => (
  <Tip icon={PencilLine} title="How it works">
    <p><b className="font-semibold text-ink">1. Save</b> keeps your changes as a draft. Nobody sees them yet.</p>
    <p><b className="font-semibold text-ink">2. Preview</b> opens the real website with your changes, only for you.</p>
    <p><b className="font-semibold text-ink">3. Publish</b> shows them to everyone.</p>
  </Tip>
)

export function PublishBar({ editor, publishing }) {
  const { page, doc, busy, dirty } = editor
  const waiting = dirty || doc.hasDraft
  return (
    <Card className="sticky bottom-3 z-20 flex flex-wrap items-center justify-between gap-3 px-4 py-3 shadow-[0_18px_40px_-18px_rgba(25,26,34,.35)] sm:px-5">
      <p className="min-w-0 text-[13px] text-muted-foreground" role="status">
        <b className="block text-sm font-semibold text-ink">{dirty ? 'You have unsaved changes' : doc.hasDraft ? 'Draft saved, not published yet' : 'Everything is published'}</b>
        {dirty ? 'Save them or publish them right away.' : doc.hasDraft ? `Saved ${when(doc.updatedAt)} by ${doc.updatedBy}` : doc.publishedAt ? `Last change ${when(doc.publishedAt)} by ${doc.publishedBy}` : page.original?.live ?? 'Your website shows its original texts.'}
      </p>
      <div className="flex items-center gap-1.5 sm:gap-2">
        {waiting && <Btn variant="ghost" className="-ml-2 px-2 sm:ml-0 sm:px-4" loading={busy === 'discard'} disabled={Boolean(busy)} onClick={publishing.discard}>Drop changes</Btn>}
        <Btn loading={busy === 'save'} disabled={!dirty || Boolean(busy)} onClick={publishing.save}>Save draft</Btn>
        <Btn variant="primary" loading={busy === 'publish'} disabled={!waiting || Boolean(busy)} onClick={publishing.publish}>Publish</Btn>
      </div>
    </Card>
  )
}
