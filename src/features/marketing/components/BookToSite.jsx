'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import s from './BookToSite.module.css'

/* One real AuthorsARC book, used in both scenes. */
const BOOK = { cover: '/sneak-peek/ebook-cover.webp', title: 'Every Book Needs a Home', author: 'Paul Stryer', bio: 'An author’s workbook for building your website, growing your reader list and getting the word out.' }
export const LOOKS = [['classic', 'Classic'], ['creative', 'Creative'], ['modern', 'Modern']]

/** Runs once, when most of the element is on the screen. */
export function useSeen(threshold) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen]
}

/** What happens when: [milliseconds after the last one, what changes]. It ends on the finished website and stays there. */
const PLAY = [[2600, { step: 1, look: 'classic' }], [1500, { look: 'creative' }], [1500, { look: 'modern' }], [1500, { step: 2, look: 'classic' }]]
export const STEP_TIME = ['2.6s', '4.5s', '2.8s']

/** { ref, step, look, playing, goTo, setLook }: plays the three steps once; a click takes over. */
export function useBookToSite() {
  const [ref, seen] = useSeen(0.45)
  const [scene, setScene] = useState({ step: 0, look: 'classic' })
  const [taken, setTaken] = useState(false)
  useEffect(() => {
    if (!seen || taken) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setScene({ step: 2, look: 'classic' }); setTaken(true); return undefined }
    let at = 0
    const timers = PLAY.map(([wait, change]) => setTimeout(() => setScene((now) => ({ ...now, ...change })), at += wait))
    return () => timers.forEach(clearTimeout)
  }, [seen, taken])
  const change = (next) => { setTaken(true); setScene((now) => ({ ...now, ...next })) }
  return { ref, ...scene, playing: seen && !taken, goTo: (step) => change({ step }), setLook: (look) => change({ look, step: Math.max(scene.step, 1) }) }
}

export function StepLine({ state, time }) {
  return <span aria-hidden className={s.line} data-state={state} style={{ '--time': time }}><i /></span>
}

export function Stage({ step, look }) {
  return (
    <div role="img" aria-label={`The book “${BOOK.title}”: its cover, title, author, description and Amazon link turn into an author website where readers can sign up.`} className={s.stage} data-step={step} data-look={look}>
      <div className={s.window}>
        <div className={s.bar}><i /><i /><i /><span>Your author website</span></div>
        <div className={s.panel} />
        <div className={s.signup}>Get book updates<span className={s.field}><b>reader@example.com</b></span></div>
      </div>
      <img src={BOOK.cover} alt="" className={s.cover} />
      <div className={cn(s.slip, s.title)}>{BOOK.title}</div>
      <div className={cn(s.slip, s.author)}>{BOOK.author}</div>
      <div className={cn(s.slip, s.bio)}>{BOOK.bio}</div>
      <div className={cn(s.slip, s.buy)}><span>amazon.com/your-book</span><span>Buy on Amazon</span></div>
      <div className={s.reader}>A new reader on your list</div>
    </div>
  )
}
