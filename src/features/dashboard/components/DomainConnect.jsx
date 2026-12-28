'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { BookOpen, Check, Copy, Loader2, X } from 'lucide-react'
import { saveMyDomain } from '@/features/dashboard/api'
import { DNS_RECORDS, GUIDES, GUIDE_NOTES } from '@/features/dashboard/lib/dns'

function CopyBtn({ text }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1500) } catch { toast.error('Could not copy') }
  }
  return (
    <button type="button" onClick={copy} aria-label={`Copy ${text}`} className="grid size-10 shrink-0 place-items-center rounded-lg border border-sand bg-white hover:bg-secondary">
      {done ? <Check className="size-4 text-green-600" /> : <Copy className="size-4" />}
    </button>
  )
}

function Field({ value }) {
  return <div className="min-w-0 flex-1 truncate rounded-lg border border-sand bg-secondary/60 px-3 py-2.5 text-sm" title={value}>{value}</div>
}

export default function DomainConnect({ domain, onClose, onSaved }) {
  const [tab, setTab] = useState('records')
  const [guide, setGuide] = useState(GUIDES[0].id)
  const [host, setHost] = useState(domain?.name || '')
  const [busy, setBusy] = useState(false)
  const current = GUIDES.find((g) => g.id === guide)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [onClose])

  const save = async () => {
    setBusy(true)
    try {
      const d = await saveMyDomain(host)
      toast.success('Domain saved', { description: 'We will connect it to your site and email you when it is live.' })
      onSaved?.(d)
      onClose()
    } catch (err) { toast.error(err.message) } finally { setBusy(false) }
  }

  const tabCls = (id) => `border-b-2 px-1 pb-2 text-sm font-semibold ${tab === id ? 'border-primary text-ink' : 'border-transparent text-muted-foreground hover:text-ink'}`

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/50 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-labelledby="dc-title">
      <div className="relative w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-secondary"><X className="size-5" /></button>
        <h2 id="dc-title" className="pr-8 text-lg font-semibold">Connect your domain</h2>

        <label className="mt-4 block text-xs font-semibold text-muted-foreground">Your domain</label>
        <input value={host} onChange={(e) => setHost(e.target.value)} placeholder="yourname.com or books.yourname.com" className="mt-1 w-full rounded-xl border border-input px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10" />

        <div className="mt-5 flex gap-6 border-b border-sand">
          <button type="button" className={tabCls('records')} onClick={() => setTab('records')}>DNS records</button>
          <button type="button" className={`${tabCls('guide')} inline-flex items-center gap-1.5`} onClick={() => setTab('guide')}><BookOpen className="size-4" />Guide</button>
        </div>

        {tab === 'records' && (
          <div className="mt-5">
            <p className="text-sm font-semibold">Set up your domain manually by adding the following records</p>
            <div className="mt-4 grid grid-cols-[5.5rem_1fr_1.6fr] gap-x-3 gap-y-3 text-xs font-semibold text-muted-foreground"><span>Record</span><span>Host</span><span>Required value</span></div>
            <div className="mt-2 space-y-3">
              {DNS_RECORDS.map((r) => (
                <div key={r.type} className="grid grid-cols-[5.5rem_1fr_1.6fr] items-center gap-x-3">
                  <Field value={r.type} />
                  <div className="flex min-w-0 gap-1.5"><Field value={r.host} /><CopyBtn text={r.host} /></div>
                  <div className="flex min-w-0 gap-1.5"><Field value={r.value} /><CopyBtn text={r.value} /></div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">These are the same for every domain. Add both records at the company where you bought your domain. Not sure how? Open the <button type="button" className="font-semibold underline" onClick={() => setTab('guide')}>Guide</button> tab.</p>
          </div>
        )}

        {tab === 'guide' && (
          <div className="mt-5">
            <p className="text-sm font-semibold">Where did you buy your domain?</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {GUIDES.map((g) => (
                <button key={g.id} type="button" onClick={() => setGuide(g.id)} className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${guide === g.id ? 'border-primary bg-primary text-white' : 'border-sand hover:bg-secondary'}`}>{g.name}</button>
              ))}
            </div>
            <ol className="mt-4 space-y-2.5">
              {current.steps.map((s, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-[11px] font-bold text-rustdeep">{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <div className="mt-5 rounded-xl bg-secondary p-4">
              <p className="text-xs font-semibold">Good to know</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs text-muted-foreground">{GUIDE_NOTES.map((n) => <li key={n}>{n}</li>)}</ul>
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-sand pt-4">
          <p className="text-xs text-muted-foreground">Added the records? Save and we connect it to your site.</p>
          <button type="button" disabled={busy || host.trim() === ''} onClick={save} className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white disabled:opacity-60">
            {busy && <Loader2 className="size-4 animate-spin" />}I've added the records
          </button>
        </div>
      </div>
    </div>
  )
}
