'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { BookOpen, Download, FileText, Gift, ImagePlus, Mail, Upload, Users, X, ArrowRight } from 'lucide-react'
import { myLeadMagnet, saveMyLeadMagnet, uploadImage, uploadLeadMagnetFile } from '@/features/dashboard/api'
import { cn } from '@/lib/utils'
import { Badge, Btn, Card, ErrorNote, Field, PageHeader, Section, Skeleton, TextArea, TextInput, Tip, Toggle, TwoCol } from '@/components/dashboard/kit'

const MB = 1024 * 1024
const size = (n) => (n >= MB ? `${(n / MB).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`)
const EMPTY = { title: '', subtitle: '', message: '', coverUrl: '' }

function Cover({ url, title, className }) {
  if (url) return <img src={url} alt="" className={cn('rounded-md object-cover shadow-md', className)} />
  return (
    <div className={cn('grid place-items-center rounded-md bg-gradient-to-br from-[#E8735A] to-[#C9573F] p-2 text-center shadow-md', className)}>
      <span className="font-serif text-[11px] leading-tight text-white">{title || 'Your free book'}</span>
    </div>
  )
}

/** How the card looks next to the fan club form on the website. */
function SiteCardPreview({ form }) {
  return (
    <div className="flex gap-4 rounded-2xl border border-sand bg-[#FBF6EF] p-4">
      <Cover url={form.coverUrl} title={form.title} className="h-28 w-20 shrink-0" />
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-wider text-primary">Free when you join</p>
        <p className="mt-0.5 font-serif text-lg leading-snug text-ink">{form.title || 'Your free book'}</p>
        {form.subtitle && <p className="text-sm text-muted-foreground">{form.subtitle}</p>}
        <p className="mt-2 text-[13px] leading-relaxed text-ink/80">{form.message || 'Join my fan club and get it free by email.'}</p>
      </div>
    </div>
  )
}

/** The box in the welcome email (each fan gets their own link and code). */
function EmailBoxPreview({ form }) {
  return (
    <div className="rounded-lg border border-[#f0dcc8] bg-[#fbf3ea] p-4 font-[Arial,sans-serif] text-[#2b2b2b]">
      <div className="flex gap-3">
        {form.coverUrl && <img src={form.coverUrl} alt="" className="w-14 shrink-0 rounded object-cover" />}
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#e8735a]">Your free book</p>
          <p className="font-serif text-base font-bold leading-snug">{form.title || 'Your free book'}</p>
          {form.subtitle && <p className="text-xs text-[#5c5c5c]">{form.subtitle}</p>}
          <span className="mt-2 inline-block rounded-md bg-[#e8735a] px-3 py-1.5 text-xs font-bold text-white">Download your free book</span>
          <p className="mt-1.5 text-xs">Your code: <strong className="font-mono tracking-wider">K7MP-3XQR</strong></p>
        </div>
      </div>
    </div>
  )
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl bg-[#F6F1E8] px-3 py-3">
      <p className="flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground"><Icon className="size-3.5" />{label}</p>
      <p className="mt-1 font-serif text-2xl tabular-nums text-ink">{value}</p>
    </div>
  )
}

function Last30({ days }) {
  const map = Object.fromEntries((days || []).map((d) => [d.day, d.downloads]))
  const list = Array.from({ length: 30 }, (_, i) => { const d = new Date(Date.now() - (29 - i) * 86400000).toISOString().slice(0, 10); return [d, map[d] || 0] })
  const max = Math.max(1, ...list.map(([, v]) => v))
  return (
    <div>
      <div className="flex h-16 items-end gap-[3px]" role="img" aria-label="Downloads in the last 30 days">
        {list.map(([d, v]) => <span key={d} title={`${d}: ${v}`} className={cn('flex-1 rounded-sm', v ? 'bg-primary' : 'bg-sand')} style={{ height: `${Math.max(6, (v / max) * 100)}%` }} />)}
      </div>
      <div className="mt-1 flex justify-between text-[10px] text-muted-foreground"><span>30 days ago</span><span>Today</span></div>
    </div>
  )
}

export default function LeadMagnetPage() {
  const [data, setData] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState('')
  const [progress, setProgress] = useState(0)
  const [tried, setTried] = useState(false)
  const fileRef = useRef(null)
  const coverRef = useRef(null)

  const apply = (d) => {
    setData((prev) => ({ ...prev, ...d }))
    setForm({ title: d.leadMagnet.title, subtitle: d.leadMagnet.subtitle, message: d.leadMagnet.message, coverUrl: d.leadMagnet.coverUrl })
  }
  const load = useCallback(async () => {
    setError('')
    try { apply(await myLeadMagnet()) } catch (e) { setError(e.message) }
  }, [])
  useEffect(() => { load() }, [load])

  if (error) return <ErrorNote onRetry={load}>{error}</ErrorNote>
  if (!data) return <div className="space-y-3"><Skeleton className="h-24" /><Skeleton className="h-48" /><Skeleton className="h-64" /></div>

  const lm = data.leadMagnet
  const dirty = form.title !== lm.title || form.subtitle !== lm.subtitle || form.message !== lm.message || form.coverUrl !== lm.coverUrl
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const titleError = tried && !form.title.trim() ? 'Give your free book a title.' : ''

  const save = async (active = lm.active) => {
    setTried(true)
    if (active && !form.title.trim()) return toast.error('Give your free book a title first.')
    setBusy(active !== lm.active ? 'toggle' : 'save')
    try {
      const res = await saveMyLeadMagnet({ ...form, active })
      apply({ ...res, stats: data.stats })
      toast.success(active !== lm.active ? (active ? 'Your free book is on' : 'Your free book is off') : 'Saved', {
        description: active ? 'New fans get it in their welcome email, and your website shows it within a minute.' : active === lm.active ? undefined : 'New fans won\u2019t get it. Your file is kept.',
      })
    } catch (e) {
      toast.error('Could not save', { description: e.message })
    } finally { setBusy('') }
  }

  const pickFile = async (file) => {
    if (!file) return
    if (!/\.(pdf|epub)$/i.test(file.name)) return toast.error('Please choose a PDF or EPUB file.')
    if (file.size > data.maxFileBytes) return toast.error(`That file is too large (${size(file.size)}). 50 MB at most.`)
    setBusy('file'); setProgress(0)
    try {
      const res = await uploadLeadMagnetFile(file, setProgress)
      setData((d) => ({ ...d, leadMagnet: { ...d.leadMagnet, file: res.leadMagnet.file }, live: res.live }))
      toast.success('File uploaded', { description: lm.file ? 'Fans who haven\u2019t downloaded yet get the new file.' : 'Now add a title and switch it on.' })
    } catch (e) {
      toast.error('Upload failed', { description: e.message })
    } finally { setBusy(''); if (fileRef.current) fileRef.current.value = '' }
  }
  const pickCover = async (file) => {
    if (!file) return
    setBusy('cover')
    try {
      const { url } = await uploadImage('leadMagnetCover', file)
      setForm((f) => ({ ...f, coverUrl: url }))
    } catch (e) {
      toast.error('Cover upload failed', { description: e.message })
    } finally { setBusy(''); if (coverRef.current) coverRef.current.value = '' }
  }

  const stats = data.stats || {}
  const canSwitch = Boolean(lm.file) && Boolean(form.title.trim())

  return (
    <>
      <PageHeader title="Lead magnet" desc="Give new fans a free book when they join your fan club. They get a personal download link and a one-time code in their welcome email." />
      <TwoCol
        aside={<>
          <Card className="p-5">
            <p className="mb-3 text-sm font-semibold text-ink">On your website</p>
            <SiteCardPreview form={form} />
            <p className="mb-3 mt-5 text-sm font-semibold text-ink">In the welcome email</p>
            <EmailBoxPreview form={form} />
          </Card>
          <Card className="p-5">
            <p className="mb-3 text-sm font-semibold text-ink">Downloads</p>
            <div className="grid grid-cols-3 gap-2">
              <Stat icon={Users} label="Fans" value={stats.fans ?? 0} />
              <Stat icon={BookOpen} label="Downloaded" value={stats.fansDownloaded ?? 0} />
              <Stat icon={Download} label="Downloads" value={stats.downloads ?? 0} />
            </div>
            <div className="mt-4"><Last30 days={stats.last30} /></div>
            <p className="mt-3 text-xs text-muted-foreground">Each fan's count also shows on their contact in your CRM ("AA Download Count").</p>
          </Card>
          <Tip icon={Gift} title="How it works">
            <p>A fan joins <ArrowRight aria-label="then" className="mx-1 inline size-[.95em] align-[-.12em]" /> their welcome email has a download button and a personal code <ArrowRight aria-label="then" className="mx-1 inline size-[.95em] align-[-.12em]" /> the code works once.</p>
            <p>Lost the email or used the code? Fans can ask for a new code on the download page, once a day.</p>
          </Tip>
        </>}>
        <Card className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
          <div className="flex min-w-0 items-start gap-3">
            <span className={cn('mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl', data.live ? 'bg-emerald-50 text-emerald-700' : 'bg-ink/[.06] text-ink/50')}><Gift className="size-5" /></span>
            <div className="min-w-0">
              <p className="font-semibold text-ink">Free book {data.live ? 'is on' : 'is off'}</p>
              <p className="text-sm text-muted-foreground">{data.live ? 'New fans get it in their welcome email.' : canSwitch ? 'Switch it on to offer it to new fans.' : 'Upload your file and add a title to switch it on.'}</p>
            </div>
          </div>
          <Toggle checked={lm.active} disabled={busy !== '' || (!lm.active && !canSwitch)} onChange={(on) => save(on)} label="Free book on or off" />
        </Card>

        <Section title="Your file" desc="PDF or EPUB, up to 50 MB. It stays private: fans only get it with their code.">
          <input ref={fileRef} type="file" accept=".pdf,.epub,application/pdf,application/epub+zip" className="hidden" onChange={(e) => pickFile(e.target.files?.[0])} />
          {lm.file ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sand bg-[#FBF8F2] px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white text-primary ring-1 ring-sand"><FileText className="size-5" /></span>
                <div className="min-w-0"><p className="truncate text-sm font-semibold text-ink">{lm.file.name}</p><p className="text-xs text-muted-foreground">{lm.file.type.toUpperCase()} · {size(lm.file.size)}</p></div>
              </div>
              <Btn size="sm" icon={Upload} loading={busy === 'file'} onClick={() => fileRef.current?.click()}>Replace file</Btn>
            </div>
          ) : (
            <button type="button" onClick={() => fileRef.current?.click()} disabled={busy === 'file'}
              onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); pickFile(e.dataTransfer.files?.[0]) }}
              className="flex w-full flex-col items-center rounded-2xl border-2 border-dashed border-sand px-6 py-10 text-center transition hover:border-primary/50 hover:bg-[#FBF8F2] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15">
              <Upload className="size-7 text-primary" />
              <span className="mt-3 font-semibold text-ink">Choose your free book</span>
              <span className="mt-1 text-sm text-muted-foreground">or drop it here · PDF or EPUB · 50 MB max</span>
            </button>
          )}
          {busy === 'file' && (
            <div className="mt-4">
              <div className="h-2 overflow-hidden rounded-full bg-sand"><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${Math.round(progress * 100)}%` }} /></div>
              <p className="mt-1.5 text-xs text-muted-foreground">{progress < 1 ? `Uploading… ${Math.round(progress * 100)}%` : 'Checking the file…'}</p>
            </div>
          )}
        </Section>

        <Section title="How it's shown" desc="On your website next to the fan club form, and in the welcome email."
          action={<Btn variant="primary" size="sm" loading={busy === 'save'} disabled={!dirty || busy !== ''} onClick={() => save()}>Save</Btn>}>
          <div className="space-y-5">
            <Field label="Title" required count={form.title.length} max={80} error={titleError}>
              <TextInput value={form.title} maxLength={80} onChange={set('title')} placeholder="Chapter One, free" />
            </Field>
            <Field label="Subtitle" count={form.subtitle.length} max={120}>
              <TextInput value={form.subtitle} maxLength={120} onChange={set('subtitle')} placeholder="The first chapter of my new novel" />
            </Field>
            <Field label="Short message" hint="Shown on your website next to the signup form." count={form.message.length} max={300}>
              <TextArea rows={3} value={form.message} maxLength={300} onChange={set('message')} placeholder="Join my fan club and I'll send you the first chapter, free." />
            </Field>
            <Field label="Cover image" hint="Optional. JPG, PNG or WebP.">
              <input ref={coverRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => pickCover(e.target.files?.[0])} />
              <div className="flex items-center gap-4">
                <Cover url={form.coverUrl} title={form.title} className="h-24 w-16" />
                <div className="flex flex-wrap gap-2">
                  <Btn size="sm" icon={ImagePlus} loading={busy === 'cover'} onClick={() => coverRef.current?.click()}>{form.coverUrl ? 'Change cover' : 'Add cover'}</Btn>
                  {form.coverUrl && <Btn size="sm" variant="ghost" icon={X} onClick={() => setForm((f) => ({ ...f, coverUrl: '' }))}>Remove</Btn>}
                </div>
              </div>
            </Field>
            {dirty && lm.active && <p className="flex items-center gap-2 text-xs text-muted-foreground"><Mail className="size-3.5" /> Saving updates your website and future welcome emails.</p>}
            {!lm.file && <Badge tone="amber">Upload your file before switching on</Badge>}
          </div>
        </Section>
      </TwoCol>
    </>
  )
}
