'use client'

import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { MessageSquareQuote, Pencil, Plus, Quote, Search, Star, Trash2 } from 'lucide-react'
import { addReview, editReview, myReviews, removeReview } from '@/features/dashboard/api'
import { cn } from '@/lib/utils'
import { Btn, Card, Drawer, EmptyState, ErrorNote, Field, PageHeader, Skeleton, TextArea, TextInput, Tip, TwoCol, useConfirm } from '@/components/dashboard/kit'

const EMPTY = { quote: '', name: '', source: '', rating: 0 }

function Stars({ value, size = 'size-4' }) {
  return <span className="flex gap-0.5">{[1, 2, 3, 4, 5].map((n) => <Star key={n} className={cn(size, n <= value ? 'fill-gold text-gold' : 'fill-transparent text-[#E3D8C6]')} />)}</span>
}

function StarPicker({ value, onChange }) {
  const [hover, setHover] = useState(0)
  const shown = hover || value
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" aria-label={`${n} star${n > 1 ? 's' : ''}`} aria-pressed={value === n} onMouseEnter={() => setHover(n)} onClick={() => onChange(value === n ? 0 : n)}
            className="rounded-md p-0.5 transition hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30">
            <Star className={cn('size-7 transition-colors', n <= shown ? 'fill-gold text-gold' : 'fill-transparent text-[#E3D8C6]')} />
          </button>
        ))}
      </div>
      <span className="text-xs text-muted-foreground">{value ? `${value} of 5` : 'Optional'}</span>
    </div>
  )
}

function validate(r) {
  const e = {}
  if (r.quote.trim().length < 10) e.quote = r.quote.trim() ? 'A review needs at least 10 characters.' : 'Write what they said.'
  if (!r.name.trim()) e.name = 'Who said it? Add their name.'
  return e
}

function ReviewCard({ r, compact }) {
  return (
    <figure className={cn('rounded-2xl border border-sand bg-white', compact ? 'p-5' : 'p-6')}>
      <Quote className="size-5 text-gold" />
      <blockquote className="mt-3 whitespace-pre-line font-serif text-[17px] italic leading-relaxed text-ink">{r.quote || <span className="text-muted-foreground">Their words appear here…</span>}</blockquote>
      <figcaption className="mt-4 flex items-end justify-between gap-3">
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-ink">{r.name || 'Name'}</span>
          {r.source && <span className="block truncate text-xs text-muted-foreground">{r.source}</span>}
        </span>
        {r.rating > 0 && <Stars value={r.rating} size="size-3.5" />}
      </figcaption>
    </figure>
  )
}

function ReviewDrawer({ initial, onClose, onSaved }) {
  const [r, setR] = useState(initial)
  const [tried, setTried] = useState(false)
  const [busy, setBusy] = useState(false)
  const errors = tried ? validate(r) : {}
  const set = (k) => (e) => setR((p) => ({ ...p, [k]: e.target.value }))
  const isNew = !initial.id
  const submit = async (e) => {
    e?.preventDefault()
    setTried(true)
    if (Object.keys(validate(r)).length) return
    setBusy(true)
    try {
      const body = { quote: r.quote.trim(), name: r.name.trim(), source: r.source.trim(), rating: r.rating || null }
      if (isNew) await addReview(body); else await editReview(initial.id, body)
      toast.success(isNew ? 'Review added' : 'Review updated', { description: 'It shows on your website within a minute.' })
      onSaved()
    } catch (err) {
      toast.error('Could not save the review', { description: err.message })
      setBusy(false)
    }
  }
  return (
    <Drawer open onClose={onClose} title={isNew ? 'Add a review' : 'Edit review'} desc="Praise from readers, critics or fellow authors."
      footer={<><Btn onClick={onClose}>Cancel</Btn><Btn variant="primary" loading={busy} onClick={submit}>{isNew ? 'Add review' : 'Save changes'}</Btn></>}>
      <form onSubmit={submit} noValidate className="space-y-5">
        <Field label="What they said" required error={errors.quote} count={r.quote.length} max={1200} hint="Short quotes (one to three sentences) look best.">
          {(id) => <TextArea id={id} autoFocus={isNew} rows={5} maxLength={1200} value={r.quote} onChange={set('quote')} error={errors.quote} placeholder="“A haunting, beautiful debut…”" />}
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name" required error={errors.name}>{(id) => <TextInput id={id} maxLength={120} value={r.name} onChange={set('name')} error={errors.name} placeholder="Mara Ellis" />}</Field>
          <Field label="Who they are">{(id) => <TextInput id={id} maxLength={160} value={r.source} onChange={set('source')} placeholder="Editor, The Quiet Shelf" />}</Field>
        </div>
        <Field label="Rating"><StarPicker value={r.rating} onChange={(rating) => setR((p) => ({ ...p, rating }))} /></Field>
        <div className="pt-2">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[.14em] text-muted-foreground">Preview</p>
          <div className="rounded-2xl bg-[#F6F1E8] p-4"><ReviewCard r={r} compact /></div>
        </div>
        <button type="submit" className="hidden" />
      </form>
    </Drawer>
  )
}

export default function ReviewsPage() {
  const confirm = useConfirm()
  const [list, setList] = useState(null)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(null)
  const [q, setQ] = useState('')

  const load = () => { setError(''); return myReviews().then((d) => setList(d.reviews)).catch((e) => setError(e.message)) }
  useEffect(() => { load() }, [])

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase()
    return (list ?? []).filter((r) => !s || `${r.quote} ${r.name} ${r.source ?? ''}`.toLowerCase().includes(s))
  }, [list, q])
  const rated = (list ?? []).filter((r) => r.rating > 0)
  const avg = rated.length ? rated.reduce((a, r) => a + r.rating, 0) / rated.length : 0

  const del = async (r) => {
    const ok = await confirm({ title: 'Delete this review?', desc: `The review from ${r.name} is removed from your website.`, confirmLabel: 'Delete review', tone: 'danger' })
    if (!ok) return
    const t = toast.loading('Deleting…')
    try { await removeReview(r.id); toast.success('Review deleted', { id: t }); load() } catch (e) { toast.error('Could not delete the review', { id: t, description: e.message }) }
  }

  return (
    <>
      <PageHeader title="Reviews" desc="Praise that appears in the reviews slider and on your Reviews page."
        actions={list?.length > 0 && <Btn variant="primary" icon={Plus} onClick={() => setEditing(EMPTY)}>Add review</Btn>} />
      {error && <ErrorNote onRetry={load}>{error}</ErrorNote>}
      {!list && !error && <div className="grid gap-4 md:grid-cols-2">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-44 rounded-2xl" />)}</div>}
      {list && list.length === 0 && (
        <Card><EmptyState icon={MessageSquareQuote} title="No reviews yet" action={<Btn variant="primary" icon={Plus} onClick={() => setEditing(EMPTY)}>Add your first review</Btn>}>
          Add a few lines of praise from readers, critics or other authors. Your site shows three or more in a slider.
        </EmptyState></Card>
      )}
      {list && list.length > 0 && (
        <TwoCol aside={<>
          <Card className="grid grid-cols-2 divide-x divide-sand">
            <div className="p-5"><p className="text-xs font-semibold text-muted-foreground">Reviews</p><p className="mt-1 font-serif text-3xl tabular-nums">{list.length}</p></div>
            <div className="p-5"><p className="text-xs font-semibold text-muted-foreground">Average</p><p className="mt-1 flex items-baseline gap-1.5 font-serif text-3xl tabular-nums">{avg ? avg.toFixed(1) : '–'}{avg > 0 && <Star className="size-4 fill-gold text-gold" />}</p></div>
          </Card>
          <Tip icon={Star} title="Tips"><p>Three to six short reviews look best in the slider.</p><p>Add who the person is (a reviewer, a magazine, “Goodreads reader”) so visitors trust it.</p></Tip>
        </>}>
          <label className="flex h-11 max-w-sm items-center gap-2 rounded-full border border-[#E3D8C6] bg-white px-4 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10">
            <Search className="size-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search reviews" className="w-full border-0 bg-transparent p-0 text-sm focus:ring-0" />
          </label>
          {shown.length === 0 && <p className="py-10 text-center text-sm text-muted-foreground">No review matches “{q}”.</p>}
          <div className="columns-1 gap-4 md:columns-2 [&>*]:mb-4 [&>*]:break-inside-avoid">
            {shown.map((r) => (
              <div key={r.id} className="group relative">
                <ReviewCard r={r} />
                <div className="absolute right-3 top-3 flex gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                  <Btn size="icon-sm" onClick={() => setEditing({ quote: r.quote, name: r.name, source: r.source ?? '', rating: r.rating ?? 0, id: r.id })} aria-label={`Edit review from ${r.name}`}><Pencil className="size-3.5" /></Btn>
                  <Btn size="icon-sm" className="text-red-600" onClick={() => del(r)} aria-label={`Delete review from ${r.name}`}><Trash2 className="size-3.5" /></Btn>
                </div>
              </div>
            ))}
          </div>
        </TwoCol>
      )}
      {editing && <ReviewDrawer key={editing.id ?? 'new'} initial={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load() }} />}
    </>
  )
}
