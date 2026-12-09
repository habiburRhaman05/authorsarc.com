import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, Loader2, Mail, MessageSquare, RefreshCw, Search, Send } from 'lucide-react'
import { cn } from '@/lib/utils'
import { myConversation, myConversations, replyConversation } from '@/lib/api'
import { Panel, initials } from '../parts'

const when = (iso) => {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toDateString() === new Date().toDateString() ? d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : d.toLocaleDateString([], { month: 'short', day: 'numeric' })
}
const isSms = (type) => /SMS/i.test(type || '')

/** The author's inbox: messages from fans (email / SMS) in their own account. Read and reply. */
export default function LiveConversations() {
  const [query, setQuery] = useState('')
  const [list, setList] = useState(null)
  const [error, setError] = useState('')
  const [openId, setOpenId] = useState(null)

  const load = useCallback((q) => {
    setError('')
    return myConversations(q).then((d) => setList(d.conversations)).catch((e) => setError(e.message))
  }, [])

  useEffect(() => {
    const id = setTimeout(() => { setList(null); load(query) }, 300)
    return () => clearTimeout(id)
  }, [query, load])

  const open = list?.find((c) => c.id === openId)

  return (
    <Panel className="grid min-h-[520px] overflow-hidden md:grid-cols-[340px_1fr]">
      {/* list */}
      <div className={cn('flex min-h-0 flex-col border-sand md:border-r', openId && 'hidden md:flex')}>
        <div className="flex items-center gap-2 border-b border-sand p-3">
          <label className="flex h-10 flex-1 items-center gap-2 rounded-full border border-sand px-4 text-sm">
            <Search className="size-4 text-muted-foreground" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search conversations" className="w-full border-0 bg-transparent p-0 text-sm focus:ring-0" />
          </label>
          <button type="button" onClick={() => { setList(null); load(query) }} className="grid size-10 place-items-center rounded-full border border-sand text-muted-foreground hover:text-ink" aria-label="Refresh"><RefreshCw className="size-4" /></button>
        </div>
        {error && <p className="p-6 text-sm text-red-600">{error}</p>}
        {!list && !error && <div className="flex justify-center p-12"><Loader2 className="size-5 animate-spin text-muted-foreground" /></div>}
        {list && list.length === 0 && <p className="p-10 text-center text-sm text-muted-foreground">No conversations yet. When a reader writes to you, it shows up here.</p>}
        {list && list.length > 0 && (
          <ul className="min-h-0 flex-1 divide-y divide-sand overflow-y-auto">
            {list.map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => setOpenId(c.id)} className={cn('flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-paper', openId === c.id && 'bg-paper')}>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-rustdeep">{initials(c.name)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className={cn('truncate text-sm', c.unread ? 'font-bold' : 'font-semibold')}>{c.name}</span>
                      <span className="shrink-0 text-[11px] text-muted-foreground">{when(c.lastMessageAt)}</span>
                    </span>
                    <span className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                      {isSms(c.lastMessageType) ? <MessageSquare className="size-3 shrink-0" /> : <Mail className="size-3 shrink-0" />}
                      <span className="truncate">{c.lastMessage || 'No message text'}</span>
                    </span>
                  </span>
                  {c.unread > 0 && <span className="mt-1 size-2 shrink-0 rounded-full bg-primary" aria-label="Unread" />}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* thread */}
      <div className={cn('flex min-h-0 flex-col', !openId && 'hidden md:flex')}>
        {openId ? <Thread key={openId} id={openId} conversation={open} onBack={() => setOpenId(null)} onSent={() => load(query)} />
          : <div className="grid flex-1 place-items-center p-10 text-center text-sm text-muted-foreground">Pick a conversation to read and reply.</div>}
      </div>
    </Panel>
  )
}

function Thread({ id, conversation, onBack, onSent }) {
  const [messages, setMessages] = useState(null)
  const [error, setError] = useState('')
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')
  const end = useRef(null)

  const load = useCallback(() => myConversation(id).then((d) => setMessages(d.messages)).catch((e) => setError(e.message)), [id])
  useEffect(() => { load() }, [load])
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }) }, [messages])

  const send = async (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setSending(true); setSendError('')
    try {
      await replyConversation(id, text.trim())
      setText('')
      await load()
      onSent()
    } catch (err) {
      setSendError(err.message)
    } finally {
      setSending(false)
    }
  }

  const lastInbound = messages && [...messages].reverse().find((m) => m.direction === 'inbound')
  const via = isSms(lastInbound?.type) ? 'text message' : 'email'

  return (
    <>
      <div className="flex items-center gap-3 border-b border-sand p-4">
        <button type="button" onClick={onBack} className="grid size-9 place-items-center rounded-full border border-sand md:hidden" aria-label="Back to conversations"><ArrowLeft className="size-4" /></button>
        <div className="min-w-0">
          <p className="truncate font-semibold">{conversation?.name || 'Conversation'}</p>
          {conversation?.email && <p className="truncate text-xs text-muted-foreground">{conversation.email}</p>}
        </div>
      </div>
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-paper/60 p-4">
        {error && <p className="text-sm text-red-600">{error}</p>}
        {!messages && !error && <div className="flex justify-center p-10"><Loader2 className="size-5 animate-spin text-muted-foreground" /></div>}
        {messages?.length === 0 && <p className="p-6 text-center text-sm text-muted-foreground">No messages in this conversation yet.</p>}
        {messages?.map((m) => (
          <div key={m.id} className={cn('flex', m.direction === 'outbound' ? 'justify-end' : 'justify-start')}>
            <div className={cn('max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-sm', m.direction === 'outbound' ? 'rounded-br-md bg-primary text-white' : 'rounded-bl-md border border-sand bg-white text-ink')}>
              <p className="whitespace-pre-wrap break-words">{m.body || <span className="italic opacity-70">(no text)</span>}</p>
              <p className={cn('mt-1 text-[10px]', m.direction === 'outbound' ? 'text-white/70' : 'text-muted-foreground')}>{when(m.at)}</p>
            </div>
          </div>
        ))}
        <div ref={end} />
      </div>
      <form onSubmit={send} className="border-t border-sand p-3">
        {sendError && <p role="alert" className="mb-2 text-sm text-red-600">{sendError}</p>}
        <div className="flex items-end gap-2">
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={2} maxLength={5000} placeholder={`Reply by ${via}…`} className="min-h-[44px] flex-1 resize-y rounded-2xl border-sand text-sm focus:border-primary focus:ring-primary/20"
            onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) send(e) }} />
          <button type="submit" disabled={sending || !text.trim()} className="inline-flex h-11 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-semibold text-white disabled:opacity-50">
            {sending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}Send
          </button>
        </div>
      </form>
    </>
  )
}
