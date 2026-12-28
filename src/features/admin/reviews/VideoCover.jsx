import { Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import { videoOf, youtubeCover } from '@/content/reviews'

/** The cover as visitors see it: the chosen picture, YouTube's own, or the first moment of the video. */
export default function VideoCover({ item, className, play = true }) {
  const video = videoOf(item.url)
  const src = item.cover.src || (video?.type === 'youtube' ? youtubeCover(video.src) : '')
  const style = { objectPosition: item.cover.src ? item.focus : undefined }
  return (
    <span className={cn('relative block shrink-0 overflow-hidden bg-ink', className)}>
      {src ? <img src={src} alt="" style={style} className="size-full object-cover" /> : video?.type === 'file' && <video src={`${video.src}#t=0.5`} preload="metadata" muted playsInline aria-hidden className="size-full object-cover" />}
      {play && <span className="absolute left-1/2 top-1/2 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink/65 text-white"><Play className="size-3 translate-x-px fill-current" /></span>}
    </span>
  )
}
