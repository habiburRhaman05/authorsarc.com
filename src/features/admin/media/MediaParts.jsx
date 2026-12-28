import { useEffect, useRef, useState } from 'react'
import { Loader2, Play, RotateCcw, Search, Upload, X } from 'lucide-react'
import { Btn, Skeleton, TextInput } from '@/components/dashboard/kit'
import { cn } from '@/lib/utils'
import { IMAGE_TYPES, VIDEO_TYPES } from './files'

/** A picture, or the first moment of a video. */
export function Thumb({ media, className }) {
  if (media.kind === 'video') return <video src={`${media.url}#t=0.5`} preload="metadata" muted playsInline aria-hidden className={className} />
  return <img src={media.url} alt="" loading="lazy" className={className} />
}

/** Tiles to click. `current` is the address of the chosen one. */
export function MediaGrid({ items, onPick, current, className }) {
  if (!items) return <div className={cn('grid gap-3', className)}>{Array.from({ length: 12 }, (_, i) => <Skeleton key={i} className="aspect-square rounded-xl" />)}</div>
  return (
    <ul className={cn('grid gap-3', className)}>
      {items.map((m) => (
        <li key={m.id} className="min-w-0">
          <button type="button" onClick={() => onPick(m)} aria-label={m.name} aria-pressed={current ? m.url === current : undefined} title={m.name}
            className="group relative block aspect-square w-full overflow-hidden rounded-xl bg-[#F1EBDF] outline-none ring-1 ring-black/[.06] transition hover:ring-2 hover:ring-ink/30 focus-visible:ring-4 focus-visible:ring-primary/30 aria-pressed:ring-[3px] aria-pressed:ring-primary">
            <Thumb media={m} className="size-full object-cover transition duration-300 group-hover:scale-[1.03]" />
            {m.kind === 'video' && <span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink/70 text-white"><Play className="size-4 translate-x-px fill-current" /></span>}
          </button>
          <p className="mt-1.5 truncate text-[12.5px] text-ink/75">{m.name}</p>
        </li>
      ))}
    </ul>
  )
}

/** Files being uploaded, and the ones that did not work. */
export function UploadQueue({ uploads }) {
  if (uploads.queue.length === 0) return null
  return (
    <ul className="mb-5 space-y-2" aria-live="polite">
      {uploads.queue.map((u) => (
        <li key={u.id} className={cn('relative flex items-center gap-3 overflow-hidden rounded-xl border bg-white px-4 py-2.5 text-sm', u.error ? 'border-red-200' : 'border-sand')}>
          {!u.error && <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary transition-transform" style={{ transform: `scaleX(${u.progress})` }} />}
          {!u.error && <Loader2 className={cn('size-4 shrink-0 text-primary', u.state === 'sending' && 'animate-spin')} />}
          <span className="min-w-0 flex-1"><span className="block truncate font-medium text-ink">{u.name}</span>{u.error && <span className="block text-[13px] text-red-700">{u.error}</span>}</span>
          {u.state === 'sending' && <span className="text-[13px] tabular-nums text-muted-foreground">{u.progress < 1 ? `${Math.round(u.progress * 100)}%` : 'Saving…'}</span>}
          {u.state === 'waiting' && <span className="text-[13px] text-muted-foreground">Waiting</span>}
          {u.state === 'failed' && <Btn size="sm" icon={RotateCcw} onClick={() => uploads.retry(u.id)}>Try again</Btn>}
          {u.error && <Btn variant="ghost" size="icon-sm" onClick={() => uploads.dismiss(u.id)} aria-label={`Dismiss ${u.name}`}><X className="size-3.5" /></Btn>}
        </li>
      ))}
    </ul>
  )
}

export function UploadButton({ onFiles, kinds = ['image', 'video'], multiple = true, children = 'Upload', ...props }) {
  const input = useRef(null)
  const accept = [...(kinds.includes('image') ? IMAGE_TYPES : []), ...(kinds.includes('video') ? VIDEO_TYPES : [])].join(',')
  return (
    <>
      <input ref={input} type="file" accept={accept} multiple={multiple} hidden onChange={(e) => { if (e.target.files.length) onFiles([...e.target.files]); e.target.value = '' }} />
      <Btn variant="primary" icon={Upload} onClick={() => input.current.click()} {...props}>{children}</Btn>
    </>
  )
}

/** Files can be dropped anywhere on it. */
export function DropZone({ onFiles, className, children }) {
  const [over, setOver] = useState(false)
  const depth = useRef(0) // dragging over a child fires leave + enter
  const isFiles = (e) => e.dataTransfer.types.includes('Files')
  return (
    <div className={cn('relative', className)}
      onDragEnter={(e) => { if (isFiles(e)) { depth.current += 1; setOver(true) } }}
      onDragLeave={(e) => { if (isFiles(e)) { depth.current -= 1; if (depth.current <= 0) { depth.current = 0; setOver(false) } } }}
      onDragOver={(e) => isFiles(e) && e.preventDefault()}
      onDrop={(e) => { if (!isFiles(e)) return; e.preventDefault(); depth.current = 0; setOver(false); onFiles([...e.dataTransfer.files]) }}>
      {children}
      {over && <div className="pointer-events-none absolute -inset-2 z-20 grid place-items-center rounded-3xl border-2 border-dashed border-primary bg-paper/90 font-serif text-2xl text-ink">Drop to upload</div>}
    </div>
  )
}

/** Calls onSearch shortly after typing stops. */
export function SearchBox({ onSearch, className }) {
  const [typed, setTyped] = useState('')
  const search = useRef(onSearch)
  useEffect(() => { search.current = onSearch })
  useEffect(() => { const id = setTimeout(() => search.current(typed.trim()), 250); return () => clearTimeout(id) }, [typed])
  return (
    <label className={cn('relative block', className)}>
      <span className="sr-only">Search media</span>
      <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <TextInput type="search" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Search by name" className="pl-10" />
    </label>
  )
}
