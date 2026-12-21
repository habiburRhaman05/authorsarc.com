import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { ExternalLink, Loader2, RotateCcw, Save } from 'lucide-react'
import { mySite, saveMySite } from '@/lib/api'
import { Panel } from '../parts'
import ImageUpload from './ImageUpload'

const GROUPS = [
  ['Logo', ['Site Logo Url', 'Logo Height', 'Logo Width', 'Logo Font Size']],
  ['About you', ['Author Name', 'Author Tagline', 'Author Bio Short', 'Author Bio Long', 'Author Photo Url']],
  ['Your book', ['Book Title', 'Book Subtitle', 'Book Genre', 'Book Blurb Short', 'Book Description Long', 'Book Highlights', 'Book Cover Url', 'Isbn', 'Amazon Affiliate Url']],
  ['Book extras', ['Book Quote', 'Book Praise', 'Book Rating', 'Book Formats', 'Book Back Cover Url']],
  ['More about you', ['Author Fun Fact', 'Author Event Photo Url']],
  ['Inquiries (site footer)', ['Agency Name', 'Agency Email', 'Press Email']],
  ['SEO & sharing', ['Site Favicon Url', 'Meta Title', 'Meta Description', 'Og Image Url', 'Og Title', 'Og Description']],
  ['Privacy & terms page', ['Privacy Terms Text']],
  ['Social links', ['Social Website', 'Social Facebook', 'Social Instagram', 'Social X', 'Social TikTok', 'Social YouTube', 'Social Goodreads']],
]
// Image fields: upload a file (or paste a link where allowUrl). [kind, label, options]
const IMAGES = {
  'Author Photo Url': ['photo', 'Author photo', {}],
  'Book Cover Url': ['cover', 'Book cover', {}],
  'Book Back Cover Url': ['backCover', 'Back cover', { removable: true }],
  'Author Event Photo Url': ['photo', 'Event photo', { removable: true, hint: 'A photo of you at a signing, talk or event. Shown on templates that use it.' }],
  'Site Logo Url': ['logo', 'Site logo (shown instead of your name)', { allowUrl: true, removable: true, shape: 'wide' }],
  'Site Favicon Url': ['favicon', 'Favicon', { allowUrl: true, removable: true, shape: 'square', hint: 'The small icon in the browser tab. A square PNG works best (at least 64 × 64).' }],
  'Og Image Url': ['ogImage', 'Share image', { allowUrl: true, removable: true, shape: 'wide', hint: 'Shown when your site is shared on Facebook, X, WhatsApp… 1200 × 630 works best. Empty = your book cover.' }],
}
// Friendly names and hints. [label, hint, recommended length]
const TEXT = {
  'Meta Title': ['Page title (Google)', 'Shown in Google results and the browser tab.', 60],
  'Meta Description': ['Page description (Google)', 'The short text under your title in Google results.', 160],
  'Og Title': ['Share title', 'The title shown when your site is shared. Empty = page title.', 70],
  'Og Description': ['Share description', 'The text shown when your site is shared. Empty = page description.', 200],
  'Social Website': ['Website', 'yoursite.com', 0], 'Social Facebook': ['Facebook', 'facebook.com/yourpage or your page name', 0],
  'Social Instagram': ['Instagram', '@yourhandle or instagram.com/yourhandle', 0], 'Social X': ['X (Twitter)', '@yourhandle', 0],
  'Book Quote': ['Favourite line from the book', 'One short line from your book, shown large in a quote band.', 200],
  'Book Praise': ['Featured praise', 'One standout quote about the book, e.g. "A must-read." — Name. For more reviews, use Books → Reviews.', 300],
  'Book Rating': ['Rating', 'e.g. 4.8 on Amazon', 0],
  'Book Formats': ['Formats', 'e.g. Hardcover · Paperback · Kindle · Audiobook', 0],
  'Author Fun Fact': ['Fun fact about you', 'A small personal detail readers will remember.', 240],
  'Agency Name': ['Literary agency', 'Your agency or agent name (empty = hidden)', 0],
  'Agency Email': ['Agency / rights email', 'rights@youragency.com', 0],
  'Press Email': ['Press email', 'press@yoursite.com', 0],
  'Privacy Terms Text': ['Privacy policy and terms (all in one)', 'Paste your whole privacy policy and terms here. Line breaks are kept. Empty = the template\'s standard text.', 60000],
  'Social TikTok': ['TikTok', '@yourhandle', 0], 'Social YouTube': ['YouTube', '@yourchannel', 0], 'Social Goodreads': ['Goodreads', 'goodreads.com/author/show/…', 0],
}
// Logo size sliders. Empty = the template's own size. [min, max, template default, label, hint]
const SIZES = {
  'Logo Height': [16, 120, 34, 'Logo height', 'How tall your logo is in the menu bar.'],
  'Logo Width': [60, 400, 160, 'Logo max width', 'Wide logos are scaled down to fit this.'],
  'Logo Font Size': [9, 40, 11, 'Name size', 'Size of your name in the menu bar when no logo is uploaded.'],
}
// Very long text: a big box with its own limit.
const BIG = { 'Privacy Terms Text': [14, 60000] }
const LONG = new Set(['Author Bio Short', 'Author Bio Long', 'Book Blurb Short', 'Book Description Long', 'Book Highlights', 'Book Praise', 'Author Fun Fact', 'Meta Description', 'Og Description'])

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
                  if (SIZES[label]) {
                    const [min, max, def, title, hint] = SIZES[label]
                    const raw = parseInt(vals[label], 10)
                    const n = Number.isFinite(raw) ? Math.min(max, Math.max(min, raw)) : def
                    const custom = Number.isFinite(raw)
                    return (
                      <div key={label} className={`rounded-xl border px-3 py-2.5 text-sm ${changed[label] !== undefined ? 'border-gold bg-gold/5' : 'border-input'}`}>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium">{title}</span>
                          <span className="flex items-center gap-2 text-xs text-muted-foreground">
                            {custom ? `${n}px` : 'Default'}
                            {custom && <button type="button" onClick={() => setVals((p) => ({ ...p, [label]: '' }))} className="font-semibold text-primary hover:underline">Reset</button>}
                          </span>
                        </div>
                        <input type="range" min={min} max={max} step={1} value={n} aria-label={title} onChange={(e) => setVals((p) => ({ ...p, [label]: e.target.value }))} className="mt-2 w-full accent-[var(--color-primary,#e8553d)]" />
                        <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
                      </div>
                    )
                  }
                  if (IMAGES[label]) {
                    const [kind, title, opts] = IMAGES[label]
                    // A new logo also becomes the favicon while the favicon is still empty or the old logo.
                    const apply = label === 'Site Logo Url'
                      ? (url) => setVals((p) => ({ ...p, [label]: url, ...(!p['Site Favicon Url'] || p['Site Favicon Url'] === p[label] ? { 'Site Favicon Url': url } : {}) }))
                      : (url) => setVals((p) => ({ ...p, [label]: url }))
                    return <div key={label} className={`rounded-xl p-2 -m-2 ${changed[label] !== undefined ? 'bg-gold/10' : ''}`}><ImageUpload kind={kind} label={title} hint={opts.hint} allowUrl={opts.allowUrl} removable={opts.removable} shape={opts.shape} value={vals[label] ?? ''} onChange={apply} /></div>
                  }
                  return (
                    <label key={label} className="block text-sm">
                      <span className="mb-1 flex items-baseline justify-between gap-2">
                        <span className="font-medium">{TEXT[label]?.[0] ?? label}</span>
                        {TEXT[label]?.[2] > 0 && <span className={`text-[11px] ${(vals[label] ?? '').length > TEXT[label][2] ? 'text-amber-600' : 'text-muted-foreground'}`}>{(vals[label] ?? '').length}/{TEXT[label][2]}</span>}
                      </span>
                      {TEXT[label]?.[1] && TEXT[label][2] > 0 && <span className="mb-1.5 block text-xs text-muted-foreground">{TEXT[label][1]}</span>}
                      {BIG[label]
                        ? <textarea rows={BIG[label][0]} maxLength={BIG[label][1]} value={vals[label] ?? ''} onChange={(e) => setVals({ ...vals, [label]: e.target.value })} className={`${cls} font-mono text-[13px] leading-relaxed`} />
                        : LONG.has(label)
                        ? <textarea rows={4} maxLength={2900} value={vals[label] ?? ''} onChange={(e) => setVals({ ...vals, [label]: e.target.value })} className={cls} />
                        : <input maxLength={2900} placeholder={TEXT[label]?.[2] === 0 ? TEXT[label][1] : undefined} value={vals[label] ?? ''} onChange={(e) => setVals({ ...vals, [label]: e.target.value })} className={cls} />}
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
