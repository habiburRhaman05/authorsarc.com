'use client'

import { useRef, useState } from 'react'
import { toast } from 'sonner'
import { Images, SearchX } from 'lucide-react'
import { Btn, EmptyState, ErrorNote, PageHeader } from '@/components/dashboard/kit'
import { cn } from '@/lib/utils'
import { restoreMedia } from '../api'
import MediaDrawer from './MediaDrawer'
import { DropZone, MediaGrid, SearchBox, UploadButton, UploadQueue } from './MediaParts'
import { useLibrary, useUploads } from './useMedia'

const KINDS = [['', 'All'], ['image', 'Pictures'], ['video', 'Videos']]

export default function MediaPage() {
  const [filter, setFilter] = useState({ q: '', kind: '' })
  const [open, setOpen] = useState(null)
  const library = useLibrary(filter)
  const uploaded = useRef(0) // files counted in the message on screen
  const uploads = useUploads((media) => {
    if (!filter.q && (!filter.kind || filter.kind === media.kind)) library.change((items) => [media, ...items], 1)
    uploaded.current += 1
    const reset = () => { uploaded.current = 0 }
    toast.success(uploaded.current === 1 ? 'File uploaded' : `${uploaded.current} files uploaded`, { id: 'uploaded', position: 'bottom-right', onAutoClose: reset, onDismiss: reset })
  })
  const isFiltered = Boolean(filter.q || filter.kind)
  const isEmpty = library.items?.length === 0

  const onRemoved = (media) => {
    setOpen(null)
    library.change((items) => items.filter((m) => m.id !== media.id), -1)
    toast.success('Removed from the library', {
      action: { label: 'Undo', onClick: () => restoreMedia(media.id).then(library.reload, (e) => toast.error(e.message)) },
      duration: 8000,
    })
  }

  return (
    <DropZone onFiles={uploads.add} className="min-h-[70vh]">
      <PageHeader title="Media" desc={<>Pictures and videos for your website.<span className="hidden lg:inline"> Drop files anywhere on this page.</span></>} actions={<UploadButton onFiles={uploads.add} />} />
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Show" className="flex w-fit rounded-full bg-[#F1EBDF] p-1">
          {KINDS.map(([kind, label]) => (
            <button key={kind} type="button" aria-pressed={filter.kind === kind} onClick={() => setFilter((f) => ({ ...f, kind }))}
              className={cn('rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20', filter.kind === kind ? 'bg-white text-ink shadow-sm' : 'text-ink/60 hover:text-ink')}>{label}</button>
          ))}
        </div>
        <SearchBox className="sm:w-72" onSearch={(q) => setFilter((f) => (f.q === q ? f : { ...f, q }))} />
      </div>
      <UploadQueue uploads={uploads} />
      {library.error && <div className="mb-5"><ErrorNote onRetry={library.reload}>{library.error}</ErrorNote></div>}
      {isEmpty && (isFiltered
        ? <EmptyState icon={SearchX} title="Nothing found">Try another word or show all files.</EmptyState>
        : <EmptyState icon={Images} title="Your library is empty" action={<UploadButton onFiles={uploads.add}>Upload your first file</UploadButton>}>Pictures up to 10 MB and videos up to 100 MB. Large photos are made smaller for you.</EmptyState>)}
      {!isEmpty && !(library.error && !library.items) && <MediaGrid items={library.items} onPick={setOpen} className="grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6" />}
      {library.hasMore && <div className="mt-8 text-center"><Btn loading={library.loading} onClick={library.more}>Show more</Btn></div>}
      {open && <MediaDrawer key={open.id} media={open} onClose={() => setOpen(null)} onRemoved={onRemoved}
        onSaved={(next) => { setOpen(next); library.change((items) => items.map((m) => (m.id === next.id ? next : m))) }} />}
    </DropZone>
  )
}
