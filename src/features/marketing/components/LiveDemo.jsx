'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { InkFill } from '@/components/brand/ButtonEffects'
import { Eyebrow, HaveDemo } from '@/components/brand/Brand'
import { useSettings } from '@/content/ContentProvider'
import { Rich } from '@/content/Rich'

/*
 * Sneak Peek promotion. The large video is an edited screen recording of the real Sneak Peek with a sample
 * book: title and name, cover upload, styles, free signup, the saved link, and the finished website. Each step
 * is named inside the video itself.
 * Phones get their own tall cut, framed closer so the text can be read.
 * The recording plays only while it is on screen, has a pause button, and stays on its still picture
 * for visitors who have asked their device for less motion.
 *
 * To replace the recordings, swap the files below (keep the names; 16:10 and 4:5).
 */
const CUTS = {
  wide: { src: '/sneak-peek/demo-wide.mp4', poster: '/sneak-peek/demo-wide-poster.jpg' },
  tall: { src: '/sneak-peek/demo-tall.mp4', poster: '/sneak-peek/demo-tall-poster.jpg' },
}
export function LiveDemo({ c }) {
  const { contact } = useSettings()
  const videoRef = useRef(null)
  const wantsPlay = useRef(true) // false once the visitor pauses it themselves
  const [playing, setPlaying] = useState(false)
  const [cut, setCut] = useState(null) // chosen in the browser, so a phone never downloads the wide file

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)')
    const pick = () => setCut(mq.matches ? 'tall' : 'wide')
    pick()
    mq.addEventListener('change', pick)
    return () => mq.removeEventListener('change', pick)
  }, [])

  useEffect(() => {
    const v = videoRef.current
    if (!v || !cut) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { wantsPlay.current = false; return undefined }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && wantsPlay.current) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.4 })
    io.observe(v)
    return () => io.disconnect()
  }, [cut])

  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) { wantsPlay.current = true; v.play().catch(() => {}) } else { wantsPlay.current = false; v.pause() }
  }

  return (
    <section id="demo" className="overflow-hidden bg-gradient-to-br from-[#FFE9DF] via-[#FBF3EA] to-[#E8F0E6] px-5 py-14 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal mx-auto max-w-5xl text-center">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className="mt-2 font-serif text-[26px] min-[360px]:text-[29px] font-semibold leading-[1.12] text-ink sm:text-[38px] md:text-[40px] lg:text-[54px]">
            <Rich mark="italic text-rust" short="whitespace-nowrap">{c.heading}</Rich>
          </h2>
          <p className="mx-auto mt-4 max-w-[40rem] text-[16px] leading-[1.6] text-[#4E5058] sm:text-[18px] md:mt-5 md:text-[20px]">
            {c.text}
          </p>
        </div>

        {/* the real Sneak Peek, recorded */}
        <figure className="reveal mx-auto mt-8 max-w-[1000px] md:mt-12">
          <div className="relative overflow-hidden rounded-[20px] border border-black/10 bg-white p-1.5 shadow-[0_50px_90px_-50px_rgba(25,26,34,.6)] sm:rounded-[30px] sm:p-2.5">
            <video ref={videoRef} src={cut ? CUTS[cut].src : undefined} poster={cut ? CUTS[cut].poster : undefined} muted loop playsInline preload="metadata"
              onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
              aria-label="Screen recording of the Sneak Peek: a book title and name are typed, a cover is uploaded, five styles are tried, the author signs up free, copies the saved link and opens the finished website on desktop and phone."
              className="block aspect-[4/5] w-full rounded-[15px] bg-ink sm:aspect-[16/10] object-cover sm:rounded-[21px]" />
            <button type="button" onClick={toggle} aria-label={playing ? 'Pause the recording' : 'Play the recording'}
              className="absolute bottom-3 right-3 grid size-10 place-items-center sm:size-11 rounded-full border border-black/10 bg-white/95 text-ink shadow-md transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust/60 sm:bottom-5 sm:right-5">
              {playing ? <Pause className="size-4 fill-current" /> : <Play className="size-4 translate-x-px fill-current" />}
            </button>
          </div>
          <figcaption className="mt-3 text-center text-[13px] text-ink/65 sm:text-[14px]">{c.videoNote}</figcaption>
        </figure>

        <div className="reveal mt-8 flex flex-col items-center gap-3 text-center md:mt-12">
          <a href={contact.demo} target="_blank" rel="noopener"
            className="btn-ink whitespace-nowrap font-serif text-[16px] font-semibold sm:text-[17px]">
            <InkFill icon={ArrowUpRight} up>{c.button}</InkFill>
          </a>
          <p className="text-[13.5px] text-ink/65 sm:text-[14px]">{c.note}</p>
          <HaveDemo />
          {c.quote && <figure className="mt-4 flex items-center gap-3 text-left">
            <img src="/sneak-peek/aria-avatar.webp" alt="" loading="lazy" className="size-11 shrink-0 rounded-full border-2 border-white object-cover shadow-md sm:size-12" />
            <blockquote className="font-serif text-[15px] italic leading-snug text-ink sm:text-[16.5px]">{c.quote} <span className="font-semibold not-italic text-rust">Aria</span></blockquote>
          </figure>}
        </div>
      </div>
    </section>
  )
}
