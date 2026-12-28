import { ago, Badge, Btn, Drawer, useConfirm } from '@/components/dashboard/kit'

/** Everything that was live before. Bringing one back makes it the draft; visitors see it only after publishing. */
export default function HistoryDrawer({ page, doc, dirty, busy, onClose, onRestore }) {
  const confirm = useConfirm()
  const restore = async (version) => {
    if ((dirty || doc.hasDraft) && !(await confirm({ title: 'Replace your unpublished changes?', desc: 'The earlier version takes their place in the form.', confirmLabel: 'Replace them' }))) return
    onRestore(version)
  }
  const original = doc.versions.length === 0
  return (
    <Drawer open onClose={onClose} title="Earlier versions" desc="The last 30 published versions are kept." width="max-w-[460px]">
      {page.own && original && <p className="text-sm text-muted-foreground">Every version you publish is kept here.</p>}
      <ul className="divide-y divide-sand/70">
        {doc.versions.map((v, i) => (
          <Version key={v.id} title={new Date(v.publishedAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })} note={`${ago(v.publishedAt)} by ${v.publishedBy}`} live={i === 0} busy={busy} onRestore={() => restore(v)} />
        ))}
        {!page.own && <Version title={page.original?.title ?? 'Original texts'} note={page.original?.note ?? 'The texts your website was built with'} live={original} busy={busy} onRestore={() => restore(null)} />}
      </ul>
    </Drawer>
  )
}

const Version = ({ title, note, live, busy, onRestore }) => (
  <li className="flex items-center justify-between gap-4 py-3.5">
    <span className="min-w-0"><b className="block text-sm font-semibold text-ink">{title}</b><span className="block truncate text-[13px] text-muted-foreground">{note}</span></span>
    {live ? <Badge tone="green">Live now</Badge> : <Btn size="sm" disabled={busy} onClick={onRestore}>Bring back</Btn>}
  </li>
)
