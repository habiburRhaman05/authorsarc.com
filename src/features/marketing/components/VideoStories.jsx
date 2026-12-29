'use client'

import { TextLink } from '@/components/brand/Brand'
import { RollLabel } from '@/components/brand/ButtonEffects'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from 'lucide-react'
import { Link } from '@/lib/router'
import { cn } from '@/lib/utils'
import { useReviews } from '@/content/ContentProvider'

/*
 * Author video stories: two large cards on top, then an ink card with arrows beside a sliding row of tall
 * cards. Every card opens the video in a player over the page. Used on the homepage and on /reviews.
 */

export const embedSrc = (video) => {
  if (video.type === 'youtube') return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.src)}?autoplay=1&rel=0&modestbranding=1`
  if (video.type === 'vimeo') return `https://player.vimeo.com/video/${encodeURIComponent(video.src)}?${video.hash ? `h=${video.hash}&` : ''}autoplay=1&title=0&byline=0&portrait=0`
  return null
}

/** The cover picture, or the first moment of the file. */
function StoryPicture({ t, className }) {
  const { poster } = t.video
  const style = t.video.focus ? { objectPosition: t.video.focus } : undefined
  const cls = cn('absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-[1.04]', className)
  if (poster) return <img src={poster} alt="" loading="lazy" style={style} className={cls} />
  if (t.video.type === 'file') return <video src={`${t.video.src}#t=0.5`} preload="metadata" muted playsInline aria-hidden style={style} className={cls} />
  return null
}

const focusRing = 'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rust/50'

/** Large card: the author's words over the picture. */
function FeatureCard({ t, onPlay, wide }) {
  return (
    <button type="button" onClick={() => onPlay(t)} aria-label={`Play ${t.name}'s video`}
      className={cn('group relative flex min-h-[270px] w-full flex-col items-start overflow-hidden rounded-[24px] bg-ink p-5 text-left text-white sm:min-h-[340px] sm:rounded-[28px] sm:p-8', wide && 'md:min-h-[440px]', focusRing)}>
      {/* the picture sits to the right and melts into the ink, so the words never cover a face */}
      <span aria-hidden className="absolute inset-y-0 right-0 w-[74%] overflow-hidden">
        <StoryPicture t={t} />
        <span className="absolute inset-0 bg-gradient-to-r from-ink via-ink/65 via-30% to-transparent to-65%" />
        <span className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent to-45%" />
      </span>
      <span className="relative rounded-full border border-white/45 px-3 py-1 text-[11px] font-bold uppercase tracking-[1.8px]">Author story</span>
      <span className="relative mt-4 max-w-[54%] font-serif text-[19px] font-semibold leading-[1.28] sm:mt-5 sm:max-w-[50%] sm:text-[24px] md:text-[21px] lg:text-[25px]">{t.quote ? `“${t.quote}”` : `${t.name} on life with an author home`}</span>
      <span className="relative mt-auto flex w-full items-end justify-between gap-4 pt-6">
        <span className="min-w-0">
          <b className="block truncate text-[15px]">{t.name}</b>
          {t.role && <span className="block truncate text-[13.5px] text-white/80">{t.role}</span>}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-rust px-4 py-2 font-serif text-[14px] font-semibold transition group-hover:bg-rustdeep sm:px-5 sm:py-2.5 sm:text-[15px]">
          Play video <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </span>
    </button>
  )
}

/** Tall card in the sliding row. */
function TallCard({ t, onPlay }) {
  return (
    <button type="button" onClick={() => onPlay(t)} aria-label={`Play ${t.name}'s video`}
      className={cn('group relative block h-[320px] w-[204px] shrink-0 snap-start overflow-hidden rounded-[22px] bg-ink text-left text-white sm:h-[344px] sm:w-[220px] sm:rounded-[24px]', focusRing, 'focus-visible:ring-inset')}>
      <StoryPicture t={t} />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/90 to-transparent" />
      <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-rust/90 shadow-[0_10px_24px_-8px_rgba(25,26,34,.6)] transition duration-300 group-hover:scale-110 group-hover:bg-rust">
        <Play className="size-5 translate-x-[1.5px] fill-current" strokeWidth={0} />
      </span>
      <span className="absolute inset-x-4 bottom-4">
        <b className="block truncate text-[15px]">{t.name}</b>
        {t.role && <span className="block truncate text-[13px] text-white/80">{t.role}</span>}
      </span>
    </button>
  )
}

const arrowCls = 'grid size-11 place-items-center rounded-full border border-white/30 text-white transition hover:border-white hover:bg-white hover:text-ink disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust'

/** The ink card and the row it moves. */
function StoryRail({ list, onPlay, heading, text, cta }) {
  const railRef = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const measure = useCallback(() => {
    const el = railRef.current
    if (!el) return
    const next = { start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 }
    setEdge((p) => (p.start === next.start && p.end === next.end ? p : next))
  }, [])
  useEffect(() => {
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(railRef.current)
    return () => ro.disconnect()
  }, [measure, list.length])
  const slide = (dir) => {
    const el = railRef.current
    const step = (el.firstElementChild?.offsetWidth ?? 220) + 16
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * step * Math.max(1, Math.floor(el.clientWidth / step) - 1), behavior: calm ? 'auto' : 'smooth' })
  }
  // Fade only the side that has more to show.
  const mask = `linear-gradient(90deg, ${edge.start ? '#000' : 'transparent'}, #000 56px, #000 calc(100% - 56px), ${edge.end ? '#000' : 'transparent'})`

  return (
    <div className="mt-4 grid gap-4 sm:mt-5 sm:gap-5 lg:grid-cols-[272px_minmax(0,1fr)]">
      <div className="flex flex-col rounded-[24px] bg-ink p-6 text-left text-white sm:rounded-[28px] sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[12px] font-bold uppercase leading-[1.4] tracking-[2px] text-gold">More<br />stories</p>
          {!(edge.start && edge.end) && (
            <div className="flex gap-2">
              <button type="button" onClick={() => slide(-1)} disabled={edge.start} aria-label="Previous stories" className={arrowCls}><ArrowLeft className="size-[18px]" /></button>
              <button type="button" onClick={() => slide(1)} disabled={edge.end} aria-label="More stories" className={arrowCls}><ArrowRight className="size-[18px]" /></button>
            </div>
          )}
        </div>
        <p className="mt-5 font-serif text-[27px] font-semibold leading-[1.15] lg:mt-7 lg:text-[30px]">{heading}</p>
        <p className="mt-3 text-[15px] leading-[1.5] text-white/75">{text}</p>
        <Link to={cta.to} className="mt-6 btn-roll inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-serif text-[15px] font-semibold text-ink transition hover:bg-rust hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust sm:self-start sm:px-7 lg:mt-auto lg:self-stretch lg:px-5"><RollLabel>{cta.label}</RollLabel></Link>
      </div>
      <div ref={railRef} onScroll={measure} role="group" aria-label="More author stories" style={{ maskImage: mask, WebkitMaskImage: mask }}
        className="flex min-w-0 snap-x gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {list.map((t) => <TallCard key={t.id} t={t} onPlay={onPlay} />)}
      </div>
    </div>
  )
}

/** The video over the page. Esc, the close button or a click outside closes it. */
function StoryLightbox({ t, onClose }) {
  const boxRef = useRef(null)
  const closeRef = useRef(null)
  useEffect(() => {
    const before = document.activeElement
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab') return undefined
      // keep the keyboard inside the player
      const items = [...boxRef.current.querySelectorAll('button, video, iframe')]
      const i = items.indexOf(document.activeElement)
      if (e.shiftKey ? i <= 0 : i === items.length - 1) { e.preventDefault(); items[e.shiftKey ? items.length - 1 : 0].focus() }
      return undefined
    }
    document.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = overflow; document.removeEventListener('keydown', onKey); before?.focus?.() }
  }, [onClose])
  const src = embedSrc(t.video)
  const frame = t.video.vertical ? 'mx-auto aspect-[9/16] h-[72svh] max-w-full' : 'aspect-video w-full'
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={`${t.name}'s video`} onClick={onClose} className="fixed inset-0 z-[120] grid place-items-center overflow-y-auto bg-ink/90 p-4 animate-in fade-in duration-200">
      <div ref={boxRef} onClick={(e) => e.stopPropagation()} className={cn('w-full', t.video.vertical ? 'max-w-md' : 'max-w-5xl')}>
        <div className="mb-3 flex items-center justify-between gap-4 text-white">
          <p className="min-w-0 truncate text-[15px]"><b>{t.name}</b>{t.role && <span className="text-white/75">, {t.role}</span>}</p>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close video" className="grid size-11 shrink-0 place-items-center rounded-full bg-white/15 transition hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><X className="size-5" /></button>
        </div>
        <div className="overflow-hidden rounded-[18px] bg-black sm:rounded-[24px]">
          {src
            ? <iframe src={src} title={`${t.name}'s video`} className={cn('block', frame)} allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen />
            : <video src={t.video.src} poster={t.video.poster || undefined} className={cn('block object-contain', frame)} controls autoPlay playsInline />}
        </div>
      </div>
    </div>,
    document.body,
  )
}

/** The whole block. Shows nothing while there are no videos; the sliding row appears from the third video on. */
export function StoryWall({ list, heading, text, cta, className }) {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  if (!list.length) return null
  const top = list.slice(0, 2)
  const rest = list.slice(2)
  return (
    <div className={className}>
      <div className={cn('grid gap-4 sm:gap-5', top.length > 1 && 'md:grid-cols-2')}>
        {top.map((t) => <FeatureCard key={t.id} t={t} onPlay={setOpen} wide={top.length === 1} />)}
      </div>
      {rest.length > 0 && <StoryRail list={rest} onPlay={setOpen} heading={heading} text={text} cta={cta} />}
      {open && <StoryLightbox t={open} onClose={close} />}
    </div>
  )
}

/** Homepage block inside "From our authors". */
export function HomeStories({ heading, text }) {
  const { videos } = useReviews('onHome')
  const all = { to: '/reviews', label: 'See all reviews' }
  return (
    <>
      <StoryWall list={videos} className="reveal mx-auto mt-9 max-w-6xl px-4 sm:px-5 md:mt-14" heading={heading} text={text} cta={all} />
      {/* one or two videos have no card with the button */}
      {videos.length < 3 && <div className="mt-6 text-center"><TextLink to={all.to}>{all.label}</TextLink></div>}
    </>
  )
}
