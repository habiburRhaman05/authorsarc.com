import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { Barcode, Check, Download, LoaderCircle, X } from 'lucide-react'
import { Btn, Field, Section, Select, TextInput, TwoCol } from '@/components/dashboard/kit'
import { CURRENCIES, downloadBarcode, drawBarcode, parseIsbn, parsePrice } from '@/lib/barcode'

const attempt = (make) => { try { return [make(), ''] } catch (e) { return [null, e.message] } }

const EDITIONS = [['Paperback', true, 'its own ISBN'], ['Hardcover', true, 'its own ISBN'], ['Ebook', false, 'no barcode']]
const COVER_MM = 152.4 // a 6 inch wide book, so the barcode on it has its true size

/** The lower part of a back cover with the barcode in its usual corner, and what to know before printing. */
function BackCover({ drawing }) {
  return (
    <div className="grid overflow-hidden rounded-2xl border border-sand bg-white shadow-[0_1px_2px_rgba(25,26,34,.04)] sm:grid-cols-2 xl:grid-cols-1">
      <div className="flex min-h-[230px] items-start justify-center bg-[#FFE0D3] px-9 pb-7">
        <div className="relative h-full min-h-[204px] w-full max-w-[270px] rounded-b-[4px] bg-rust shadow-[0_16px_26px_-12px_rgba(25,26,34,.45)]">
          <div aria-hidden="true" className="absolute inset-y-0 right-0 w-[7px] rounded-br-[4px] bg-black/10" />
          <div aria-hidden="true" className="space-y-2 px-6 pt-6">
            {[100, 94, 98, 62].map((w) => <div key={w} className="h-1 rounded-full bg-white/55" style={{ width: `${w}%` }} />)}
          </div>
          <div className="absolute bottom-[14px] right-[21px]" style={{ width: `${((drawing ? drawing.mm[0] : 50) / COVER_MM) * 100}%` }}>
            {drawing
              ? <img src={`data:image/svg+xml,${encodeURIComponent(drawing.svg)}`} alt="Your barcode on a 6 by 9 inch back cover, at its true size" className="block w-full bg-white" />
              : <div className="grid aspect-[5/3] place-items-center bg-white"><Barcode className="size-9 text-ink/25" strokeWidth={1.25} aria-hidden /></div>}
          </div>
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="font-serif text-[20px] font-semibold leading-tight text-ink">On your back cover</h3>
        <ul className="mt-3 space-y-2 text-[14px] leading-snug text-ink/75">
          {['Place it at 100% size.', 'Keep the white edge around it.', 'Scan a test print with your phone.'].map((rule) => <li key={rule} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-rust" strokeWidth={2.75} aria-hidden />{rule}</li>)}
        </ul>
        <h3 className="mt-5 border-t border-sand pt-5 font-serif text-[20px] font-semibold leading-tight text-ink">Do I need one?</h3>
        <ul className="mt-2 divide-y divide-sand text-[14px]">
          {EDITIONS.map(([name, needed, note]) => (
            <li key={name} className="flex items-center gap-2.5 py-2">
              <span className={`grid size-5 shrink-0 place-items-center rounded-full ${needed ? 'bg-rust text-white' : 'bg-ink/10 text-ink/60'}`}>{needed ? <Check className="size-3" strokeWidth={3.5} aria-hidden /> : <X className="size-3" strokeWidth={3} aria-hidden />}</span>
              <span className="font-semibold text-ink">{name}<span className="sr-only">{needed ? ': yes,' : ': no,'}</span></span><span className="ml-auto text-ink/65">{note}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[13.5px] leading-snug text-ink/65">Printing with Amazon KDP? It can add the barcode for you.</p>
      </div>
    </div>
  )
}

/** What is blurred before the form: made-up bars, the same for everyone. The real barcode is not in the page until then. */
const FAKE = [3, 1, 2, 4, 1, 1, 3, 2, 1, 4, 2, 1, 1, 3, 2, 2, 4, 1, 3, 1, 1, 2, 4, 2, 1, 3, 1, 2, 3, 1]
function BlurredBarcode() {
  let x = 12
  return (
    <svg viewBox="0 0 170 110" aria-hidden="true" className="w-full max-w-[420px] select-none bg-white blur-[7px]">
      <rect x="30" y="7" width="110" height="7" />
      {FAKE.map((w, i) => { const bar = <rect key={i} x={x} y="20" width={w} height="72" />; x += w + 1 + ((i * 7) % 4) * 0.9; return bar })}
      <rect x="20" y="96" width="130" height="8" />
    </svg>
  )
}

/**
 * The barcode for the back cover of a printed book: on the public page /isbn-barcode and in the dashboard under Books.
 * books: with an ISBN, to choose from; start: the one that is chosen first.
 * unlock: the button that is shown over a blurred stand-in; while it is given, the real barcode is neither made nor shown.
 * note: a line above the finished barcode.
 * beforeDownload(svg): may refuse a download by throwing (the public page counts them there).
 */
export default function BarcodeMaker({ books = [], start, unlock, note, beforeDownload }) {
  const first = start ?? books[0]
  const [bookId, setBookId] = useState(first?.id ?? '')
  const [isbn, setIsbn] = useState(first?.isbn ?? '')
  const [price, setPrice] = useState('')
  const [currency, setCurrency] = useState('USD')
  const [left, setLeft] = useState(Boolean(first)) // a half-typed number is no mistake yet
  const [busy, setBusy] = useState('')

  const [number, isbnError] = useMemo(() => (isbn.trim() ? attempt(() => parseIsbn(isbn)) : [null, '']), [isbn])
  const [cost, priceError] = useMemo(() => attempt(() => parsePrice(price, currency)), [price, currency])
  const locked = Boolean(unlock)
  const complete = Boolean(number) && !priceError
  const drawing = useMemo(() => !locked && complete && drawBarcode(number, cost), [locked, complete, number, cost])
  const [step, setStep] = useState('') // while locked: '' | making | made
  useEffect(() => { setStep('') }, [isbn, price, currency])
  useEffect(() => {
    if (step !== 'making') return
    const timer = setTimeout(() => setStep('made'), 1500)
    return () => clearTimeout(timer)
  }, [step])
  const showIsbnError = left || isbn.replace(/\D/g, '').length >= 13 ? isbnError : ''

  const choose = (e) => {
    const book = books.find((b) => String(b.id) === e.target.value)
    setBookId(book?.id ?? '')
    setIsbn(book?.isbn ?? '')
    setLeft(Boolean(book))
  }
  const save = async (format) => {
    setBusy(format)
    try { await beforeDownload?.(drawing.svg); await downloadBarcode(drawing, number, format); toast.success('Barcode downloaded', { description: 'Place it on your back cover at 100% size.' }) } catch (e) { toast.error('Could not make the file', { description: e.message }) }
    setBusy('')
  }

  return (
    <TwoCol aside={<BackCover drawing={drawing} />}>
      <Section title="Your book" desc="We only need the ISBN. The price is up to you.">
        <div className="grid gap-5 sm:grid-cols-2">
          {books.length > 0 && <Field label="Book" className="sm:col-span-2">{(id) => <Select id={id} value={bookId} onChange={choose}>{books.map((b) => <option key={b.id} value={b.id}>{b.title}</option>)}<option value="">Another ISBN</option></Select>}</Field>}
          <Field label="ISBN" required error={showIsbnError} hint="Type it with the hyphens to have them printed too." className="sm:col-span-2">{(id) => <TextInput id={id} inputMode="numeric" autoComplete="off" maxLength={30} placeholder="978-0-306-40615-7" error={showIsbnError} value={isbn} onBlur={() => setLeft(true)} onChange={(e) => { setIsbn(e.target.value); setBookId(''); setLeft(false) }} />}</Field>
          <Field label="Price" error={priceError} hint={cost?.tooHigh ? 'A barcode can hold 99.99 at most. Your price is still printed above it.' : 'Leave it empty for a barcode without a price.'}>{(id) => <TextInput id={id} inputMode="decimal" autoComplete="off" maxLength={12} placeholder="19.95" error={priceError} value={price} onChange={(e) => setPrice(e.target.value)} />}</Field>
          <Field label="Currency">{(id) => <Select id={id} value={currency} onChange={(e) => setCurrency(e.target.value)}>{CURRENCIES.map((c) => <option key={c}>{c}</option>)}</Select>}</Field>
        </div>
      </Section>

      <Section title="Your barcode" desc={drawing ? `${drawing.mm[0].toFixed(0)} × ${drawing.mm[1].toFixed(0)} mm when printed` : locked ? 'Type your ISBN, then generate the barcode.' : 'It appears here as soon as the ISBN is complete.'}>
        {drawing && note && <p role="status" className="mb-4 font-serif text-[19px] font-semibold leading-snug text-ink">{note}</p>}
        <div className="grid min-h-[220px] place-items-center rounded-2xl bg-[#F6F1E8] p-4 sm:p-8" aria-live={locked ? 'off' : 'polite'}>
          {locked && step === 'made' ? (
            <div className="relative grid w-full place-items-center">
              <BlurredBarcode />
              <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 text-center">
                <p role="status" className="rounded-full bg-white px-4 py-1.5 font-serif text-[18px] font-semibold text-ink">Your barcode is ready</p>
                {unlock}
              </div>
            </div>
          ) : locked && step === 'making' ? (
            <p role="status" className="flex items-center gap-3 text-[16px] font-medium text-ink/75"><LoaderCircle className="size-6 animate-spin text-rust" aria-hidden />Making your barcode…</p>
          ) : drawing
            ? <img src={`data:image/svg+xml,${encodeURIComponent(drawing.svg)}`} alt={`Barcode of ISBN ${number.formatted}${cost ? `, ${cost.label}` : ''}`} className="w-full max-w-[420px]" />
            : <Barcode className="size-14 text-ink/20" strokeWidth={1.25} aria-hidden />}
        </div>
        {locked ? (step !== 'made' && <Btn variant="primary" icon={Barcode} className="mt-5" disabled={!complete || step === 'making'} onClick={() => setStep('making')}>Generate my barcode</Btn>) : <>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Btn variant="primary" icon={Download} disabled={!drawing} loading={busy === 'png'} onClick={() => save('png')}>Download PNG</Btn>
          <Btn disabled={!drawing} loading={busy === 'jpg'} onClick={() => save('jpg')}>JPG</Btn>
          <Btn disabled={!drawing} loading={busy === 'svg'} onClick={() => save('svg')}>SVG</Btn>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">PNG works in Canva and Word. A cover designer may prefer SVG.</p>
        </>}
      </Section>
    </TwoCol>
  )
}
