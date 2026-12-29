import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import { Barcode, Download, Printer } from 'lucide-react'
import { Btn, Field, Section, Select, TextInput, Tip, TwoCol } from '@/components/dashboard/kit'
import { CURRENCIES, downloadBarcode, drawBarcode, parseIsbn, parsePrice } from '@/lib/barcode'

const attempt = (make) => { try { return [make(), ''] } catch (e) { return [null, e.message] } }

/**
 * The barcode for the back cover of a printed book: on the public page /isbn-barcode and in the dashboard under Books.
 * books: with an ISBN, to choose from; start: the one that is chosen first.
 */
export default function BarcodeMaker({ books = [], start }) {
  const first = start ?? books[0]
  const [bookId, setBookId] = useState(first?.id ?? '')
  const [isbn, setIsbn] = useState(first?.isbn ?? '')
  const [price, setPrice] = useState('')
  const [currency, setCurrency] = useState('USD')
  const [left, setLeft] = useState(Boolean(first)) // a half-typed number is no mistake yet
  const [busy, setBusy] = useState('')

  const [number, isbnError] = useMemo(() => (isbn.trim() ? attempt(() => parseIsbn(isbn)) : [null, '']), [isbn])
  const [cost, priceError] = useMemo(() => attempt(() => parsePrice(price, currency)), [price, currency])
  const drawing = useMemo(() => number && !priceError && drawBarcode(number, cost), [number, cost, priceError])
  const showIsbnError = left || isbn.replace(/\D/g, '').length >= 13 ? isbnError : ''

  const choose = (e) => {
    const book = books.find((b) => String(b.id) === e.target.value)
    setBookId(book?.id ?? '')
    setIsbn(book?.isbn ?? '')
    setLeft(Boolean(book))
  }
  const save = async (format) => {
    setBusy(format)
    try { await downloadBarcode(drawing, number, format); toast.success('Barcode downloaded', { description: 'Place it on your back cover at 100% size.' }) } catch (e) { toast.error('Could not make the file', { description: e.message }) }
    setBusy('')
  }

  return (
    <TwoCol aside={(
      <>
        <Tip icon={Printer} title="On your back cover"><p>Keep it at 100% size and leave the white edge around it, or shops may not be able to scan it.</p><p>Before you print a lot of copies, test it with a barcode app on your phone.</p></Tip>
        <Tip icon={Barcode} title="Do I need one?"><p>Only printed books do, an ebook does not. If you print with Amazon KDP, it can add the barcode for you.</p><p>Each printed edition has its own ISBN, so paperback and hardcover each get their own barcode.</p></Tip>
      </>
    )}>
      <Section title="Your book" desc="We only need the ISBN. The price is up to you.">
        <div className="grid gap-5 sm:grid-cols-2">
          {books.length > 0 && <Field label="Book" className="sm:col-span-2">{(id) => <Select id={id} value={bookId} onChange={choose}>{books.map((b) => <option key={b.id} value={b.id}>{b.title}</option>)}<option value="">Another ISBN</option></Select>}</Field>}
          <Field label="ISBN" required error={showIsbnError} hint="Type it with the hyphens to have them printed too." className="sm:col-span-2">{(id) => <TextInput id={id} inputMode="numeric" autoComplete="off" maxLength={30} placeholder="978-0-306-40615-7" error={showIsbnError} value={isbn} onBlur={() => setLeft(true)} onChange={(e) => { setIsbn(e.target.value); setBookId(''); setLeft(false) }} />}</Field>
          <Field label="Price" error={priceError} hint={cost?.tooHigh ? 'A barcode can hold 99.99 at most. Your price is still printed above it.' : 'Leave it empty for a barcode without a price.'}>{(id) => <TextInput id={id} inputMode="decimal" autoComplete="off" maxLength={12} placeholder="19.95" error={priceError} value={price} onChange={(e) => setPrice(e.target.value)} />}</Field>
          <Field label="Currency">{(id) => <Select id={id} value={currency} onChange={(e) => setCurrency(e.target.value)}>{CURRENCIES.map((c) => <option key={c}>{c}</option>)}</Select>}</Field>
        </div>
      </Section>

      <Section title="Your barcode" desc={drawing ? `${drawing.mm[0].toFixed(0)} × ${drawing.mm[1].toFixed(0)} mm when printed` : 'It appears here as soon as the ISBN is complete.'}>
        <div className="grid min-h-[220px] place-items-center rounded-2xl bg-[#F6F1E8] p-4 sm:p-8" aria-live="polite">
          {drawing
            ? <img src={`data:image/svg+xml,${encodeURIComponent(drawing.svg)}`} alt={`Barcode of ISBN ${number.formatted}${cost ? `, ${cost.label}` : ''}`} className="w-full max-w-[420px]" />
            : <Barcode className="size-14 text-ink/20" strokeWidth={1.25} aria-hidden />}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Btn variant="primary" icon={Download} disabled={!drawing} loading={busy === 'png'} onClick={() => save('png')}>Download PNG</Btn>
          <Btn disabled={!drawing} loading={busy === 'jpg'} onClick={() => save('jpg')}>JPG</Btn>
          <Btn disabled={!drawing} loading={busy === 'svg'} onClick={() => save('svg')}>SVG</Btn>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">PNG works in Canva and Word. A cover designer may prefer SVG.</p>
      </Section>
    </TwoCol>
  )
}
