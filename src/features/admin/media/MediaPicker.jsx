import { useState } from 'react'
import { Btn, Dialog, ErrorNote } from '@/components/dashboard/kit'
import { DropZone, MediaGrid, SearchBox, UploadButton, UploadQueue } from './MediaParts'
import { useLibrary, useUploads } from './useMedia'

/** Choose a file from the library, or upload one and use it right away. */
export default function MediaPicker({ kind = 'image', current, onPick, onClose }) {
  const [q, setQ] = useState('')
  const library = useLibrary({ q, kind })
  const uploads = useUploads(onPick, [kind])
  const add = (files) => uploads.add(files.slice(0, 1))
  return (
    <Dialog open onClose={onClose} title={kind === 'video' ? 'Choose a video' : 'Choose a picture'} className="max-w-3xl">
      <DropZone onFiles={add}>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:justify-between">
          <SearchBox className="sm:w-72" onSearch={setQ} />
          <UploadButton kinds={[kind]} multiple={false} disabled={uploads.busy} className="justify-center" onFiles={add}>Upload new</UploadButton>
        </div>
        <UploadQueue uploads={uploads} />
        {library.error && <ErrorNote onRetry={library.reload}>{library.error}</ErrorNote>}
        <div className="-mx-1 h-[46vh] overflow-y-auto p-1">
          {library.items?.length === 0
            ? <p className="grid h-full place-items-center text-center text-sm text-muted-foreground">{q ? 'Nothing found.' : 'Nothing here yet. Upload a file or drop it here.'}</p>
            : !library.error && <MediaGrid items={library.items} current={current} onPick={onPick} className="grid-cols-3 sm:grid-cols-5" />}
          {library.hasMore && <div className="py-5 text-center"><Btn size="sm" loading={library.loading} onClick={library.more}>Show more</Btn></div>}
        </div>
      </DropZone>
    </Dialog>
  )
}
