import { useEffect, useRef, useState } from 'react'
import { ArrowDown, X } from 'lucide-react'
import { InkFill } from '@/components/brand/ButtonEffects'
import { openResource } from '@/features/marketing/api'

const KEY = 'authorsarc-resources-v1' // { name, email, barcodePass, mockupPass }: a returning author finds the forms filled in
export const getVisitor = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {} } catch { return {} } }
export const setVisitor = (more) => { try { localStorage.setItem(KEY, JSON.stringify({ ...getVisitor(), ...more })) } catch { /* private window: the form is simply empty next time */ } }

const INPUT = 'mt-1.5 h-[50px] w-full rounded-full border border-ink/15 bg-white px-5 text-[16px] text-ink placeholder:text-ink/50 focus:border-rust focus:outline-none focus:ring-2 focus:ring-rust/25'

/** Name and email in front of a free tool. onOpen(pass, name) is called when the server accepted them. */
function ResourceForm({ resource, button, icon = ArrowDown, onOpen, className = '' }) {
  const [form, setForm] = useState({ name: '', email: '' })
  const [consent, setConsent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => { const { name = '', email = '' } = getVisitor(); setForm({ name, email }) }, [])
  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setError('')
    try {
      const { pass } = await openResource(resource, { ...form, consent })
      setVisitor(form)
      onOpen(pass, form.name.trim().split(/\s+/)[0])
    } catch (err) {
      setError(err.status ? err.message : 'We couldn’t reach our server. Please check your connection and try again.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <form onSubmit={submit} className={`text-left ${className}`}>
      <div className="grid gap-3">
        <label className="text-[14px] font-medium text-ink">Your name<input required name="name" autoComplete="name" maxLength={80} value={form.name} onChange={change} className={INPUT} /></label>
        <label className="text-[14px] font-medium text-ink">Email<input required type="email" name="email" autoComplete="email" maxLength={200} value={form.email} onChange={change} className={INPUT} /></label>
      </div>
      <label className="mt-4 flex cursor-pointer gap-2.5 text-[14px] leading-[1.45] text-ink/80"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-px size-5 shrink-0 accent-[#B93420]" /><span>Yes, email me practical publishing and marketing help, new tools and the occasional offer from MGCP, LLC dba AuthorsARC. I can unsubscribe anytime.</span></label>
      <button disabled={busy} className="btn-ink mt-4 w-full font-serif text-[16px] font-semibold disabled:opacity-60"><InkFill icon={icon}>{busy ? 'One moment…' : button}</InkFill></button>
      {error && <p role="alert" className="mt-3 text-[14px] font-medium text-red-800">{error}</p>}
      <p className="mt-3 text-[13.5px] leading-[1.5] text-ink/70">It’s free. <a href="/privacy-policy" className="underline underline-offset-2">Privacy policy</a></p>
    </form>
  )
}

/** A button that opens the form in a window. children: what the window shows after the form, if anything. */
export default function ResourceButton({ label, title, text, children, className = '', ...form }) {
  const [open, setOpen] = useState(false)
  const dialog = useRef(null)
  useEffect(() => { if (open) dialog.current?.showModal() }, [open])
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={`btn-ink font-serif text-[15px] font-semibold sm:text-[16px] ${className}`}><InkFill icon={form.icon ?? ArrowDown}>{label}</InkFill></button>
      {open && (
        <dialog ref={dialog} aria-label={title} onClose={() => setOpen(false)} onClick={(e) => { if (e.target === dialog.current) dialog.current.close() }}
          className="m-auto w-[calc(100%-32px)] max-w-[460px] rounded-[28px] bg-paper p-0 text-left text-ink backdrop:bg-ink/50">
          <div className="relative p-6 sm:p-8">
            <button type="button" aria-label="Close" onClick={() => dialog.current.close()} className="absolute right-3 top-3 grid size-11 place-items-center rounded-full text-ink/60 hover:bg-ink/5 hover:text-ink"><X className="size-5" /></button>
            {children ?? <>
              <h2 className="pr-10 font-serif text-[25px] font-semibold leading-tight sm:text-[28px]">{title}</h2>
              <p className="mt-2 text-[16px] leading-[1.55] text-ink/75">{text}</p>
              <ResourceForm {...form} className="mt-5" />
            </>}
          </div>
        </dialog>
      )}
    </>
  )
}
