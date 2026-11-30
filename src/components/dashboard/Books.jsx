import { useState } from 'react'
import { BookPlus, ExternalLink, Link2, Pencil, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { D, dashBooks } from '@/data'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Modal, Panel } from './parts'

const STATUS = {
  Published: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Draft: 'bg-amber-50 text-amber-700 ring-amber-200',
}

export default function Books({ addOpen, setAddOpen }) {
  const [books, setBooks] = useState(() => dashBooks.map(([title, format, status, links, img]) => ({ title, format, status, links, img: D[img].img })))
  const [filter, setFilter] = useState('All')
  const [draft, setDraft] = useState({ title: '', format: '', status: 'Draft' })
  const [err, setErr] = useState('')

  const shown = books.filter((b) => filter === 'All' || b.status === filter)

  const add = (e) => {
    e.preventDefault()
    if (draft.title.trim().length < 2) { setErr('Give your book a title (at least 2 characters).'); return }
    setBooks((b) => [...b, { title: draft.title.trim(), format: draft.format.trim() || 'Format to be added', status: draft.status, links: 0, img: null }])
    toast.success('Book added', { description: `“${draft.title.trim()}” is now in your catalog (demo only).` })
    setDraft({ title: '', format: '', status: 'Draft' }); setErr(''); setAddOpen(false)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-sand bg-white p-1" role="group" aria-label="Filter books">
          {['All', 'Published', 'Draft'].map((s) => (
            <button key={s} type="button" aria-pressed={filter === s} onClick={() => setFilter(s)} className={cn('rounded-full px-4 py-1.5 text-xs font-semibold transition', filter === s ? 'bg-ink text-white shadow' : 'text-muted-foreground hover:text-ink')}>
              {s} <span className="opacity-60">{s === 'All' ? books.length : books.filter((b) => b.status === s).length}</span>
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">Each published book gets its own page with buy buttons.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((b, i) => (
          <Panel key={b.title + i} className="group flex gap-4 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(11,20,38,.45)] animate-in fade-in slide-in-from-bottom-2" style={{ animationDelay: `${i * 50}ms`, animationFillMode: 'both' }}>
            <div className="relative h-32 w-[86px] shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-forest to-ink shadow-[6px_10px_20px_-8px_rgba(0,0,0,.45)] transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-105">
              {b.img ? <img src={b.img} alt={`${b.title} cover`} className="size-full object-cover" /> : <span className="grid size-full place-items-center p-2 text-center font-serif text-xs leading-tight text-white/80">{b.title}</span>}
              <span className="absolute inset-y-0 left-0 w-1.5 bg-black/20" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-serif text-xl leading-tight">{b.title}</h4>
                <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ring-1 ring-inset', STATUS[b.status])}>{b.status}</span>
              </div>
              <p className="mt-1 truncate text-xs text-muted-foreground">{b.format}</p>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground"><Link2 className="size-3.5 text-primary" />{b.links} retailer {b.links === 1 ? 'link' : 'links'}</p>
              <div className="mt-auto flex gap-1.5 pt-3">
                <button type="button" onClick={() => toast('Editing is coming soon', { description: 'This demo doesn’t save book changes yet.' })} className="inline-flex items-center gap-1 rounded-full border border-sand px-3 py-1.5 text-xs font-semibold transition hover:border-ink"><Pencil className="size-3" />Edit</button>
                {b.status === 'Published' && <a href="https://authorsarc.com/classic-home" target="_blank" rel="noopener" className="inline-flex items-center gap-1 rounded-full border border-sand px-3 py-1.5 text-xs font-semibold transition hover:border-ink"><ExternalLink className="size-3" />View page</a>}
              </div>
            </div>
          </Panel>
        ))}
        <button type="button" onClick={() => setAddOpen(true)} className="group grid min-h-[160px] place-items-center rounded-2xl border-2 border-dashed border-sand bg-white/50 p-6 text-center transition-all duration-300 hover:border-primary hover:bg-accent/50">
          <span>
            <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-secondary text-muted-foreground transition group-hover:bg-primary group-hover:text-white"><Plus className="size-5" /></span>
            <span className="mt-3 block text-sm font-semibold">Add a new book</span>
            <span className="mt-0.5 block text-xs text-muted-foreground">Title, format and status</span>
          </span>
        </button>
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add a book" desc="Start with the basics. You can add covers and retailer links later.">
        <form onSubmit={add} noValidate className="space-y-4">
          <label className="block text-[13px] font-semibold">Book title <span className="text-primary">*</span>
            <Input autoFocus value={draft.title} onChange={(e) => { setDraft({ ...draft, title: e.target.value }); setErr('') }} placeholder="The Next Great Novel" aria-invalid={!!err} className="mt-2" />
          </label>
          {err && <p role="alert" className="-mt-2 text-xs font-medium text-destructive">{err}</p>}
          <label className="block text-[13px] font-semibold">Format <span className="font-normal text-muted-foreground">(optional)</span>
            <Input value={draft.format} onChange={(e) => setDraft({ ...draft, format: e.target.value })} placeholder="Paperback · eBook" className="mt-2" />
          </label>
          <div>
            <p className="text-[13px] font-semibold">Status</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {['Draft', 'Published'].map((s) => (
                <button key={s} type="button" aria-pressed={draft.status === s} onClick={() => setDraft({ ...draft, status: s })} className={cn('rounded-xl border px-4 py-3 text-sm font-semibold transition', draft.status === s ? 'border-primary bg-accent text-rustdeep ring-2 ring-primary/20' : 'border-input hover:border-ink/30')}>{s}</button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button type="submit"><BookPlus />Add book</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
