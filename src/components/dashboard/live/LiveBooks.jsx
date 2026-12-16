import { Link } from 'react-router-dom'
import { useState } from 'react'
import { toast } from 'sonner'
import { BookOpen, Loader2, Pencil, Star, Trash2 } from 'lucide-react'
import { addBook, editBook, featureBook, removeBook } from '@/lib/api'
import { Modal, Panel } from '../parts'
import ImageUpload from './ImageUpload'

const EMPTY = { title: '', subtitle: '', isbn: '', amazonUrl: '', coverUrl: '', backCoverUrl: '', shortDescription: '', description: '', genre: '', status: 'published', releaseDate: '' }
// "amazon.com/dp/…" or "www.amazon.com/…" typed without https:// is still a link.
const withScheme = (url) => (url && !/^https?:\/\//i.test(url) ? `https://${url}` : url)
const clean = (b) => Object.fromEntries(Object.entries(EMPTY).map(([k]) => [k, (b[k] ?? '').toString()]))

function BookForm({ initial, onDone }) {
  const [v, setV] = useState(initial)
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })
  const input = 'w-full rounded-xl border border-input px-3 py-2 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10'
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      const body = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typeof x === 'string' ? x.trim() : x == null ? '' : x]))
      if (typeof body.amazonUrl === 'string') body.amazonUrl = withScheme(body.amazonUrl)
      if (initial.id) await editBook(initial.id, body); else await addBook(body)
      toast.success(initial.id ? 'Book updated' : 'Book added')
      onDone(true)
    } catch (err) {
      toast.error('Could not save the book', { description: err.message })
      setBusy(false)
    }
  }
  return (
    <form onSubmit={submit} className="space-y-3">
      <input required maxLength={160} placeholder="Title *" value={v.title} onChange={set('title')} className={input} />
      <input maxLength={200} placeholder="Subtitle" value={v.subtitle} onChange={set('subtitle')} className={input} />
      <div className="grid gap-3 sm:grid-cols-2">
        <select value={v.status} onChange={set('status')} className={input}>
          <option value="published">Published</option><option value="preorder">Pre-order</option><option value="draft">Draft</option>
        </select>
        <input type="date" value={v.releaseDate} onChange={set('releaseDate')} className={input} aria-label="Release date" />
        <input maxLength={20} placeholder="ISBN" value={v.isbn} onChange={set('isbn')} className={input} />
        <input maxLength={80} placeholder="Genre" value={v.genre} onChange={set('genre')} className={input} />
      </div>
      <input type="text" inputMode="url" maxLength={500} placeholder="Amazon link (amazon.com/dp/…). Your affiliate tag is added for you" value={v.amazonUrl} onChange={set('amazonUrl')} className={input} />
      <div className="grid gap-3 sm:grid-cols-2">
        <ImageUpload kind="cover" label="Front cover" value={v.coverUrl} onChange={(url) => setV((p) => ({ ...p, coverUrl: url }))} />
        <ImageUpload kind="backCover" label="Back cover" value={v.backCoverUrl} onChange={(url) => setV((p) => ({ ...p, backCoverUrl: url }))} />
      </div>
      <div>
        <textarea rows={3} maxLength={400} placeholder="Short description (shown on your book card)" value={v.shortDescription} onChange={set('shortDescription')} className={input} />
        <p className="mt-1 text-right text-[11px] text-muted-foreground">{v.shortDescription.length}/400</p>
      </div>
      <textarea rows={4} maxLength={2500} placeholder="Description" value={v.description} onChange={set('description')} className={input} />
      <button type="submit" disabled={busy} className="flex h-11 w-full items-center justify-center rounded-xl bg-primary text-sm font-semibold text-white disabled:opacity-60">
        {busy ? <Loader2 className="size-4 animate-spin" /> : 'Save book'}
      </button>
    </form>
  )
}

export default function LiveBooks({ books, limit, interval, addOpen, setAddOpen, reload }) {
  const [editing, setEditing] = useState(null)
  const close = (changed) => { setEditing(null); setAddOpen(false); if (changed) reload() }
  const del = async (b) => {
    if (!window.confirm(`Delete “${b.title}”?`)) return
    try { await removeBook(b.id); toast.success('Book deleted'); reload() } catch (e) { toast.error(e.message) }
  }
  // The highlighted book: the one marked, or the first until the author picks one.
  const featuredId = (books.find((b) => b.featured) ?? books[0])?.id
  const feature = async (b) => {
    try { await featureBook(b.id); toast.success(`“${b.title}” is now your featured book`, { description: 'It leads your website\'s home page and About the Book page.' }); reload() } catch (e) { toast.error(e.message) }
  }
  return (
    <>
      {books.length > 1 && (
        <p className="mb-4 flex items-center gap-2 rounded-2xl border border-sand bg-white px-4 py-3 text-sm text-muted-foreground"><Star className="size-4 shrink-0 fill-gold text-gold" />Your <b className="text-ink">featured book</b> is highlighted on your website: the home page hero and the About the Book page. Tap the star on a book to choose it.</p>
      )}
      {limit < 50 && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sand bg-white px-4 py-3 text-sm">
          <span><b>{books.length} of {limit}</b> books used on the {interval === 'month' ? 'monthly' : 'current'} plan.{books.length >= limit && ' Switch to a yearly plan for unlimited books.'}</span>
          <Link to="/dashboard?tab=account" className="font-semibold text-rust underline">Plans</Link>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {books.length === 0 && <Panel className="p-8 text-sm text-muted-foreground">No books yet. Add your first one.</Panel>}
        {books.map((b) => (
          <Panel key={b.id} className={`flex gap-4 p-4 ${b.id === featuredId && books.length > 1 ? 'ring-2 ring-gold/70' : ''}`}>
            {b.coverUrl ? <img src={b.coverUrl} alt="" className="h-28 w-20 shrink-0 rounded-lg object-cover" /> : <span className="grid h-28 w-20 shrink-0 place-items-center rounded-lg bg-sand"><BookOpen className="size-5 text-muted-foreground" /></span>}
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="font-serif text-lg leading-tight">{b.title}</p>
              {b.subtitle && <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{b.subtitle}</p>}
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="w-fit rounded-full bg-secondary px-2 py-0.5 text-[11px] font-semibold capitalize">{b.status}</span>
                {b.id === featuredId && <span className="inline-flex w-fit items-center gap-1 rounded-full bg-gold/25 px-2 py-0.5 text-[11px] font-semibold text-[#8A6410]"><Star className="size-3 fill-current" />Featured</span>}
              </div>
              <div className="mt-auto flex gap-2 pt-3">
                {b.id !== featuredId && <button type="button" onClick={() => feature(b)} className="inline-flex h-8 items-center gap-1 rounded-full border border-gold/60 bg-gold/10 px-3 text-xs font-semibold text-[#8A6410]"><Star className="size-3" />Feature</button>}
                <button type="button" onClick={() => setEditing(b)} className="inline-flex h-8 items-center gap-1 rounded-full border border-sand px-3 text-xs font-semibold"><Pencil className="size-3" />Edit</button>
                <button type="button" onClick={() => del(b)} className="inline-flex h-8 items-center gap-1 rounded-full border border-sand px-3 text-xs font-semibold text-red-600"><Trash2 className="size-3" />Delete</button>
              </div>
            </div>
          </Panel>
        ))}
      </div>
      <Modal open={addOpen || Boolean(editing)} onClose={() => close(false)} title={editing ? 'Edit book' : 'Add a book'} desc="Saved to your catalog.">
        {(addOpen || editing) && <BookForm key={editing?.id ?? 'new'} initial={editing ? { ...clean(editing), id: editing.id } : EMPTY} onDone={close} />}
      </Modal>
    </>
  )
}
