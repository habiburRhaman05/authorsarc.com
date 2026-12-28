'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { Loader2, RotateCcw, Save } from 'lucide-react'
import { mySite, saveMySite } from '@/features/dashboard/api'
import { cn } from '@/lib/utils'
import ImageUpload from './ImageUpload'
import { Btn, Field, TextArea, TextInput } from '@/components/dashboard/kit'

/* ------------------------------------------------------------------ */
/* Validation                                                          */
/* ------------------------------------------------------------------ */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const isUrlish = (v) => { try { const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`); return u.hostname.includes('.') && !/\s/.test(v) } catch { return false } }
const v = {
  required: (x) => (x.trim() ? '' : 'This is required.'),
  email: (x) => (!x.trim() || EMAIL.test(x.trim()) ? '' : 'Enter a full email address, like name@example.com.'),
  url: (x) => (!x.trim() || isUrlish(x.trim()) ? '' : 'Enter a full link, like amazon.com/dp/…'),
  https: (x) => (!x.trim() || /^https:\/\/\S+$/i.test(x.trim()) ? '' : 'Image links must start with https://'),
  social: (x) => (!x.trim() ? '' : /\s/.test(x.trim()) ? 'No spaces: use your @handle or the page link.' : ''),
  isbn: (x) => {
    const d = x.replace(/[\s-]/g, '')
    return !d || /^(\d{9}[\dXx]|\d{13})$/.test(d) ? '' : 'An ISBN has 10 or 13 digits.'
  },
}
const IMG = (kind, shape, opts = {}) => ({ kind: 'image', image: { kind, shape, ...opts }, validate: v.https })

/** Every editable site text: friendly name, hint, input kind, recommended length, validation. */
export const FIELDS = {
  'Author Name': { name: 'Your name', hint: 'As it appears on your book covers.', validate: v.required, required: true, max: 120 },
  'Author Tagline': { name: 'Tagline', hint: 'One line under your name, e.g. "Bestselling author of gothic romance".', rec: 90 },
  'Author Bio Short': { name: 'Short bio', hint: 'Two or three sentences for the home page.', kind: 'long', rec: 320, rows: 4 },
  'Author Bio Long': { name: 'Full bio', hint: 'Your story for the About the Author page. Line breaks are kept.', kind: 'long', rows: 9 },
  'Author Photo Url': { name: 'Author photo', hint: 'A portrait, at least 800 px tall. Faces near the top crop best.', ...IMG('photo', 'cover') },
  'Author Fun Fact': { name: 'Fun fact', hint: 'A small personal detail readers will remember.', kind: 'long', rec: 240, rows: 3 },
  'Author Event Photo Url': { name: 'Event photo', hint: 'You at a signing, talk or event. Shown on templates that use it.', ...IMG('photo', 'wide', { removable: true }) },
  'Agency Name': { name: 'Literary agency', hint: 'Your agency or agent. Leave empty to hide it.', placeholder: 'e.g. Wren & Co. Literary' },
  'Agency Email': { name: 'Rights / agency email', placeholder: 'rights@agency.com', validate: v.email, type: 'email' },
  'Press Email': { name: 'Press email', placeholder: 'press@yoursite.com', validate: v.email, type: 'email' },
  'Social Website': { name: 'Website', placeholder: 'yoursite.com', validate: v.url },
  'Social Facebook': { name: 'Facebook', placeholder: 'facebook.com/yourpage', validate: v.social },
  'Social Instagram': { name: 'Instagram', placeholder: '@yourhandle', validate: v.social },
  'Social X': { name: 'X (Twitter)', placeholder: '@yourhandle', validate: v.social },
  'Social TikTok': { name: 'TikTok', placeholder: '@yourhandle', validate: v.social },
  'Social YouTube': { name: 'YouTube', placeholder: '@yourchannel', validate: v.social },
  'Social Goodreads': { name: 'Goodreads', placeholder: 'goodreads.com/author/show/…', validate: v.social },
  'Book Title': { name: 'Title', validate: v.required, required: true, max: 160 },
  'Book Subtitle': { name: 'Subtitle', max: 200 },
  'Book Genre': { name: 'Genre', placeholder: 'e.g. Gothic romance', max: 80 },
  'Isbn': { name: 'ISBN', placeholder: '978…', validate: v.isbn, max: 20 },
  'Amazon Affiliate Url': { name: 'Amazon link', hint: 'Your affiliate tag is added for you.', placeholder: 'amazon.com/dp/…', validate: v.url },
  'Book Blurb Short': { name: 'Short blurb', hint: 'The hook on your home page.', kind: 'long', rec: 300, rows: 3 },
  'Book Description Long': { name: 'Full description', hint: 'Shown on the About the Book page.', kind: 'long', rows: 8 },
  'Book Highlights': { name: 'Highlights', hint: 'One per line: what makes the book special.', kind: 'long', rows: 4 },
  'Book Cover Url': { name: 'Front cover', ...IMG('cover', 'cover') },
  'Book Back Cover Url': { name: 'Back cover', ...IMG('backCover', 'cover', { removable: true }) },
  'Book Quote': { name: 'Favourite line', hint: 'One short line from the book, shown large in a quote band.', kind: 'long', rec: 200, rows: 2 },
  'Book Praise': { name: 'Featured praise', hint: 'One standout quote, e.g. "A must-read." — Name. Add more on the Reviews page.', kind: 'long', rec: 300, rows: 3 },
  'Book Rating': { name: 'Rating', placeholder: 'e.g. 4.8 on Amazon', max: 40 },
  'Book Formats': { name: 'Formats', placeholder: 'Hardcover · Paperback · Kindle · Audiobook', max: 160 },
  'Meta Title': { name: 'Page title', hint: 'Shown in Google results and the browser tab.', rec: 60 },
  'Meta Description': { name: 'Page description', hint: 'The short text under your title in Google.', kind: 'long', rec: 160, rows: 3 },
  'Og Title': { name: 'Share title', hint: 'Shown when your site is shared. Empty = page title.', rec: 70 },
  'Og Description': { name: 'Share description', hint: 'Empty = page description.', kind: 'long', rec: 200, rows: 3 },
  'Og Image Url': { name: 'Share image', hint: '1200 × 630 works best. Empty = your book cover.', ...IMG('ogImage', 'wide', { allowUrl: true, removable: true }) },
  'Site Favicon Url': { name: 'Favicon', hint: 'The small icon in the browser tab. A square PNG, at least 64 × 64.', ...IMG('favicon', 'square', { allowUrl: true, removable: true }) },
  'Site Logo Url': { name: 'Logo', hint: 'Shown in the menu bar instead of your name. A transparent PNG looks best.', ...IMG('logo', 'wide', { allowUrl: true, removable: true }) },
  'Logo Height': { name: 'Logo height', hint: 'How tall the logo is in the menu bar.', kind: 'size', size: [16, 120, 34] },
  'Logo Width': { name: 'Logo max width', hint: 'Wide logos are scaled down to fit.', kind: 'size', size: [60, 400, 160] },
  'Logo Font Size': { name: 'Name size', hint: 'Size of your name in the menu bar when there is no logo.', kind: 'size', size: [9, 40, 11] },
  'Privacy Terms Text': { name: 'Privacy policy and terms', hint: 'Paste your whole policy and terms. Line breaks are kept. Empty = the template’s standard text.', kind: 'big', max: 60000 },
}
export const fieldName = (label) => FIELDS[label]?.name ?? label
export const errorOf = (label, value) => FIELDS[label]?.validate?.(value ?? '') || ''

/* ------------------------------------------------------------------ */
/* Provider: one copy of the site texts for every dashboard page        */
/* ------------------------------------------------------------------ */
const SiteCtx = createContext(null)
export const useSite = () => useContext(SiteCtx)

export function SiteProvider({ enabled, momentum = false, children }) {
  const [state, setState] = useState({ status: 'idle' })
  const [vals, setVals] = useState({})
  const [saving, setSaving] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [version, setVersion] = useState(0)

  const load = useCallback(() => {
    setState({ status: 'loading' })
    return mySite().then((d) => {
      const orig = Object.fromEntries(d.fields.map((f) => [f.label, f.value ?? '']))
      setVals(orig)
      setState({ status: 'ready', orig, previewUrl: d.previewUrl || '' })
    }).catch((e) => setState({ status: e.status === 409 ? 'building' : 'error', error: e.message }))
  }, [])
  useEffect(() => { if (enabled && state.status === 'idle') load() }, [enabled, state.status, load])

  const orig = state.orig
  const changed = useMemo(() => (orig ? Object.fromEntries(Object.entries(vals).filter(([k, x]) => x !== (orig[k] ?? ''))) : {}), [vals, orig])
  const dirty = Object.keys(changed).length
  const errors = useMemo(() => {
    const out = {}
    for (const label of Object.keys(showAll ? vals : changed)) { const e = errorOf(label, vals[label]); if (e) out[label] = e }
    return out
  }, [vals, changed, showAll])

  // Leaving the page with unsaved text asks first.
  useEffect(() => {
    if (!dirty) return undefined
    const h = (e) => { e.preventDefault(); e.returnValue = '' }
    window.addEventListener('beforeunload', h)
    return () => window.removeEventListener('beforeunload', h)
  }, [dirty])

  const set = useCallback((label, value) => setVals((p) => ({ ...p, [label]: value })), [])
  const setMany = useCallback((patch) => setVals((p) => ({ ...p, ...patch })), [])
  const discard = useCallback(() => { setVals(orig ?? {}); setShowAll(false) }, [orig])

  const save = useCallback(async () => {
    const bad = Object.keys(changed).filter((label) => errorOf(label, vals[label]))
    if (bad.length) {
      setShowAll(true)
      toast.error(`Check ${bad.length === 1 ? 'one field' : `${bad.length} fields`} before saving`, { description: bad.map(fieldName).join(', ') })
      requestAnimationFrame(() => document.querySelector('[aria-invalid="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
      return false
    }
    setSaving(true)
    try {
      await saveMySite(changed)
      setState((s) => ({ ...s, orig: { ...s.orig, ...changed } }))
      setShowAll(false)
      setVersion((n) => n + 1)
      toast.success('Changes saved', { description: 'Your website is updated. It can take a minute to show.' })
      return true
    } catch (e) {
      toast.error('Could not save your changes', { description: e.message })
      return false
    } finally { setSaving(false) }
  }, [changed, vals])

  const value = useMemo(() => ({ ...state, vals, changed, dirty, errors, saving, version, set, setMany, discard, save, reload: load, momentum }),
    [state, vals, changed, dirty, errors, saving, version, set, setMany, discard, save, load, momentum])
  return <SiteCtx.Provider value={value}>{children}</SiteCtx.Provider>
}

/** Floating bar that appears while there are unsaved site changes, on every page. */
export function SaveBar() {
  const site = useSite()
  if (!site?.dirty) return null
  const n = site.dirty
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-3 sm:pb-5 lg:pl-[272px]">
      <div role="status" className="pointer-events-auto flex w-full max-w-xl items-center gap-3 rounded-2xl bg-ink py-2.5 pl-4 pr-2.5 text-white shadow-[0_18px_40px_-12px_rgba(25,26,34,.55)] animate-in slide-in-from-bottom-4 fade-in duration-300">
        <span className="relative flex size-2.5 shrink-0"><span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-60" /><span className="relative inline-flex size-2.5 rounded-full bg-gold" /></span>
        <p className="min-w-0 flex-1 truncate text-sm"><b className="font-semibold">{n} unsaved change{n > 1 ? 's' : ''}</b><span className="hidden text-white/60 sm:inline"> · not on your site yet</span></p>
        <button type="button" onClick={site.discard} disabled={site.saving} className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-white/80 hover:bg-white/10 hover:text-white disabled:opacity-50"><RotateCcw className="size-3.5" /><span className="hidden sm:inline">Discard</span></button>
        <button type="button" onClick={site.save} disabled={site.saving} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-white hover:bg-rustdeep disabled:opacity-70">
          {site.saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}{site.saving ? 'Saving…' : 'Save'}
        </button>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* One site field, rendered from FIELDS                                */
/* ------------------------------------------------------------------ */
export function SiteField({ label, className }) {
  const site = useSite()
  const cfg = FIELDS[label] ?? { name: label }
  const value = site.vals[label] ?? ''
  const changed = site.changed[label] !== undefined
  const error = site.errors[label]

  if (cfg.kind === 'image') {
    const { kind, shape, allowUrl, removable } = cfg.image
    // A new logo also becomes the favicon while the favicon is empty or still the old logo (favicon = SEO, Momentum only).
    const apply = label === 'Site Logo Url' && site.momentum
      ? (url) => site.setMany({ [label]: url, ...(!site.vals['Site Favicon Url'] || site.vals['Site Favicon Url'] === value ? { 'Site Favicon Url': url } : {}) })
      : (url) => site.set(label, url)
    return (
      <div className={cn('rounded-2xl border p-4 transition-colors', changed ? 'border-gold bg-gold/[.06]' : 'border-sand', className)}>
        <ImageUpload kind={kind} label={cfg.name} hint={cfg.hint} allowUrl={allowUrl} removable={removable} shape={shape} value={value} onChange={apply} />
        {error && <p className="mt-2 text-xs font-medium text-red-600">{error}</p>}
      </div>
    )
  }

  if (cfg.kind === 'size') {
    const [min, max, def] = cfg.size
    const raw = parseInt(value, 10)
    const custom = Number.isFinite(raw)
    const n = custom ? Math.min(max, Math.max(min, raw)) : def
    return (
      <div className={cn('rounded-2xl border p-4 transition-colors', changed ? 'border-gold bg-gold/[.06]' : 'border-sand', className)}>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] font-semibold text-ink">{cfg.name}</span>
          <span className="flex items-center gap-2 text-xs tabular-nums text-muted-foreground">
            {custom ? `${n}px` : 'Template default'}
            {custom && <button type="button" onClick={() => site.set(label, '')} className="font-semibold text-primary hover:underline">Reset</button>}
          </span>
        </div>
        <input type="range" min={min} max={max} step={1} value={n} aria-label={cfg.name} onChange={(e) => site.set(label, e.target.value)} className="mt-3 w-full accent-primary" />
        <p className="mt-1 text-xs text-muted-foreground">{cfg.hint}</p>
      </div>
    )
  }

  const onChange = (e) => site.set(label, e.target.value)
  const count = cfg.rec || cfg.kind === 'big' ? value.length : null
  return (
    <Field label={cfg.name} hint={cfg.hint} error={error} count={count} recommended={cfg.rec} max={cfg.kind === 'big' ? cfg.max : undefined} required={cfg.required} className={className}>
      {(id) => cfg.kind === 'big'
        ? <TextArea id={id} rows={16} maxLength={cfg.max} value={value} onChange={onChange} error={error} changed={changed} className="font-mono text-[13px]" />
        : cfg.kind === 'long'
          ? <TextArea id={id} rows={cfg.rows ?? 4} maxLength={2900} value={value} onChange={onChange} error={error} changed={changed} placeholder={cfg.placeholder} />
          : <TextInput id={id} type={cfg.type ?? 'text'} maxLength={cfg.max ?? 2900} value={value} onChange={onChange} error={error} changed={changed} placeholder={cfg.placeholder} />}
    </Field>
  )
}

/** Wraps pages that edit site texts: shows loading / still-building / error states. */
export function SiteGate({ children, skeleton }) {
  const site = useSite()
  if (!site || site.status === 'idle' || site.status === 'loading') return skeleton ?? <SiteSkeleton />
  if (site.status === 'building') return <BuildingNote />
  if (site.status === 'error') {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">
        <p className="font-semibold">Your website texts could not be loaded.</p>
        <p className="mt-1">{site.error}</p>
        <Btn size="sm" className="mt-4" onClick={site.reload}>Try again</Btn>
      </div>
    )
  }
  return children
}

export function BuildingNote() {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-sand bg-white px-6 py-16 text-center">
      <Loader2 className="size-7 animate-spin text-primary" />
      <p className="mt-4 font-serif text-xl">Your website is still being built</p>
      <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">This page opens as soon as it’s ready, usually within a few minutes. You can add books and reviews in the meantime.</p>
    </div>
  )
}

function SiteSkeleton() {
  return (
    <div className="space-y-6">
      {[0, 1].map((i) => (
        <div key={i} className="rounded-2xl border border-sand bg-white p-6">
          <div className="h-4 w-40 animate-pulse rounded bg-sand/70" />
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {[0, 1, 2, 3].map((j) => <div key={j}><div className="h-3 w-24 animate-pulse rounded bg-sand/60" /><div className="mt-2 h-11 animate-pulse rounded-xl bg-sand/40" /></div>)}
          </div>
        </div>
      ))}
    </div>
  )
}
