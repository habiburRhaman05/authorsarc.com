import { useState } from 'react'
import { Clapperboard, ImagePlus } from 'lucide-react'
import { Btn, Field, TextArea, TextInput, Toggle } from '@/components/dashboard/kit'
import { REVIEW_PAGES, VIDEO, videoOf } from '@/content/reviews'
import { cn } from '@/lib/utils'
import MediaPicker from '../media/MediaPicker'
import { ItemDrawer, Marked, useItemForm } from '../components/ItemDrawer'
import Places from '../components/Places'
import VideoCover from './VideoCover'

export default function VideoDrawer({ item, isNew, onDone, onClose }) {
  const editor = useItemForm({ item, fields: VIDEO, onDone, onClose })
  const { form, set, problems } = editor
  const [picking, setPicking] = useState('')
  const video = videoOf(form.url)
  const onAddress = (url) => set({ url, ...(/\/shorts\//i.test(url) ? { upright: true } : {}) })

  return (
    <ItemDrawer title={isNew ? 'Add a video' : 'Edit video'} isNew={isNew} editor={editor}>
      <Marked error={problems.url} className="space-y-3">
        {video && <Player video={video} upright={form.upright} />}
        {video?.type === 'file'
          ? <div className="flex flex-wrap gap-2"><Btn size="sm" icon={Clapperboard} onClick={() => setPicking('video')}>Change video</Btn><Btn size="sm" variant="ghost" onClick={() => set({ url: '' })}>Use a link instead</Btn></div>
          : (
            <>
              <Field label="Video" required error={problems.url} hint="An unlisted YouTube video works too.">{(id) => <TextInput id={id} type="url" inputMode="url" placeholder="Paste a YouTube or Vimeo link" error={problems.url} value={form.url} onChange={(e) => onAddress(e.target.value)} />}</Field>
              <Btn size="sm" icon={Clapperboard} onClick={() => setPicking('video')}>Upload or choose from media</Btn>
            </>
          )}
      </Marked>
      <div className="grid gap-5 sm:grid-cols-2">
        <Marked error={problems.name}><Field label="Name" required error={problems.name}>{(id) => <TextInput id={id} maxLength={80} error={problems.name} value={form.name} onChange={(e) => set({ name: e.target.value })} />}</Field></Marked>
        <Field label="Who they are">{(id) => <TextInput id={id} maxLength={100} placeholder="Author of The Quiet Shore" value={form.role} onChange={(e) => set({ role: e.target.value })} />}</Field>
      </div>
      <Field label="In one sentence" hint="Large text on the two big cards." count={form.quote.length} recommended={90}>{(id) => <TextArea id={id} rows={2} maxLength={300} placeholder="I finally have one place to send readers." value={form.quote} onChange={(e) => set({ quote: e.target.value })} />}</Field>
      <Cover form={form} set={set} error={problems.cover} onChoose={() => setPicking('image')} />
      <div className="flex items-center justify-between gap-4"><span className="text-[13px] font-semibold text-ink">{VIDEO.upright.label}</span><Toggle checked={form.upright} onChange={(upright) => set({ upright })} label={VIDEO.upright.label} /></div>
      <Places pages={REVIEW_PAGES} form={form} set={set} />
      {picking && <MediaPicker kind={picking} current={picking === 'video' ? form.url : form.cover.src} onClose={() => setPicking('')}
        onPick={(m) => { set(picking === 'video' ? { url: m.url, upright: m.height > m.width } : { cover: { src: m.url, alt: '' }, focus: VIDEO.focus.value }); setPicking('') }} />}
    </ItemDrawer>
  )
}

function Player({ video, upright }) {
  const frame = cn('mx-auto block rounded-2xl bg-ink', upright ? 'aspect-[9/16] h-72' : 'aspect-video w-full')
  if (video.type === 'file') return <video key={video.src} src={video.src} controls preload="metadata" playsInline className={cn(frame, 'object-contain')} />
  const src = video.type === 'youtube' ? `https://www.youtube-nocookie.com/embed/${video.src}?rel=0` : `https://player.vimeo.com/video/${video.src}${video.hash ? `?h=${video.hash}` : ''}`
  return <iframe key={src} src={src} title="The video" className={frame} allow="fullscreen; picture-in-picture; encrypted-media" allowFullScreen />
}

/** The cover, cropped as on the website. A click on the whole picture says which part must stay visible. */
function Cover({ form, set, error, onChoose }) {
  const hasOwn = Boolean(form.cover.src)
  const [x, y] = form.focus.split(' ')
  const point = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    const part = (at, start, size) => `${Math.round(Math.min(100, Math.max(0, ((at - start) / size) * 100)))}%`
    if (e.detail > 0) set({ focus: `${part(e.clientX, box.left, box.width)} ${part(e.clientY, box.top, box.height)}` }) // a click, not the Enter key
  }
  return (
    <Marked error={error}>
      <p className="mb-1.5 text-[13px] font-semibold text-ink">{VIDEO.cover.label}</p>
      <div className="rounded-xl border border-[#E3D8C6] p-4">
        {hasOwn && (
          <div className="mb-4 flex items-start gap-4">
            <div className="min-w-0 flex-1">
              <button type="button" onClick={point} aria-label="Choose the part that stays visible" className="relative mx-auto block w-fit cursor-crosshair overflow-hidden rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20">
                <img src={form.cover.src} alt="" className="block max-h-48 max-w-full" />
                <span aria-hidden style={{ left: x, top: y }} className="absolute size-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white shadow-[0_0_0_2px_rgba(25,26,34,.55)]" />
              </button>
              <p className="mt-2 text-center text-xs text-muted-foreground">Click the face: it always stays visible.</p>
            </div>
            <VideoCover item={form} play={false} className="h-40 w-[102px] rounded-xl" />
          </div>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <Btn size="sm" icon={ImagePlus} onClick={onChoose}>{hasOwn ? 'Change cover' : 'Choose a cover'}</Btn>
          {hasOwn && <Btn size="sm" variant="ghost" onClick={() => set({ cover: VIDEO.cover.value })}>Remove</Btn>}
          {!hasOwn && !error && <span className="text-xs text-muted-foreground">Without one, a moment from the video is used.</span>}
        </div>
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
    </Marked>
  )
}
