'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Barcode, BookOpen, Info, Pencil, Plus, Sparkles, Star, Trash2 } from 'lucide-react'
import { addBook, editBook, featureBook, removeBook } from '@/features/dashboard/api'
import { cn } from '@/lib/utils'
import BarcodeMaker from '@/components/tools/BarcodeMaker'
import ImageUpload from '@/features/dashboard/components/ImageUpload'
import { Badge, Btn, Card, Drawer, EmptyState, Field, PageHeader, Section, Select, SubTabs, TextArea, TextInput, Tip, TwoCol, useConfirm } from '@/components/dashboard/kit'
import { SiteField, SiteGate } from '@/features/dashboard/components/site'

const EMPTY = { title: '', subtitle: '', isbn: '', amazonUrl: '', coverUrl: '', backCoverUrl: '', shortDescription: '', description: '', genre: '', status: 'published', releaseDate: '' }
const STATUS = { published: ['Published', 'green'], preorder: ['Pre-order', 'blue'], draft: ['Draft', 'neutral'] }
const withScheme = (url) => (url && !/^https?:\/\//i.test(url) ? `https://${url}` : url)
const clean = (b) => Object.fromEntries(Object.keys(EMPTY).map((k) => [k, (b[k] ?? '').toString()]))

function validate(b) {
  const e = {}
  if (!b.title.trim()) e.title = 'Give the book a title.'
  const isbn = b.isbn.replace(/[\s-]/g, '')
  if (isbn && !/^(\d{9}[\dXx]|\d{13})$/.test(isbn)) e.isbn = 'An ISBN has 10 or 13 digits.'
  if (b.amazonUrl.trim()) {
    try { const u = new URL(withScheme(b.amazonUrl.trim())); if (!/(^|\.)(amazon\.[a-z.]+|amzn\.[a-z]+|a\.co)$/i.test(u.hostname)) e.amazonUrl = 'Use an Amazon link (amazon.com/dp/…).' } catch { e.amazonUrl = 'That is not a valid link.' }
  }
  if (b.status === 'preorder' && !b.releaseDate) e.releaseDate = 'Pre-orders need a release date.'
  return e
}

function BookDrawer({ initial, onClose, onSaved }) {
  const [b, setB] = useState(initial)
  const [tried, setTried] = useState(false)
  const [busy, setBusy] = useState(false)
  const errors = tried ? validate(b) : {}
  const set = (k) => (e) => setB((p) => ({ ...p, [k]: e.target.value }))
  const isNew = !initial.id

  const submit = async (e) => {
    e?.preventDefault()
    setTried(true)
    const errs = validate(b)
    if (Object.keys(errs).length) { toast.error('Check the highlighted fields'); return }
    setBusy(true)
    try {
      const body = Object.fromEntries(Object.entries(b).filter(([k]) => k !== 'id').map(([k, x]) => [k, typeof x === 'string' ? x.trim() : x ?? '']))
      body.amazonUrl = withScheme(body.amazonUrl)
      if (isNew) await addBook(body); else await editBook(initial.id, body)
      toast.success(isNew ? 'Book added' : 'Book updated', { description: `“${body.title}” is saved to your catalog.` })
      onSaved()
    } catch (err) {
      toast.error('Could not save the book', { description: err.message })
      setBusy(false)
    }
  }

  return (
    <Drawer open onClose={onClose} title={isNew ? 'Add a book' : 'Edit book'} desc={isNew ? 'It appears on your Books page.' : b.title}
      footer={<><Btn onClick={onClose}>Cancel</Btn><Btn variant="primary" loading={busy} onClick={submit}>{isNew ? 'Add book' : 'Save changes'}</Btn></>}>
      <form onSubmit={submit} noValidate className="space-y-8">
        <fieldset className="space-y-5">
          <legend className="mb-4 text-xs font-semibold uppercase tracking-[.14em] text-muted-foreground">Details</legend>
          <Field label="Title" required error={errors.title}>{(id) => <TextInput id={id} autoFocus={isNew} maxLength={160} value={b.title} onChange={set('title')} error={errors.title} />}</Field>
          <Field label="Subtitle">{(id) => <TextInput id={id} maxLength={200} value={b.subtitle} onChange={set('subtitle')} />}</Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Status">{(id) => <Select id={id} value={b.status} onChange={set('status')}><option value="published">Published</option><option value="preorder">Pre-order</option><option value="draft">Draft (hidden)</option></Select>}</Field>
            <Field label="Release date" error={errors.releaseDate}>{(id) => <TextInput id={id} type="date" value={b.releaseDate} onChange={set('releaseDate')} error={errors.releaseDate} />}</Field>
            <Field label="Genre">{(id) => <TextInput id={id} maxLength={80} placeholder="e.g. Historical fiction" value={b.genre} onChange={set('genre')} />}</Field>
            <Field label="ISBN" error={errors.isbn}>{(id) => <TextInput id={id} maxLength={20} inputMode="numeric" placeholder="978…" value={b.isbn} onChange={set('isbn')} error={errors.isbn} />}</Field>
          </div>
          <Field label="Amazon link" hint="Your affiliate tag is added for you." error={errors.amazonUrl}>{(id) => <TextInput id={id} inputMode="url" maxLength={500} placeholder="amazon.com/dp/…" value={b.amazonUrl} onChange={set('amazonUrl')} error={errors.amazonUrl} />}</Field>
        </fieldset>
        <fieldset>
          <legend className="mb-4 text-xs font-semibold uppercase tracking-[.14em] text-muted-foreground">Covers</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-sand p-4"><ImageUpload kind="cover" label="Front cover" value={b.coverUrl} onChange={(url) => setB((p) => ({ ...p, coverUrl: url }))} /></div>
            <div className="rounded-2xl border border-sand p-4"><ImageUpload kind="backCover" label="Back cover" removable value={b.backCoverUrl} onChange={(url) => setB((p) => ({ ...p, backCoverUrl: url }))} /></div>
          </div>
        </fieldset>
        <fieldset className="space-y-5">
          <legend className="mb-4 text-xs font-semibold uppercase tracking-[.14em] text-muted-foreground">Description</legend>
          <Field label="Short description" hint="Shown on the book card." count={b.shortDescription.length} max={400}>{(id) => <TextArea id={id} rows={3} maxLength={400} value={b.shortDescription} onChange={set('shortDescription')} />}</Field>
          <Field label="Full description" count={b.description.length} max={2500}>{(id) => <TextArea id={id} rows={7} maxLength={2500} value={b.description} onChange={set('description')} />}</Field>
        </fieldset>
        <button type="submit" className="hidden" />
      </form>
    </Drawer>
  )
}

function BookCard({ book, featured, showFeature, onEdit, onFeature, onBarcode, onDelete }) {
  const [label, tone] = STATUS[book.status] ?? [book.status, 'neutral']
  return (
    <Card className={cn('group flex gap-5 p-4 transition hover:shadow-[0_14px_32px_-20px_rgba(25,26,34,.35)] sm:p-5', featured && 'ring-2 ring-gold/60')}>
      <button type="button" onClick={onEdit} className="relative h-[150px] w-[100px] shrink-0 overflow-hidden rounded-lg bg-[#F6F1E8] shadow-[0_10px_20px_-10px_rgba(25,26,34,.45)]" aria-label={`Edit ${book.title}`}>
        {book.coverUrl ? <img src={book.coverUrl} alt="" className="size-full object-cover" /> : <span className="grid size-full place-items-center text-muted-foreground"><BookOpen className="size-6" /></span>}
      </button>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap gap-1.5">
          <Badge tone={tone}>{label}</Badge>
          {featured && <Badge tone="gold"><Star className="size-3 fill-current" />Featured</Badge>}
        </div>
        <p className="mt-2 line-clamp-2 font-serif text-lg leading-snug text-ink">{book.title}</p>
        {book.subtitle && <p className="mt-0.5 line-clamp-1 text-[13px] text-muted-foreground">{book.subtitle}</p>}
        <p className="mt-1 text-xs text-muted-foreground">{[book.genre, book.releaseDate && new Date(book.releaseDate).getFullYear()].filter(Boolean).join(' · ')}</p>
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-3">
          <Btn size="sm" icon={Pencil} onClick={onEdit}>Edit</Btn>
          {showFeature && !featured && <Btn size="sm" variant="ghost" icon={Star} onClick={onFeature}>Feature</Btn>}
          {book.isbn && <Btn size="sm" variant="ghost" icon={Barcode} onClick={onBarcode}>Barcode</Btn>}
          <Btn size="icon-sm" variant="danger-ghost" onClick={onDelete} aria-label={`Delete ${book.title}`} className="ml-auto"><Trash2 className="size-3.5" /></Btn>
        </div>
      </div>
    </Card>
  )
}

function Library({ books, limit, interval, reload, goTo, addSignal, onBarcode }) {
  const confirm = useConfirm()
  const [editing, setEditing] = useState(null)
  const atLimit = books.length >= limit
  const featuredId = (books.find((b) => b.featured) ?? books[0])?.id
  useEffect(() => { if (addSignal && !atLimit) setEditing(EMPTY) }, [addSignal]) // eslint-disable-line react-hooks/exhaustive-deps

  const del = async (b) => {
    const ok = await confirm({ title: `Delete “${b.title}”?`, desc: 'It is removed from your catalog and your website. This cannot be undone.', confirmLabel: 'Delete book', tone: 'danger' })
    if (!ok) return
    const t = toast.loading('Deleting…')
    try { await removeBook(b.id); toast.success('Book deleted', { id: t }); reload() } catch (e) { toast.error('Could not delete the book', { id: t, description: e.message }) }
  }
  const feature = async (b) => {
    const t = toast.loading('Updating your website…')
    try { await featureBook(b.id); toast.success(`“${b.title}” is now featured`, { id: t, description: 'It leads your home page and About the Book page.' }); reload() } catch (e) { toast.error('Could not change the featured book', { id: t, description: e.message }) }
  }

  return (
    <TwoCol aside={<>
      {limit < 50 && (
        <Card className="p-5">
          <p className="text-sm font-semibold">Books on your plan</p>
          <p className="mt-2 font-serif text-3xl tabular-nums">{books.length}<span className="font-sans text-base text-muted-foreground"> / {limit}</span></p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#F1EADF]"><div className={cn('h-full rounded-full transition-all', atLimit ? 'bg-amber-500' : 'bg-primary')} style={{ width: `${Math.min(100, (books.length / limit) * 100)}%` }} /></div>
          <p className="mt-3 text-xs text-muted-foreground">{atLimit ? 'You have reached the limit of the ' : 'Up to 3 books on the '}{interval === 'month' ? 'monthly' : 'current'} plan. Yearly plans include unlimited books.</p>
          <Btn size="sm" className="mt-4" onClick={() => goTo('account')}>See plans</Btn>
        </Card>
      )}
      <Tip icon={Star} title="Your featured book"><p>The featured book leads your home page and the About the Book page. Choose it with <b>Feature</b> on any book.</p></Tip>
    </>}>
      {books.length === 0 ? (
        <Card><EmptyState icon={BookOpen} title="Add your first book" action={<Btn variant="primary" icon={Plus} onClick={() => setEditing(EMPTY)}>Add a book</Btn>}>Your books appear on your website’s Books page, with covers and buy links.</EmptyState></Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {books.map((b) => <BookCard key={b.id} book={b} featured={b.id === featuredId && books.length > 1} showFeature={books.length > 1} onEdit={() => setEditing({ ...clean(b), id: b.id })} onFeature={() => feature(b)} onBarcode={() => onBarcode(b)} onDelete={() => del(b)} />)}
          {!atLimit && (
            <button type="button" onClick={() => setEditing(EMPTY)} className="flex min-h-[190px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-sand text-sm font-semibold text-muted-foreground transition hover:border-primary/50 hover:bg-white hover:text-primary">
              <Plus className="size-6" /><span className="mt-2">Add a book</span>
            </button>
          )}
        </div>
      )}
      {editing && <BookDrawer key={editing.id ?? 'new'} initial={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); reload() }} />}
    </TwoCol>
  )
}

function FeaturedTexts() {
  return (
    <SiteGate>
      <TwoCol aside={<Tip icon={Info} title="How this works"><p>These texts are what your home page and About the Book page show for your featured book.</p><p>Choosing a different featured book fills the title, cover and descriptions from that book.</p></Tip>}>
        <Section title="Book basics" desc="Title, cover and where to buy.">
          <div className="grid gap-5 md:grid-cols-2">
            <SiteField label="Book Title" />
            <SiteField label="Book Subtitle" />
            <SiteField label="Book Genre" />
            <SiteField label="Isbn" />
            <SiteField label="Amazon Affiliate Url" className="md:col-span-2" />
            <SiteField label="Book Cover Url" />
            <SiteField label="Book Back Cover Url" />
          </div>
        </Section>
        <Section title="Story" desc="How the book is described on your site.">
          <div className="space-y-5">
            <SiteField label="Book Blurb Short" />
            <SiteField label="Book Description Long" />
            <SiteField label="Book Highlights" />
          </div>
        </Section>
        <Section title="Extras" desc="Optional details that make the book page richer.">
          <div className="grid gap-5 md:grid-cols-2">
            <SiteField label="Book Quote" className="md:col-span-2" />
            <SiteField label="Book Praise" className="md:col-span-2" />
            <SiteField label="Book Rating" />
            <SiteField label="Book Formats" />
          </div>
        </Section>
      </TwoCol>
    </SiteGate>
  )
}

export default function BooksPage({ data, reload, goTo, sub, setSub }) {
  const tab = ['featured', 'barcode'].includes(sub) ? sub : 'library'
  const [barcodeOf, setBarcodeOf] = useState(null)
  const limit = data.bookLimit ?? 3
  const [addSignal, setAddSignal] = useState(0)
  const atLimit = data.books.length >= limit
  return (
    <>
      <PageHeader title="Books" desc="Your catalog, and the book your website puts first."
        actions={tab === 'library' && data.books.length > 0 && <Btn variant="primary" icon={Plus} disabled={atLimit} title={atLimit ? 'Book limit reached for your plan' : undefined} onClick={() => setAddSignal((n) => n + 1)}>Add book</Btn>}>
        <SubTabs items={[['library', 'All books', data.books.length], ['featured', <span key="f" className="inline-flex items-center gap-1.5"><Sparkles className="size-3.5" />Featured book page</span>], ['barcode', <span key="b" className="inline-flex items-center gap-1.5"><Barcode className="size-3.5" />ISBN barcode</span>]]} value={tab} onChange={(next) => { setBarcodeOf(null); setSub(next) }} />
      </PageHeader>
      {tab === 'library'
        ? <Library books={data.books} limit={limit} interval={data.billing.interval} reload={reload} goTo={goTo} addSignal={addSignal} onBarcode={(b) => { setBarcodeOf(b); setSub('barcode') }} />
        : tab === 'featured' ? <FeaturedTexts /> : <BarcodeMaker books={data.books.filter((b) => b.isbn)} start={barcodeOf} />}
      {tab === 'library' && <p className="mt-6 text-[14px] text-ink/65">Formatting your next book for print? <a href="/6x9temp" target="_blank" rel="noopener" className="font-semibold text-rustdeep underline underline-offset-2">Get the free 6×9 Word template</a></p>}
    </>
  )
}
