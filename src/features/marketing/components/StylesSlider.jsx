'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'

const EVERY = 3500
const ROUND = 'grid size-11 place-items-center rounded-full border border-ink/20 bg-white text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white'

/**
 * The website styles in cards of one size. It moves on by itself, one card at a time and without an end: the cards are there twice, and
 * the row steps back by one round when it is in the second. It rests under the mouse, while someone uses it, and off the screen.
 */
export default function StylesSlider({ templates }) {
  const row = useRef(null)
  const count = templates.length
  const endless = count > 3
  const cards = endless ? [...templates, ...templates] : templates
  const [at, setAt] = useState(0)
  const [paused, setPaused] = useState(false)
  const [resting, setResting] = useState(false)
  const [visible, setVisible] = useState(false)

  const width = () => row.current.children[1].offsetLeft - row.current.children[0].offsetLeft
  const place = () => Math.round(row.current.scrollLeft / width())
  const jump = (cardsAway) => row.current.scrollTo({ left: row.current.scrollLeft + cardsAway * width(), behavior: 'instant' })

  const go = useCallback((by) => {
    const el = row.current
    if (endless && by > 0 && place() >= count) jump(-count)
    if (endless && by < 0 && place() === 0) jump(count)
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    const next = !endless && by > 0 && atEnd ? 0 : Math.max(0, place() + by)
    el.scrollTo({ left: next * width(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }, [count, endless])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 })
    io.observe(row.current)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!visible || paused || resting || count < 2) return undefined
    const timer = setInterval(() => go(1), EVERY)
    return () => clearInterval(timer)
  }, [visible, paused, resting, count, go])

  const settle = useRef(0)
  const onScroll = () => {
    if (count < 2) return
    setAt(place() % count)
    clearTimeout(settle.current)
    settle.current = setTimeout(() => { if (row.current && endless && place() >= count) jump(-count) }, 160)
  }

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Website styles" className="mt-5 md:mt-6"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setResting(true)} onPointerLeave={(e) => e.pointerType === 'mouse' && setResting(false)}
      onTouchStart={() => setResting(true)} onTouchEnd={() => setTimeout(() => setResting(false), 2500)}
      onFocus={(e) => e.target.matches(':focus-visible') && setResting(true)} onBlur={() => setResting(false)}>
      <ul ref={row} onScroll={onScroll} className="relative -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:scroll-px-0 md:gap-5 md:px-0 [&::-webkit-scrollbar]:hidden">
        {cards.map((t, i) => (
          <li key={i} aria-hidden={i >= count || undefined} className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-16px)/2)] md:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]">
            <a href={t.demo} target="_blank" rel="noopener" tabIndex={i >= count ? -1 : undefined} className="group block">
              <span className="block aspect-[3/2] overflow-hidden rounded-[16px] border-2 border-black">
                <img src={t.image.src} alt={t.image.alt || `Sample author website in the ${t.name} style`} loading="lazy" className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
              </span>
              <span className="mt-2.5 block font-serif text-[18px] font-semibold text-ink underline-offset-4 group-hover:underline md:text-[20px]">{t.name}</span>
              {t.blurb && <span className="block text-[15px] text-[#5E6169] md:text-[16px]">{t.blurb}</span>}
            </a>
          </li>
        ))}
      </ul>
      {count > 1 && (
        <div className="mt-5 flex items-center justify-center gap-3">
          <button type="button" aria-label="Previous style" onClick={() => go(-1)} className={ROUND}><ChevronLeft aria-hidden="true" className="size-5" /></button>
          <span aria-hidden="true" className="flex items-center gap-1.5 px-1">{templates.map((t, i) => <i key={t.id} className={cn('h-2 rounded-full transition-all duration-300', i === at ? 'w-7 bg-rust' : 'w-2 bg-ink/20')} />)}</span>
          <button type="button" aria-label="Next style" onClick={() => go(1)} className={ROUND}><ChevronRight aria-hidden="true" className="size-5" /></button>
          <button type="button" aria-label={paused ? 'Play the slider' : 'Pause the slider'} onClick={() => setPaused(!paused)} className={ROUND}>{paused ? <Play aria-hidden="true" className="size-4 fill-current" /> : <Pause aria-hidden="true" className="size-4 fill-current" />}</button>
        </div>
      )}
    </div>
  )
}
