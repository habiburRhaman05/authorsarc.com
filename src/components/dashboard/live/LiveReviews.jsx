import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Loader2, Pencil, Plus, Quote, Star, Trash2 } from 'lucide-react'
import { addReview, editReview, myReviews, removeReview } from '@/lib/api'
import { Modal, Panel } from '../parts'

const EMPTY = { quote: '', name: '', source: '', rating: 0 }

function Stars({ value, onChange }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" aria-label={`${n} star${n > 1 ? 's' : ''}`} onClick={() => onChange(value === n ? 0 : n)}>
          <Star className={`size-5 ${n <= value ? 'fill-gold text-gold' : 'text-sand'}`} />
        </button>
      ))}
      <span className="ml-2 text-xs text-muted-foreground">{value ? `${value} of 5` : 'No stars'}</span>
    </div>
  )
}

function ReviewForm({ initial, onDone }) {
  const [v, setV] = useState(initial)
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })
  const input = 'w-full rounded-xl border border-input px-3 py-2 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10'
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      const body = { quote: v.quote.trim(), name: v.name.trim(), source: v.source.trim(), rating: v.rating || null }
      if (initial.id) await editReview(initial.id, body); else await addReview(body)
      toast.success(initial.id ? 'Review updated' : 'Review added', { description: 'It shows on your website within a minute.' })
      onDone(true)
    } catch (err) {
      toast.error('Could not save the review', { description: err.message })
      setBusy(false)
    }
  }
  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <textarea required rows={4} maxLength={1200} placeholder="What they said *" value={v.quote} onChange={set('quote')} className={input} />
        <p className="mt-1 text-right text-[11px] text-muted-foreground">{v.quote.length}/1200 · short quotes look best</p>
      </div>
      <input required maxLength={120} placeholder="Name * (e.g. Mara Ellis)" value={v.name} onChange={set('name')} className={input} />
      <input maxLength={160} placeholder="Who they are (e.g. Books editor, The Quiet Shelf)" value={v.source} onChange={set('source')} className={input} />
      <Stars value={v.rating} onChange={(rating) => setV({ ...v, rating })} />
      <button type="submit" disabled={busy} className="flex h-11 w-full items-center justify-center rounded-xl bg-primary text-sm font-semibold text-white disabled:opacity-60">
        {busy ? <Loader2 className="size-4 animate-spin" /> : 'Save review'}
      </button>
    </form>
  )
}

/** Reviews and praise shown on the website (About the Book page), managed like books. */
export default function LiveReviews() {
  const [list, setList] = useState(null)
  const [editing, setEditing] = useState(null)
  const load = () => myReviews().then((d) => setList(d.reviews)).catch((e) => { setList([]); toast.error(e.message) })
  useEffect(() => { load() }, [])
  const close = (changed) => { setEditing(null); if (changed) load() }
  const del = async (r) => {
    if (!window.confirm(`Delete the review from ${r.name}?`)) return
    try { await removeReview(r.id); toast.success('Review deleted'); load() } catch (e) { toast.error(e.message) }
  }
  return (
    <section className="mt-10">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl">Reviews</h2>
          <p className="text-sm text-muted-foreground">Praise from readers, critics and fellow authors. Shown on your website's About the Book page.</p>
        </div>
        <button type="button" onClick={() => setEditing({})} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-white"><Plus className="size-4" />Add review</button>
      </div>
      {!list ? (
        <div className="flex justify-center p-8"><Loader2 className="size-5 animate-spin text-muted-foreground" /></div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.length === 0 && <Panel className="p-8 text-sm text-muted-foreground">No reviews yet. Add a few lines of praise from readers or critics.</Panel>}
          {list.map((r) => (
            <Panel key={r.id} className="flex flex-col p-4">
              <Quote className="size-4 text-gold" />
              <p className="mt-2 line-clamp-4 font-serif text-base italic leading-snug">{r.quote}</p>
              <p className="mt-3 text-sm font-semibold">{r.name}</p>
              {r.source && <p className="text-xs text-muted-foreground">{r.source}</p>}
              {r.rating > 0 && <p className="mt-1 flex gap-0.5">{Array.from({ length: r.rating }, (_, i) => <Star key={i} className="size-3.5 fill-gold text-gold" />)}</p>}
              <div className="mt-auto flex gap-2 pt-3">
                <button type="button" onClick={() => setEditing(r)} className="inline-flex h-8 items-center gap-1 rounded-full border border-sand px-3 text-xs font-semibold"><Pencil className="size-3" />Edit</button>
                <button type="button" onClick={() => del(r)} className="inline-flex h-8 items-center gap-1 rounded-full border border-sand px-3 text-xs font-semibold text-red-600"><Trash2 className="size-3" />Delete</button>
              </div>
            </Panel>
          ))}
        </div>
      )}
      <Modal open={Boolean(editing)} onClose={() => close(false)} title={editing?.id ? 'Edit review' : 'Add a review'} desc="Shown on your website.">
        {editing && <ReviewForm key={editing.id ?? 'new'} initial={editing.id ? { quote: editing.quote, name: editing.name, source: editing.source ?? '', rating: editing.rating ?? 0, id: editing.id } : EMPTY} onDone={close} />}
      </Modal>
    </section>
  )
}
