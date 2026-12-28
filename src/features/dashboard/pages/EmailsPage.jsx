'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'sonner'
import {
  AlignCenter, AlignLeft, AlignRight, Bold, Braces, Italic, Link2, List, ListOrdered, Mail, MousePointerClick, PenLine, RotateCcw, Send, Sparkles, Underline,
} from 'lucide-react'
import { myEmails, resetMyEmail, saveMyEmail, setMySeries, testMyEmail } from '@/features/dashboard/api'
import { cn } from '@/lib/utils'
import { Badge, Btn, Card, Dialog, Drawer, ErrorNote, Field, PageHeader, Skeleton, TextInput, Tip, Toggle, TwoCol, useConfirm } from '@/components/dashboard/kit'

/* Fields the author can insert. Fan fields are filled in by GHL for each fan; the rest come from the dashboard. */
const FIELDS = [
  { key: 'first_name', label: "Fan's first name", sample: 'Sarah' },
  { key: 'last_name', label: "Fan's last name", sample: 'Reader' },
  { key: 'full_name', label: "Fan's full name", sample: 'Sarah Reader' },
  { key: 'author_name', label: 'Your name' },
  { key: 'book_title', label: 'Book title' },
  { key: 'buy_link', label: 'Buy link (Amazon)', link: true },
  { key: 'website', label: 'Your website', link: true },
]
const FONTS = [['', 'Font'], ['Arial', 'Arial'], ['Georgia', 'Georgia'], ['Verdana', 'Verdana'], ['Times New Roman', 'Times'], ['Trebuchet MS', 'Trebuchet']]
const SIZES = [['', 'Size'], ['2', 'Small'], ['3', 'Normal'], ['4', 'Large'], ['5', 'Larger'], ['6', 'Huge']]

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/** Shows the email roughly as a fan sees it, while the author types (the saved preview comes from the server). */
function livePreview(subject, body, fields) {
  const values = { ...Object.fromEntries(FIELDS.map((f) => [f.key, f.sample || ''])), ...fields }
  const fill = (s, html) => s.replace(/\{([a-z_]+)\}/g, (m, k) => (k in values ? (html ? esc(values[k]) : values[k]) : m))
  const bodyHtml = fill(body, true)
    .replace(/<a\b[^>]*\bdata-button\b[^>]*>([\s\S]*?)<\/a>/g, '<span style="display:inline-block;background:#e8735a;color:#fff;font-weight:bold;padding:12px 22px;border-radius:6px;text-decoration:none">$1</span>')
    .replace(/<(script|iframe|style)[\s\S]*?<\/\1>/gi, '')
    .replace(/\son\w+="[^"]*"/gi, '')
  const name = esc(values.author_name || 'Your name')
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>p{margin:0 0 16px}ul,ol{margin:0 0 16px;padding-left:22px}li{margin:0 0 6px}a{color:#e8735a}div[style*="text-align"]{margin:0 0 16px}</style></head>
<body style="margin:0;background:#f6f1ea;font-family:Arial,Helvetica,sans-serif"><div style="padding:24px 12px"><div style="max-width:600px;margin:0 auto;background:#fff;border-radius:8px">
<div style="padding:28px 28px 4px;text-align:center;font-family:Georgia,serif;font-size:24px;color:#2b2b2b">${name}</div>
<div style="margin:0 28px;height:16px;border-bottom:2px solid #e8735a"></div>
<div style="padding:24px 28px 0;font-family:Georgia,serif;font-size:26px;line-height:34px;font-weight:bold;color:#2b2b2b">${esc(fill(subject, false))}</div>
<div style="padding:16px 28px 8px;font-size:16px;line-height:26px;color:#2b2b2b">${bodyHtml}</div>
<div style="padding:8px 28px 28px;font-family:Georgia,serif;font-size:17px;line-height:26px;color:#2b2b2b">Happy reading,<br>${name}</div>
<div style="padding:16px 28px 24px;border-top:1px solid #eee;text-align:center;font-size:12px;color:#888">You're getting this because you joined ${name}'s fan club.<br><u>Unsubscribe</u></div>
</div></div></body></html>`
}

function PreviewFrame({ html, className }) {
  return <iframe title="Email preview" sandbox="" srcDoc={html} className={cn('w-full rounded-xl border border-sand bg-[#f6f1ea]', className)} />
}

/* ---------------- Editor ---------------- */

function ToolBtn({ icon: Icon, label, onClick, active }) {
  return (
    <button type="button" title={label} aria-label={label} onMouseDown={(e) => e.preventDefault()} onClick={onClick}
      className={cn('grid size-8 place-items-center rounded-lg text-ink/70 transition hover:bg-[#F6F1E8] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30', active && 'bg-primary/10 text-primary')}>
      <Icon className="size-4" />
    </button>
  )
}

function LinkDialog({ state, onClose, onDone }) {
  const [text, setText] = useState(state?.text || '')
  const [href, setHref] = useState(state?.href || '')
  const [error, setError] = useState('')
  useEffect(() => { setText(state?.text || ''); setHref(state?.href || ''); setError('') }, [state])
  if (!state) return null
  const isButton = state.kind === 'button'
  const submit = () => {
    const h = href.trim()
    const ok = /^\{(buy_link|website)\}$/.test(h) || /^mailto:\S+$/i.test(h) || /^https?:\/\/\S+\.\S+/i.test(h)
    if (!ok) return setError('Use a full link starting with https://, or pick one of yours below.')
    if (!text.trim()) return setError(isButton ? 'Write the button text.' : 'Write the link text.')
    onDone({ text: text.trim(), href: h })
  }
  return (
    <Dialog open onClose={onClose} title={isButton ? 'Add a button' : 'Add a link'} desc={isButton ? 'A big coral button readers can tap.' : 'Turns text into a link.'}
      footer={<><Btn onClick={onClose}>Cancel</Btn><Btn variant="primary" onClick={submit}>{isButton ? 'Add button' : 'Add link'}</Btn></>}>
      <div className="space-y-4">
        <Field label={isButton ? 'Button text' : 'Link text'}><TextInput value={text} onChange={(e) => setText(e.target.value)} placeholder={isButton ? 'Get the book' : 'my latest book'} /></Field>
        <Field label="Goes to" error={error}>
          <TextInput value={href} onChange={(e) => setHref(e.target.value)} placeholder="https://" />
        </Field>
        <div className="flex flex-wrap gap-2">
          <Btn size="sm" onClick={() => setHref('{buy_link}')}>My buy link</Btn>
          <Btn size="sm" onClick={() => setHref('{website}')}>My website</Btn>
        </div>
      </div>
    </Dialog>
  )
}

function RichEditor({ value, onChange }) {
  const ref = useRef(null)
  const saved = useRef(null)
  const [dialog, setDialog] = useState(null)
  const [fieldOpen, setFieldOpen] = useState(false)
  const menu = useRef(null)
  useEffect(() => {
    if (!fieldOpen) return
    const off = (e) => { if (!menu.current?.contains(e.target)) setFieldOpen(false) }
    document.addEventListener('mousedown', off)
    return () => document.removeEventListener('mousedown', off)
  }, [fieldOpen])

  // Load the text once per email (typing must not reset the caret).
  useEffect(() => { if (ref.current && ref.current.innerHTML !== value) ref.current.innerHTML = value }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const emit = () => onChange(ref.current?.innerHTML || '')
  const keep = () => {
    const sel = window.getSelection()
    if (sel?.rangeCount && ref.current?.contains(sel.anchorNode)) saved.current = sel.getRangeAt(0).cloneRange()
  }
  const restore = () => {
    ref.current?.focus()
    if (saved.current) { const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(saved.current) }
  }
  const cmd = (name, arg) => { restore(); document.execCommand(name, false, arg); keep(); emit() }
  const insert = (html) => { restore(); document.execCommand('insertHTML', false, html); keep(); emit() }

  const openLink = (kind) => {
    keep()
    setDialog({ kind, text: kind === 'link' ? window.getSelection()?.toString() || '' : '' })
  }
  const doneLink = ({ text, href }) => {
    const isButton = dialog.kind === 'button'
    setDialog(null)
    setTimeout(() => {
      if (!isButton) return insert(`<a href="${esc(href)}">${esc(text)}</a>`)
      // A button sits on its own line: new paragraph, the button, then a fresh line to keep typing.
      restore()
      document.execCommand('insertParagraph')
      document.execCommand('insertHTML', false, `<a data-button href="${esc(href)}">${esc(text)}</a>`)
      document.execCommand('insertParagraph')
      keep()
      emit()
    }, 0)
  }

  return (
    <div className="rounded-xl border border-sand bg-white focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10">
      <div className="flex flex-wrap items-center gap-px border-b border-sand px-1.5 py-1.5">
        <ToolBtn icon={Bold} label="Bold" onClick={() => cmd('bold')} />
        <ToolBtn icon={Italic} label="Italic" onClick={() => cmd('italic')} />
        <ToolBtn icon={Underline} label="Underline" onClick={() => cmd('underline')} />
        <span className="mx-1 h-5 w-px bg-sand" />
        <ToolBtn icon={List} label="Bulleted list" onClick={() => cmd('insertUnorderedList')} />
        <ToolBtn icon={ListOrdered} label="Numbered list" onClick={() => cmd('insertOrderedList')} />
        <span className="mx-1 h-5 w-px bg-sand" />
        <ToolBtn icon={AlignLeft} label="Align left" onClick={() => cmd('justifyLeft')} />
        <ToolBtn icon={AlignCenter} label="Centre" onClick={() => cmd('justifyCenter')} />
        <ToolBtn icon={AlignRight} label="Align right" onClick={() => cmd('justifyRight')} />
        <span className="mx-1 h-5 w-px bg-sand" />
        <select aria-label="Font" onMouseDown={keep} onChange={(e) => { if (e.target.value) cmd('fontName', e.target.value); e.target.value = '' }}
          className="h-8 rounded-lg border-0 bg-transparent px-1.5 text-xs font-semibold text-ink/70 hover:bg-[#F6F1E8] focus:outline-none">
          {FONTS.map(([v, l]) => <option key={l} value={v}>{l}</option>)}
        </select>
        <select aria-label="Text size" onMouseDown={keep} onChange={(e) => { if (e.target.value) cmd('fontSize', e.target.value); e.target.value = '' }}
          className="h-8 rounded-lg border-0 bg-transparent px-1.5 text-xs font-semibold text-ink/70 hover:bg-[#F6F1E8] focus:outline-none">
          {SIZES.map(([v, l]) => <option key={l} value={v}>{l}</option>)}
        </select>
        <span className="mx-1 h-5 w-px bg-sand" />
        <ToolBtn icon={Link2} label="Link" onClick={() => openLink('link')} />
        <ToolBtn icon={MousePointerClick} label="Button" onClick={() => openLink('button')} />
        <div className="relative ml-auto" ref={menu}>
          <button type="button" onMouseDown={(e) => { e.preventDefault(); keep() }} onClick={() => setFieldOpen((o) => !o)}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-primary hover:bg-primary/10">
            <Braces className="size-3.5" /> Insert field
          </button>
          {fieldOpen && (
            <div className="absolute right-0 z-20 mt-1 w-56 rounded-xl border border-sand bg-white p-1 shadow-lg">
              {FIELDS.filter((f) => !f.link).map((f) => (
                <button key={f.key} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { setFieldOpen(false); insert(`{${f.key}}`) }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-[#F6F1E8]">
                  <span>{f.label}</span><code className="text-[11px] text-muted-foreground">{`{${f.key}}`}</code>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label="Email text"
        onInput={emit}
        onKeyUp={keep}
        onMouseUp={keep}
        onBlur={keep}
        onPaste={(e) => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); emit() }}
        className="email-editor min-h-[320px] px-4 py-3 text-[15px] leading-relaxed text-ink focus:outline-none [&_a]:text-primary [&_a]:underline [&_a[data-button]]:inline-block [&_a[data-button]]:rounded-md [&_a[data-button]]:bg-primary [&_a[data-button]]:px-5 [&_a[data-button]]:py-2.5 [&_a[data-button]]:font-semibold [&_a[data-button]]:text-white [&_a[data-button]]:no-underline [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-6"
      />
      <LinkDialog state={dialog} onClose={() => setDialog(null)} onDone={doneLink} />
    </div>
  )
}

/* ---------------- Email drawer ---------------- */

function EmailDrawer({ email, fields, onClose, onSaved }) {
  const [subject, setSubject] = useState(email.subject)
  const [body, setBody] = useState(email.body)
  const [busy, setBusy] = useState('')
  const [tab, setTab] = useState('write')
  const [error, setError] = useState('')
  const confirm = useConfirm()
  const dirty = subject !== email.subject || body !== email.body
  const preview = useMemo(() => livePreview(subject, body, fields), [subject, body, fields])

  const close = async () => {
    if (dirty && !(await confirm({ title: 'Leave without saving?', desc: 'Your changes to this email will be lost.', confirmLabel: 'Leave', tone: 'danger' }))) return
    onClose()
  }
  const save = async () => {
    if (!subject.trim()) return setError('Write a subject line.')
    if (!body.replace(/<[^>]*>/g, '').trim()) return setError('Write the email first.')
    setError(''); setBusy('save')
    try {
      const res = await saveMyEmail(email.key, { subject, body })
      toast.success('Email saved', { description: 'New fans get this version from now on.' })
      onSaved(res.email)
    } catch (err) {
      toast.error('Could not save the email', { description: err.message })
    } finally { setBusy('') }
  }
  const test = async () => {
    setBusy('test')
    try {
      const res = await testMyEmail(email.key, { subject, body })
      toast.success('Test email sent', { description: `Check ${res.sentTo} in a minute or two.` })
    } catch (err) {
      toast.error('Could not send the test', { description: err.message })
    } finally { setBusy('') }
  }
  const reset = async () => {
    if (!(await confirm({ title: 'Go back to the starter text?', desc: 'Your own version of this email will be replaced.', confirmLabel: 'Use starter text', tone: 'danger' }))) return
    setBusy('reset')
    try {
      const res = await resetMyEmail(email.key)
      toast.success('Starter text is back')
      onSaved(res.email)
    } catch (err) {
      toast.error('Could not reset the email', { description: err.message })
    } finally { setBusy('') }
  }

  return (
    <Drawer open onClose={close} width="max-w-[1180px]" title={`Email ${Number(email.key)} · ${email.topic}`}
      desc={email.day === 0 ? 'Sent right after a fan joins.' : `Sent on day ${email.day} after a fan joins, at 10:00 your time.`}
      footer={
        <div className="flex w-full flex-wrap items-center justify-between gap-2">
          <div className="flex gap-2">
            {email.customized && <Btn size="sm" variant="ghost" icon={RotateCcw} loading={busy === 'reset'} onClick={reset}>Starter text</Btn>}
            <Btn size="sm" icon={Send} loading={busy === 'test'} onClick={test}>Send me a test</Btn>
          </div>
          <div className="flex gap-2">
            <Btn onClick={close}>Cancel</Btn>
            <Btn variant="primary" loading={busy === 'save'} disabled={!dirty} onClick={save}>Save email</Btn>
          </div>
        </div>
      }>
      <div className="mb-4 flex gap-1 rounded-full bg-[#F6F1E8] p-1 lg:hidden">
        {[['write', 'Write'], ['preview', 'Preview']].map(([id, l]) => (
          <button key={id} type="button" onClick={() => setTab(id)} className={cn('flex-1 rounded-full py-1.5 text-sm font-semibold', tab === id ? 'bg-white text-ink shadow-sm' : 'text-muted-foreground')}>{l}</button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)]">
        <div className={cn('space-y-4', tab !== 'write' && 'hidden lg:block')}>
          <Field label="Subject line" count={subject.length} max={200} error={error && !subject.trim() ? error : ''}>
            <TextInput value={subject} maxLength={200} onChange={(e) => setSubject(e.target.value)} />
          </Field>
          <Field label="Email" error={error && subject.trim() ? error : ''}>
            <RichEditor key={email.key + (email.customized ? 'c' : 's')} value={email.body} onChange={setBody} />
          </Field>
          <p className="text-xs text-muted-foreground">Fields in curly brackets, like <code>{'{first_name}'}</code>, are filled in for each fan. Your name, book title and links come from your dashboard and update by themselves when you change them.</p>
        </div>
        <div className={cn(tab !== 'preview' && 'hidden lg:block')}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Preview</p>
          <PreviewFrame html={preview} className="h-[640px]" />
        </div>
      </div>
    </Drawer>
  )
}

/* ---------------- Page ---------------- */

export default function EmailsPage() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [open, setOpen] = useState(null)
  const [switching, setSwitching] = useState(false)

  const load = useCallback(async () => {
    setError('')
    try { setData(await myEmails()) } catch (err) { setError(err.message) }
  }, [])
  useEffect(() => { load() }, [load])

  const toggle = async (on) => {
    setSwitching(true)
    try {
      const res = await setMySeries(on)
      setData((d) => ({ ...d, seriesEnabled: res.seriesEnabled, running: res.running }))
      toast.success(on ? 'Welcome series is on' : 'Welcome series is off', { description: on ? 'New fans get your emails from now on.' : 'No more series emails go out, including to fans already in it.' })
    } catch (err) {
      toast.error('Could not change the series', { description: err.message })
    } finally { setSwitching(false) }
  }
  const saved = (email) => {
    setData((d) => ({ ...d, emails: d.emails.map((e) => (e.key === email.key ? email : e)) }))
    setOpen(null)
  }

  if (error) return <ErrorNote onRetry={load}>{error}</ErrorNote>
  if (!data) return <div className="space-y-3"><Skeleton className="h-24" /><Skeleton className="h-16" /><Skeleton className="h-16" /><Skeleton className="h-16" /></div>

  const custom = data.emails.filter((e) => e.customized).length
  return (
    <>
      <PageHeader title="Fan emails" desc="Every new fan gets a welcome email, then 10 more over five weeks. Make each one sound like you." />
      <TwoCol
        aside={<>
          <Tip icon={Sparkles} title="How it works">
            <p>When someone joins your fan club on your website, the series starts by itself. Emails go out from your own account, and replies land in your Inbox.</p>
            <p>Changes you save are used for every fan who hasn't received that email yet.</p>
          </Tip>
          <Tip icon={PenLine} title="Make it yours">
            <p>The starter texts are a good beginning. Emails 5, 6 and 9 have parts in [brackets] for you to fill in.</p>
          </Tip>
        </>}>
        <Card className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
          <div className="flex min-w-0 items-start gap-3">
            <span className={cn('mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl', data.running ? 'bg-emerald-50 text-emerald-700' : 'bg-ink/[.06] text-ink/50')}><Mail className="size-5" /></span>
            <div className="min-w-0">
              <p className="font-semibold text-ink">Welcome series {data.running ? 'is on' : 'is off'}</p>
              <p className="text-sm text-muted-foreground">{data.running ? 'New fans get these emails automatically.' : 'Turn it on to send these emails to new fans.'}</p>
            </div>
          </div>
          <Toggle checked={data.seriesEnabled} disabled={switching} onChange={toggle} label="Welcome series on or off" />
        </Card>

        <Card>
          <div className="flex items-center justify-between border-b border-sand/70 px-5 py-4 sm:px-6">
            <h2 className="text-[15px] font-semibold text-ink">Your 11 emails</h2>
            <span className="text-xs text-muted-foreground">{custom ? `${custom} written by you` : 'Starter texts'}</span>
          </div>
          <ol className="relative px-5 py-3 sm:px-6">
            {data.emails.map((e, i) => (
              <li key={e.key} className="relative flex gap-4">
                <div className="flex flex-col items-center">
                  <span className={cn('z-10 mt-4 grid size-9 shrink-0 place-items-center rounded-full text-xs font-bold ring-4 ring-white', e.customized ? 'bg-primary text-white' : 'bg-[#F6F1E8] text-ink/70')}>{Number(e.key)}</span>
                  {i < data.emails.length - 1 && <span className="w-px flex-1 bg-sand" />}
                </div>
                <button type="button" onClick={() => setOpen(e)}
                  className="group my-1.5 flex min-w-0 flex-1 items-center justify-between gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-[#F6F1E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30">
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted-foreground">
                      {e.day === 0 ? 'Right away' : `Day ${e.day}`} · {e.topic}
                      {e.customized && <Badge tone="coral">Yours</Badge>}
                    </span>
                    <span className="mt-0.5 block truncate text-[15px] font-semibold text-ink">{e.subject.replace(/\{([a-z_]+)\}/g, (m, k) => (k === 'first_name' ? 'Sarah' : data.fields[k] || m))}</span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-primary opacity-70 group-hover:opacity-100">Edit</span>
                </button>
              </li>
            ))}
          </ol>
        </Card>
      </TwoCol>
      {open && <EmailDrawer email={open} fields={data.fields} onClose={() => setOpen(null)} onSaved={saved} />}
    </>
  )
}
