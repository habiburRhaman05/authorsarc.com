import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { ExternalLink, Loader2, RotateCcw, Save } from 'lucide-react'
import { mySite, saveMySite } from '@/lib/api'
import { Panel } from '../parts'
import ImageUpload from './ImageUpload'

const GROUPS = [
  ['About you', ['Author Name', 'Author Tagline', 'Site Logo Url', 'Author Bio Short', 'Author Bio Long', 'Author Photo Url']],
  ['Your book', ['Book Title', 'Book Subtitle', 'Book Genre', 'Book Blurb Short', 'Book Description Long', 'Book Highlights', 'Book Cover Url', 'Isbn', 'Amazon Affiliate Url']],
  ['Search & social', ['Meta Description', 'Social Website', 'Social Facebook', 'Social Instagram', 'Social X', 'Social TikTok', 'Social YouTube', 'Social Goodreads']],
]
// Image fields: uploaded with a button instead of pasting a link.
const IMAGES = { 'Author Photo Url': ['photo', 'Author photo'], 'Book Cover Url': ['cover', 'Book cover'], 'Site Logo Url': ['logo', 'Site logo'] }
const LONG = new Set(['Author Bio Short', 'Author Bio Long', 'Book Blurb Short', 'Book Description Long', 'Book Highlights', 'Meta Description'])

/** The author's site text (custom values in their own sub-account). Save writes only what changed. */
export default function WebsiteEditor() {
  const [orig, setOrig] = useState(null)
  const [vals, setVals] = useState({})
  const [preview, setPreview] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [frameKey, setFrameKey] = useState(0)

  useEffect(() => {
    mySite().then((d) => {
      const o = Object.fromEntries(d.fields.map((f) => [f.label, f.value]))
      setOrig(o); setVals(o); setPreview(d.previewUrl || '')
    }).catch((e) => setError(e.status === 409 ? 'Your website is still being built. This page unlocks as soon as it is ready.' : e.message))
  }, [])

  const changed = useMemo(() => (orig ? Object.fromEntries(Object.entries(vals).filter(([k, v]) => v !== orig[k])) : {}), [vals, orig])
  const dirty = Object.keys(changed).length

  const onSave = async () => {
    setSaving(true)
    try {
      await saveMySite(changed)
      setOrig(vals)
      setFrameKey((k) => k + 1)
      toast.success('Saved', { description: 'Your website has been updated.' })
    } catch (e) {
      toast.error('Could not save', { description: e.message })
    } finally { setSaving(false) }
  }

  if (error) return <Panel className="p-8 text-center text-sm text-muted-foreground">{error}</Panel>
  if (!orig) return <div className="flex justify-center p-16"><Loader2 className="size-6 animate-spin text-muted-foreground" /></div>

  return (
    <div className="grid gap-6 xl:grid-cols-[440px_1fr]">
      <Panel className="p-5">
        <div className="sticky top-16 z-10 -mx-5 -mt-5 mb-4 flex items-center justify-between gap-2 rounded-t-2xl border-b border-sand bg-white px-5 py-3">
          <p className="text-sm text-muted-foreground">{dirty ? `${dirty} unsaved change${dirty > 1 ? 's' : ''}` : 'All changes saved'}</p>
          <div className="flex gap-2">
            {dirty > 0 && <button type="button" onClick={() => setVals(orig)} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-sand px-3 text-xs font-semibold"><RotateCcw className="size-3.5" />Undo</button>}
            <button type="button" disabled={!dirty || saving} onClick={onSave} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-semibold text-white disabled:opacity-50">
              {saving ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}Save changes
            </button>
          </div>
        </div>
        <div className="space-y-8">
          {GROUPS.map(([title, labels]) => (
            <section key={title}>
              <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[.18em] text-muted-foreground">{title}</h3>
              <div className="space-y-4">
                {labels.map((label) => {
                  const cls = `w-full rounded-xl border px-3 py-2 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 ${changed[label] !== undefined ? 'border-gold bg-gold/5' : 'border-input'}`
                  if (IMAGES[label]) return <ImageUpload key={label} kind={IMAGES[label][0]} label={IMAGES[label][1]} value={vals[label] ?? ''} onChange={(url) => setVals((p) => ({ ...p, [label]: url }))} />
                  return (
                    <label key={label} className="block text-sm">
                      <span className="mb-1 block font-medium">{label}</span>
                      {LONG.has(label)
                        ? <textarea rows={4} maxLength={2900} value={vals[label] ?? ''} onChange={(e) => setVals({ ...vals, [label]: e.target.value })} className={cls} />
                        : <input maxLength={2900} value={vals[label] ?? ''} onChange={(e) => setVals({ ...vals, [label]: e.target.value })} className={cls} />}
                    </label>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      </Panel>
      <Panel className="hidden overflow-hidden xl:block">
        <div className="flex items-center justify-between border-b border-sand px-4 py-2.5 text-xs text-muted-foreground">
          <span>Live preview</span>
          {preview && <a href={preview} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-primary">Open <ExternalLink className="size-3" /></a>}
        </div>
        {preview
          ? <iframe key={frameKey} src={preview} title="Your website" className="h-[calc(100vh-220px)] w-full bg-white" />
          : <p className="p-10 text-center text-sm text-muted-foreground">Your preview link will appear here.</p>}
      </Panel>
    </div>
  )
}
