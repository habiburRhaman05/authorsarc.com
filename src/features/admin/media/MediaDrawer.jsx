import { useState } from 'react'
import { toast } from 'sonner'
import { ExternalLink, Trash2 } from 'lucide-react'
import { Btn, Drawer, Field, TextInput } from '@/components/dashboard/kit'
import { Link } from '@/lib/router'
import { removeMedia, saveMedia } from '../api'
import { dateOnly } from '../components/status'
import { ADMIN_HOME } from '../nav'
import { useSite } from '../useSite'
import { sizeLabel } from './files'

/** One file: how it looks, its name, what it shows and where it is used. */
export default function MediaDrawer({ media, onClose, onSaved, onRemoved }) {
  const [form, setForm] = useState({ name: media.name, alt: media.alt })
  const [busy, setBusy] = useState('')
  const { nameOf } = useSite()
  const changed = form.name.trim() !== media.name || form.alt.trim() !== media.alt
  const act = async (key, run) => { setBusy(key); try { await run() } catch (e) { toast.error(e.message) } finally { setBusy('') } }
  const save = (e) => { e.preventDefault(); act('save', async () => { onSaved((await saveMedia(media.id, form)).media); toast.success('Saved', { position: 'bottom-left' }) }) }
  const facts = [['Size', [media.width && `${media.width} × ${media.height}`, sizeLabel(media.size)].filter(Boolean).join(', ')], ['Added', dateOnly(media.createdAt)], ['By', media.createdBy]]
  return (
    <Drawer open onClose={onClose} title={media.kind === 'video' ? 'Video' : 'Picture'}
      footer={<><Btn onClick={onClose}>Close</Btn><Btn variant="primary" type="submit" form="media" loading={busy === 'save'} disabled={!changed || !form.name.trim()}>Save</Btn></>}>
      <div className="grid max-h-[46vh] place-items-center overflow-hidden rounded-2xl bg-[#F1EBDF]">
        {media.kind === 'video' ? <video src={media.url} controls playsInline className="max-h-[46vh] max-w-full" /> : <img src={media.url} alt={media.alt} className="max-h-[46vh] max-w-full object-contain" />}
      </div>
      <form id="media" onSubmit={save} className="mt-6 space-y-5">
        <Field label="Name" required>{(id) => <TextInput id={id} maxLength={120} value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />}</Field>
        <Field label="What it shows" hint="Filled in for you when you choose this file, and read aloud to visitors who cannot see it.">{(id) => <TextInput id={id} maxLength={300} value={form.alt} onChange={(e) => setForm((f) => ({ ...f, alt: e.target.value }))} />}</Field>
      </form>
      <dl className="mt-6 divide-y divide-sand/70 border-y border-sand/70 text-sm">
        {facts.map(([label, value]) => <div key={label} className="flex justify-between gap-4 py-2.5"><dt className="text-muted-foreground">{label}</dt><dd className="min-w-0 truncate text-ink">{value}</dd></div>)}
        <div className="flex justify-between gap-4 py-2.5"><dt className="text-muted-foreground">Used on</dt>
          <dd className="text-right text-ink">{media.usedIn.length === 0 ? 'Not used yet' : media.usedIn.map((key) => <Link key={key} to={`${ADMIN_HOME}/content/${key}`} className="block font-medium text-primary hover:underline">{nameOf(key)}</Link>)}</dd></div>
      </dl>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <a href={media.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 items-center gap-1.5 rounded-full border border-sand bg-white px-3 text-xs font-semibold text-ink hover:border-ink/25"><ExternalLink className="size-3.5" />Open original</a>
        <Btn size="sm" variant="danger-ghost" icon={Trash2} loading={busy === 'remove'} disabled={media.usedIn.length > 0} onClick={() => act('remove', async () => { await removeMedia(media.id); onRemoved(media) })}>Remove from library</Btn>
      </div>
      {media.usedIn.length > 0 && <p className="mt-2 text-xs text-muted-foreground">To remove it, first choose another picture where it is used.</p>}
    </Drawer>
  )
}
