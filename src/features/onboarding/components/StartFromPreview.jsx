import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Loader2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useSettings } from '@/content/ContentProvider'
import { findDemo } from '../api'
import { previewParams } from '../sneakPeek'

const EMAIL = /^[^\s@/]+@[^\s@/]+\.[^\s@/]+$/

/**
 * "Already have a demo?": the email used in the Sneak Peek (or the link of the demo) fills the form.
 * onFill(params, email) answers whether it worked. open: the visitor came here for this, so start in the field.
 */
export default function StartFromPreview({ onFill, filled, open }) {
  const { contact } = useSettings()
  const box = useRef(null)
  const field = useRef(null)
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!open) return
    box.current?.scrollIntoView({ block: 'center' })
    field.current?.focus({ preventScroll: true })
  }, [open])

  const fill = async () => {
    const text = value.trim()
    if (!text || busy) return
    const email = EMAIL.test(text) ? text : undefined
    const linked = email ? undefined : previewParams(text)
    if (!email && !linked) { setError('Please enter the email you used in the demo, or the link of your demo (it starts with sneakpeek.authorsarc.com/my-book).'); return }
    setBusy(true); setError('')
    try {
      const params = linked ?? new URLSearchParams((await findDemo(email)).demo)
      if (!(await onFill(params, email))) setError('We could not find a book in that link. Please copy the full link of your saved demo.')
    } catch (e) {
      setError(e.message || 'We could not look up your demo right now. Please paste its link instead.')
    } finally { setBusy(false) }
  }

  return (
    <section ref={box} aria-label="Start from your demo" className="mx-auto mt-10 max-w-3xl rounded-[24px] bg-[#FFE0D3] p-5 sm:p-7">
      {filled ? (
        <p role="status" className="flex items-start gap-3 text-[16px] text-ink"><Check className="mt-0.5 size-5 shrink-0 text-rust" /><span><b className="font-semibold">Your demo is filled in below.</b> Please check it and add what is missing.</span></p>
      ) : (
        <>
          <h2 className="flex items-center gap-2.5 font-serif text-[22px] font-semibold text-ink sm:text-[25px]"><Sparkles className="size-5 shrink-0 text-rust" />Already have a demo?</h2>
          <p className="mt-1.5 text-[15.5px] text-ink/75">Enter the email you used for it and we’ll bring your book over, so you don’t start again. The link of your demo works too.</p>
          {/* Not a form of its own: it stands above the sign-up form and Enter must not send that one. */}
          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <input ref={field} aria-label="Email used for your demo, or its link" type="text" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} value={value} aria-invalid={Boolean(error)} placeholder="Your email or demo link"
              onChange={(e) => { setValue(e.target.value); setError('') }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); fill() } }}
              className="h-12 min-w-0 flex-1 rounded-full border border-ink/10 bg-white px-5 text-[16px] text-ink placeholder:text-ink/60 focus:outline-none focus:ring-4 focus:ring-rust/20" />
            <Button type="button" size="lg" className="h-12" disabled={busy || !value.trim()} onClick={fill}>{busy ? <><Loader2 className="animate-spin" />Bringing it over…</> : <>Use my demo <ArrowRight /></>}</Button>
          </div>
          {error && <p role="alert" className="mt-3 text-[14px] font-medium text-red-800">{error}</p>}
          <p className="mt-3 text-[14px] text-ink/70">No demo yet? <a href={contact.demo} target="_blank" rel="noopener" className="font-semibold text-ink underline underline-offset-2">See your book on a free one</a></p>
        </>
      )}
    </section>
  )
}
