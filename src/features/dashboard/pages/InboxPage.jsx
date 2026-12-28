'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'sonner'
import { AlertCircle, ArrowLeft, Check, Copy, Inbox, Loader2, Mail, MessageSquare, RefreshCw, Search, Send } from 'lucide-react'
import { cn } from '@/lib/utils'
import { markConversationRead, myConversation, myConversations, replyConversation } from '@/features/dashboard/api'
import { Avatar, Badge, Btn, Card, PageHeader, Skeleton, ago } from '@/components/dashboard/kit'

const isSms = (type) => /SMS/i.test(type || '')
const FILTERS = [['all', 'All'], ['unread', 'Unread'], ['email', 'Email'], ['sms', 'SMS']]
// Message bodies can arrive as HTML (emails): show them as plain text.
const plain = (s) => (s || '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div)>/gi, '\n').replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\n{3,}/g, '\n\n').trim()
const dayLabel = (iso) => {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const today = new Date(); const y = new Date(); y.setDate(today.getDate() - 1)
  if (d.toDateString() === today.toDateString()) return 'Today'
  if (d.toDateString() === y.toDateString()) return 'Yesterday'
  return d.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })
}
const time = (iso) => { const d = new Date(iso); return Number.isNaN(d.getTime()) ? '' : d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) }

/** Runs fn every ms while the tab is visible. */
function usePoll(fn, ms, active = true) {
  const ref = useRef(fn)
  ref.current = fn
  useEffect(() => {
    if (!active) return undefined
    const id = setInterval(() => { if (document.visibilityState === 'visible') ref.current() }, ms)
    return () => clearInterval(id)
  }, [ms, active])
}

function CopyBtn({ text, label }) {
  const [done, setDone] = useState(false)
  return (
    <button type="button" aria-label={`Copy ${label}`} onClick={async () => { try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1400) } catch { toast.error('Could not copy') } }}
      className="grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-paper hover:text-ink">{done ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}</button>
  )
}

function Thread({ conversation, onBack, onSent, onRead }) {
  const id = conversation.id
  const [messages, setMessages] = useState(null)
  const [error, setError] = useState('')
  const [text, setText] = useState('')
  const [pending, setPending] = useState([])
  const scroller = useRef(null)
  const box = useRef(null)

  const load = useCallback(() => myConversation(id).then((d) => { setMessages(d.messages); setError('') }).catch((e) => setError(e.message)), [id])
  useEffect(() => { load() }, [load])
  usePoll(load, 15000)
  useEffect(() => {
    if (conversation.unread > 0) markConversationRead(id).then(() => onRead(id)).catch(() => {})
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const el = scroller.current; if (el) el.scrollTop = el.scrollHeight }, [messages, pending])

  const lastInbound = messages && [...messages].reverse().find((m) => m.direction === 'inbound')
  const sms = isSms(lastInbound?.type ?? conversation.lastMessageType)

  const send = async (body) => {
    const tmp = { id: `tmp-${Date.now()}`, body, at: new Date().toISOString(), state: 'sending' }
    setPending((p) => [...p, tmp])
    try {
      await replyConversation(id, body)
      await load()
      setPending((p) => p.filter((m) => m.id !== tmp.id))
      onSent()
    } catch (e) {
      setPending((p) => p.map((m) => (m.id === tmp.id ? { ...m, state: 'failed', error: e.message } : m)))
      toast.error('Message not sent', { description: e.message })
    }
  }
  const submit = (e) => {
    e?.preventDefault()
    const body = text.trim()
    if (!body) return
    setText('')
    send(body)
    box.current?.focus()
  }
  const retry = (m) => { setPending((p) => p.filter((x) => x.id !== m.id)); send(m.body) }

  const groups = useMemo(() => {
    const out = []
    for (const m of [...(messages ?? []), ...pending.map((p) => ({ ...p, direction: 'outbound' }))]) {
      const label = dayLabel(m.at)
      if (!out.length || out[out.length - 1].label !== label) out.push({ label, items: [] })
      out[out.length - 1].items.push(m)
    }
    return out
  }, [messages, pending])

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-3 border-b border-sand px-4 py-3">
        <Btn size="icon" variant="ghost" onClick={onBack} className="md:hidden" aria-label="Back to conversations"><ArrowLeft className="size-4" /></Btn>
        <Avatar name={conversation.name} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-ink">{conversation.name}</p>
          <p className="flex items-center gap-1.5 truncate text-xs text-muted-foreground">{sms ? <MessageSquare className="size-3" /> : <Mail className="size-3" />}{sms ? 'Text message' : conversation.email || 'Email'}</p>
        </div>
        <Btn size="icon-sm" variant="ghost" onClick={load} aria-label="Refresh messages"><RefreshCw className="size-3.5" /></Btn>
      </div>

      <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto bg-[#FBF8F2] px-4 py-5 sm:px-6">
        {error && <p className="mx-auto max-w-md rounded-xl bg-red-50 p-3 text-center text-sm text-red-700">{error}</p>}
        {!messages && !error && (
          <div className="space-y-4">{[0, 1, 2].map((i) => <div key={i} className={cn('flex', i % 2 ? 'justify-end' : '')}><Skeleton className={cn('h-14 rounded-2xl', i % 2 ? 'w-1/2' : 'w-2/3')} /></div>)}</div>
        )}
        {messages?.length === 0 && pending.length === 0 && <p className="py-16 text-center text-sm text-muted-foreground">No messages yet.</p>}
        {groups.map((g) => (
          <div key={g.label} className="space-y-2">
            <div className="flex justify-center py-2"><span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-muted-foreground shadow-sm ring-1 ring-sand backdrop-blur">{g.label}</span></div>
            {g.items.map((m) => {
              const out = m.direction === 'outbound'
              return (
                <div key={m.id} className={cn('flex', out ? 'justify-end' : 'justify-start')}>
                  <div className={cn('max-w-[85%] sm:max-w-[72%]')}>
                    <div className={cn('rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed', out ? 'rounded-br-md bg-ink text-white' : 'rounded-bl-md bg-white text-ink shadow-[0_1px_2px_rgba(25,26,34,.06)] ring-1 ring-sand', m.state === 'sending' && 'opacity-70', m.state === 'failed' && 'bg-red-600')}>
                      <p className="whitespace-pre-wrap break-words">{plain(m.body) || <span className="italic opacity-70">(no text)</span>}</p>
                    </div>
                    <p className={cn('mt-1 flex items-center gap-1.5 px-1 text-[11px] text-muted-foreground', out && 'justify-end')}>
                      {m.state === 'sending' ? <><Loader2 className="size-3 animate-spin" />Sending…</>
                        : m.state === 'failed' ? <span className="flex items-center gap-1 text-red-600"><AlertCircle className="size-3" />Not sent · <button type="button" onClick={() => retry(m)} className="font-semibold underline">Retry</button></span>
                          : <>{time(m.at)}{!out && m.type && <span>· {isSms(m.type) ? 'SMS' : 'Email'}</span>}</>}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        ))}
      </div>

      <form onSubmit={submit} className="border-t border-sand bg-white p-3 sm:p-4">
        <div className="rounded-2xl border border-[#E3D8C6] bg-white transition focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10">
          <textarea ref={box} value={text} onChange={(e) => setText(e.target.value)} rows={2} maxLength={5000} placeholder={`Reply to ${conversation.name.split(' ')[0]} by ${sms ? 'text message' : 'email'}…`}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) submit(e) }}
            className="block max-h-48 min-h-[56px] w-full resize-none border-0 bg-transparent px-4 pt-3 text-[15px] focus:ring-0 sm:text-sm" />
          <div className="flex items-center justify-between gap-3 px-3 pb-2.5">
            <p className="text-[11px] text-muted-foreground"><span className="hidden sm:inline">Enter to send · Shift + Enter for a new line</span>{text.length > 4000 && <span className="ml-2 text-amber-600">{text.length}/5000</span>}</p>
            <Btn type="submit" variant="primary" size="sm" icon={Send} disabled={!text.trim()}>Send</Btn>
          </div>
        </div>
      </form>
    </div>
  )
}

function ContactPanel({ c }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-sand px-5 py-3.5"><p className="text-sm font-semibold">Reader</p></div>
      <div className="flex flex-col items-center px-5 pb-5 pt-7 text-center">
        <Avatar name={c.name} size="size-16" className="text-base" />
        <p className="mt-3 font-serif text-xl leading-tight">{c.name}</p>
        <p className="mt-1 text-xs text-muted-foreground">Last message {ago(c.lastMessageAt).toLowerCase()}</p>
      </div>
      <dl className="mx-5 divide-y divide-sand rounded-2xl border border-sand text-[13px]">
        {c.email && <div className="flex items-center gap-2 px-3 py-2.5"><Mail className="size-4 shrink-0 text-muted-foreground" /><dd className="min-w-0 flex-1 truncate">{c.email}</dd><CopyBtn text={c.email} label="email" /></div>}
        {c.phone && <div className="flex items-center gap-2 px-3 py-2.5"><MessageSquare className="size-4 shrink-0 text-muted-foreground" /><dd className="min-w-0 flex-1 truncate">{c.phone}</dd><CopyBtn text={c.phone} label="phone" /></div>}
        <div className="flex items-center justify-between px-3 py-2.5"><dt className="text-muted-foreground">Channel</dt><dd><Badge tone={isSms(c.lastMessageType) ? 'blue' : 'neutral'}>{isSms(c.lastMessageType) ? 'SMS' : 'Email'}</Badge></dd></div>
      </dl>
      <p className="mx-5 mt-4 text-xs leading-relaxed text-muted-foreground">Replies go out from your author account. Readers answer straight into this inbox.</p>
    </div>
  )
}

export default function InboxPage({ onUnread }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [list, setList] = useState(null)
  const [error, setError] = useState('')
  const [openId, setOpenId] = useState(null)
  const [refreshing, setRefreshing] = useState(false)

  const load = useCallback((q, quiet) => {
    if (!quiet) setRefreshing(true)
    return myConversations(q).then((d) => { setList(d.conversations); setError('') }).catch((e) => setError(e.message)).finally(() => setRefreshing(false))
  }, [])
  useEffect(() => { const t = setTimeout(() => load(query), query ? 300 : 0); return () => clearTimeout(t) }, [query, load])
  usePoll(() => load(query, true), 30000)
  useEffect(() => { if (list && !query) onUnread?.(list.reduce((n, c) => n + (c.unread > 0 ? 1 : 0), 0)) }, [list, query, onUnread])

  const shown = useMemo(() => (list ?? []).filter((c) => filter === 'all' || (filter === 'unread' ? c.unread > 0 : filter === 'sms' ? isSms(c.lastMessageType) : !isSms(c.lastMessageType))), [list, filter])
  const counts = useMemo(() => ({ unread: (list ?? []).filter((c) => c.unread > 0).length }), [list])
  const open = list?.find((c) => c.id === openId)
  const markRead = useCallback((id) => setList((l) => l?.map((c) => (c.id === id ? { ...c, unread: 0 } : c))), [])

  return (
    <>
      <PageHeader title="Inbox" desc="Messages from readers who wrote through your website. Reply right here." />
      <Card className="flex h-[calc(100dvh-230px)] min-h-[560px] overflow-hidden">
        {/* list */}
        <div className={cn('flex w-full min-w-0 flex-col border-sand md:w-[340px] md:shrink-0 md:border-r', openId && 'hidden md:flex')}>
          <div className="space-y-3 border-b border-sand p-3">
            <div className="flex items-center gap-2">
              <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-full bg-[#F6F1E8] px-4 focus-within:ring-2 focus-within:ring-primary/20">
                <Search className="size-4 shrink-0 text-muted-foreground" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name or message" className="w-full border-0 bg-transparent p-0 text-sm focus:ring-0" />
              </label>
              <Btn size="icon" variant="ghost" onClick={() => load(query)} aria-label="Refresh"><RefreshCw className={cn('size-4', refreshing && 'animate-spin')} /></Btn>
            </div>
            <div className="flex gap-1.5 overflow-x-auto [scrollbar-width:none]">
              {FILTERS.map(([id, label]) => (
                <button key={id} type="button" onClick={() => setFilter(id)} aria-pressed={filter === id}
                  className={cn('inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition', filter === id ? 'bg-ink text-white' : 'bg-white text-muted-foreground ring-1 ring-sand hover:text-ink')}>
                  {label}{id === 'unread' && counts.unread > 0 && <span className={cn('rounded-full px-1.5 text-[10px]', filter === id ? 'bg-white/20' : 'bg-primary text-white')}>{counts.unread}</span>}
                </button>
              ))}
            </div>
          </div>
          {error && <p className="m-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          {!list && !error && <div className="space-y-1 p-2">{[0, 1, 2, 3, 4].map((i) => <div key={i} className="flex gap-3 p-3"><Skeleton className="size-10 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-3 w-1/2" /><Skeleton className="h-3 w-4/5" /></div></div>)}</div>}
          {list && shown.length === 0 && (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <Inbox className="size-8 text-[#D9CBB4]" />
              <p className="mt-3 text-sm font-semibold">{list.length === 0 ? 'No messages yet' : 'Nothing here'}</p>
              <p className="mt-1 text-xs text-muted-foreground">{list.length === 0 ? 'When a reader uses the contact form on your website, the message lands here.' : 'No conversation matches this filter.'}</p>
            </div>
          )}
          {list && shown.length > 0 && (
            <ul className="min-h-0 flex-1 overflow-y-auto p-2">
              {shown.map((c) => {
                const on = openId === c.id
                return (
                  <li key={c.id}>
                    <button type="button" onClick={() => setOpenId(c.id)} className={cn('relative flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition', on ? 'bg-[#F6F1E8]' : 'hover:bg-[#FBF8F2]')}>
                      <Avatar name={c.name} />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline justify-between gap-2">
                          <span className={cn('truncate text-sm', c.unread ? 'font-bold text-ink' : 'font-semibold text-ink/90')}>{c.name}</span>
                          <span className={cn('shrink-0 text-[11px]', c.unread ? 'font-semibold text-primary' : 'text-muted-foreground')}>{ago(c.lastMessageAt)}</span>
                        </span>
                        <span className={cn('mt-0.5 flex items-center gap-1.5 text-[13px]', c.unread ? 'text-ink' : 'text-muted-foreground')}>
                          {isSms(c.lastMessageType) ? <MessageSquare className="size-3 shrink-0" /> : <Mail className="size-3 shrink-0" />}
                          <span className="min-w-0 flex-1 truncate">{plain(c.lastMessage) || 'No message text'}</span>
                          {c.unread > 0 && <span className="size-2 shrink-0 rounded-full bg-primary" aria-label="Unread" />}
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* thread */}
        <div className={cn('min-w-0 flex-1 flex-col', openId ? 'flex' : 'hidden md:flex')}>
          {open
            ? <Thread key={open.id} conversation={open} onBack={() => setOpenId(null)} onSent={() => load(query, true)} onRead={markRead} />
            : (
              <div className="flex flex-1 flex-col items-center justify-center bg-[#FBF8F2] px-8 text-center">
                <span className="grid size-16 place-items-center rounded-2xl bg-white text-primary ring-1 ring-sand"><MessageSquare className="size-7" /></span>
                <p className="mt-4 font-serif text-xl">Pick a conversation</p>
                <p className="mt-1 max-w-xs text-sm text-muted-foreground">Read what readers wrote and reply by email or text, right from here.</p>
              </div>
            )}
        </div>

        {/* details */}
        {open && <div className="hidden w-[280px] shrink-0 border-l border-sand xl:block"><ContactPanel c={open} /></div>}
      </Card>
    </>
  )
}
