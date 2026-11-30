import { useState } from 'react'
import { Clock, Globe, Monitor, RotateCcw, Save, Search, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { dashToggles } from '@/data'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Panel, PanelHead, Switch } from './parts'

function Field({ label, max, value, children }) {
  const len = value.length
  return (
    <label className="block">
      <span className="flex items-center justify-between text-[13px] font-semibold">
        {label}
        {max && <span className={cn('text-[11px] font-medium tabular-nums', len > max * 0.9 ? 'text-amber-600' : 'text-muted-foreground')}>{len}/{max}</span>}
      </span>
      <span className="mt-2 block">{children}</span>
    </label>
  )
}

function DomainCard({ domain, setDomain }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const connect = (e) => {
    e.preventDefault()
    const d = value.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '')
    if (!d) { setError('Enter the domain you own, e.g. yourname.com'); return }
    if (!/^(?=.{4,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(d)) { setError('That doesn’t look like a valid domain, e.g. yourname.com'); return }
    setDomain(d); setValue(''); setError('')
    toast.success('Domain added', { description: `We’ll check the DNS for ${d}. This demo doesn’t connect real domains.` })
  }
  return (
    <Panel className="p-5 sm:p-6">
      <PanelHead title="Custom domain" desc="Connect a domain you already own." />
      {domain ? (
        <div className="mt-4 animate-in fade-in duration-300">
          <div className="flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-3">
            <Globe className="size-4 shrink-0 text-amber-700" />
            <span className="flex-1 truncate text-sm font-semibold">{domain}</span>
            <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-amber-700"><Clock className="size-3.5" />Pending</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">We’ll email you the DNS records to add at your domain provider. SSL turns on automatically once it’s verified.</p>
          <button type="button" onClick={() => { setDomain(''); toast('Domain removed') }} className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition hover:text-destructive"><Trash2 className="size-3.5" />Remove domain</button>
        </div>
      ) : (
        <form onSubmit={connect} noValidate className="mt-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Globe className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={value} onChange={(e) => { setValue(e.target.value); setError('') }} placeholder="yourname.com" aria-label="Your domain" aria-invalid={!!error} autoComplete="off" spellCheck="false" className="h-11 pl-10" />
            </div>
            <Button type="submit" className="h-11">Connect</Button>
          </div>
          {error
            ? <p role="alert" className="mt-2 text-xs font-medium text-destructive">{error}</p>
            : <p className="mt-2 text-xs text-muted-foreground">No domain yet? Your site still works on its free AuthorsARC address.</p>}
        </form>
      )}
    </Panel>
  )
}

export default function Settings({ site, setSite, saved, setSaved, domain, setDomain }) {
  const [toggles, setToggles] = useState(dashToggles.map((t) => t[2]))
  const dirty = JSON.stringify(site) !== JSON.stringify(saved)
  const set = (k) => (e) => setSite((s) => ({ ...s, [k]: e.target.value }))
  const save = () => { setSaved(site); toast.success('Changes saved', { description: 'Demo only: publishing isn’t connected yet.' }) }

  return (
    <div className="space-y-5 pb-20">
      <div className="grid gap-5 xl:grid-cols-[1.1fr_1fr]">
        {/* editor */}
        <Panel className="p-5 sm:p-6">
          <PanelHead title="Website content & SEO" desc="What readers and search engines see first." />
          <div className="mt-6 space-y-5">
            <Field label="Website name" max={60} value={site.websiteName}><Input value={site.websiteName} onChange={set('websiteName')} maxLength={60} /></Field>
            <Field label="Homepage hero heading" max={120} value={site.heroHeading}><Textarea value={site.heroHeading} onChange={set('heroHeading')} maxLength={120} rows={2} className="min-h-[84px]" /></Field>
            <Field label="Meta title" max={60} value={site.metaTitle}><Input value={site.metaTitle} onChange={set('metaTitle')} maxLength={60} /></Field>
            <Field label="Meta description" max={160} value={site.metaDescription}><Textarea value={site.metaDescription} onChange={set('metaDescription')} maxLength={160} rows={3} className="min-h-[96px]" /></Field>
          </div>
        </Panel>

        {/* live previews */}
        <div className="space-y-5 xl:sticky xl:top-24 xl:self-start">
          <Panel className="overflow-hidden">
            <div className="flex items-center gap-2 border-b border-sand bg-paper px-4 py-2.5">
              <span className="flex gap-1.5"><i className="size-2.5 rounded-full bg-[#ff5f56]" /><i className="size-2.5 rounded-full bg-[#ffbd2e]" /><i className="size-2.5 rounded-full bg-[#27c93f]" /></span>
              <span className="mx-auto rounded-full border border-sand bg-white px-3 py-0.5 font-mono text-[11px] text-muted-foreground">{domain || 'yourname.com'}</span>
              <Monitor className="size-3.5 text-muted-foreground" />
            </div>
            <div className="relative overflow-hidden bg-gradient-to-br from-forest to-ink p-7 text-white">
              <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-primary/30 blur-3xl" />
              <div className="relative flex items-center justify-between text-[10px] uppercase tracking-[.16em] text-white/55"><span className="truncate font-serif text-sm normal-case tracking-normal text-white">{site.websiteName || 'Your website name'}</span><span>Home · Books · About</span></div>
              <h5 className="relative mt-8 font-serif text-3xl leading-tight transition-all">{site.heroHeading || 'Your homepage headline'}</h5>
              <span className="relative mt-6 inline-flex rounded-full bg-primary px-4 py-2 text-xs font-semibold">Buy the book</span>
            </div>
          </Panel>
          <Panel className="p-5">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"><Search className="size-3.5" />Search result preview</p>
            <div className="mt-3 rounded-xl bg-paper p-4">
              <p className="flex items-center gap-2 text-xs text-muted-foreground"><span className="grid size-6 place-items-center rounded-full bg-white text-[10px] font-bold text-ink shadow-sm">{(site.websiteName || 'A')[0]}</span>{domain || 'yourname.com'}</p>
              <p className="mt-1.5 line-clamp-1 text-[17px] text-[#1a0dab]">{site.metaTitle || 'Add a meta title'}</p>
              <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-[#4d5156]">{site.metaDescription || 'Add a meta description for search engines.'}</p>
            </div>
          </Panel>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <DomainCard domain={domain} setDomain={setDomain} />
        {dashToggles.map((t, i) => (
          <Panel key={t[0]} className="flex items-start justify-between gap-4 p-5 sm:p-6">
            <div><h3 className="text-[15px] font-semibold">{t[0]}</h3><p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t[1]}</p></div>
            <Switch checked={toggles[i]} label={t[0]} onChange={(v) => { setToggles((o) => o.map((x, k) => (k === i ? v : x))); toast(`${t[0]} ${v ? 'on' : 'off'}`) }} />
          </Panel>
        ))}
      </div>

      {/* unsaved-changes bar */}
      <div className={cn('fixed inset-x-0 bottom-5 z-40 mx-auto flex w-[min(560px,calc(100%-2rem))] items-center justify-between gap-3 rounded-full border border-white/10 bg-ink py-2 pl-5 pr-2 text-white shadow-2xl transition-all duration-500 lg:left-[272px]', dirty ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0')}>
        <span className="flex items-center gap-2 text-sm"><span className="size-2 animate-pulse rounded-full bg-gold" />You have unsaved changes</span>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setSite(saved)} className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-white/70 transition hover:bg-white/10 hover:text-white"><RotateCcw className="size-3.5" />Discard</button>
          <Button size="sm" onClick={save}><Save />Save</Button>
        </div>
      </div>
    </div>
  )
}
