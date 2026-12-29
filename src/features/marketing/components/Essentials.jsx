'use client'

import { Body, Eyebrow, TextLink, Title } from '@/components/brand/Brand'
import { Rich } from '@/content/Rich'
import { cn } from '@/lib/utils'
import { useSeen } from './BookToSite'
import s from './Essentials.module.css'

/*
 * What an author gets, seen from the author's side: one finished page, and in its margins the questions an author has,
 * each beside its answer. Once, a reader signs up at the bottom and is on the author's list.
 * The places of the notes go with the order of the points.
 */

/* Pen strokes from each note to its place on the page: [width, the line, its last bend and its tip]. Drawn from left to right; the ones on
   the right are mirrored. The line starts at the note, at half its height (y = 0). */
const ARROWS = [
  [82, 'M0 0C18 14 48 8 76 -20', [48, 8], [76, -20]],
  [82, 'M0 0C20 -17 52 -17 77 2', [52, -17], [77, 2]],
  [170, 'M0 0C32 30 74 32 79 11C83 -7 61 -10 62 9C63 31 118 32 164 5', [118, 32], [164, 5]],
  [82, 'M0 0C10 -22 42 -32 76 -23', [42, -32], [76, -23]],
  [216, 'M0 0C52 -25 138 -16 209 23', [138, -16], [209, 23]],
]

function Arrow({ width, line, bend, tip }) {
  const back = Math.atan2(bend[1] - tip[1], bend[0] - tip[0])
  const side = (turn, length) => `${(tip[0] + Math.cos(back + turn) * length).toFixed(1)} ${(tip[1] + Math.sin(back + turn) * length).toFixed(1)}`
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${width} 1`} className={s.arrow} style={{ '--reach': width - 46 }}>
      <path pathLength="1" d={line} />
      <path pathLength="1" d={`M${side(0.55, 15)}Q${side(0.22, 6)} ${tip.join(' ')}Q${side(-0.3, 6)} ${side(-0.62, 13)}`} />
    </svg>
  )
}

function AuthorPage() {
  return (
    <div role="img" aria-label="An author website: the book, a button to buy it, and a form where readers sign up for the next one" className={s.page}>
      <div className={s.nav}><b>Paul Stryer</b><span>Books</span><span>About</span><span>Contact</span></div>
      <div className={s.hero}>
        <img src="/sneak-peek/ebook-cover.webp" alt="" loading="lazy" />
        <div>
          <strong>Every Book Needs a Home</strong>
          <span className={s.buy}>Buy on Amazon</span>
        </div>
      </div>
      <div className={s.signup}>
        <strong>Hear about the next book first.</strong>
        <div className={s.swap}>
          <div><span className={s.field}><b>anna@example.com</b></span><span className={s.join}>Sign up</span></div>
          <div className={s.added}><i />anna@example.com is on your list</div>
        </div>
      </div>
    </div>
  )
}

export default function Essentials({ c, copy }) {
  const [ref, seen] = useSeen(0.45)
  return (
    <section id={copy ? undefined : 'essentials'} className="overflow-hidden bg-[#F2EADD] px-5 py-14 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal mx-auto max-w-3xl text-center">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Title className="mt-2 text-balance"><Rich>{c.heading}</Rich></Title>
          <Body className="mx-auto mt-3 max-w-[34em] text-balance md:mt-4 md:text-[19px]">{c.text}</Body>
        </div>
        <div ref={ref} className={cn(s.spread, seen && s.play)}>
          <AuthorPage />
          <ul className={s.notes}>
            {c.points.slice(0, 5).map(({ title, text }, i) => (
              <li key={i}>
                <Arrow width={ARROWS[i][0]} line={ARROWS[i][1]} bend={ARROWS[i][2]} tip={ARROWS[i][3]} />
                <p className="text-balance font-serif text-[20px] font-semibold leading-[1.2] text-ink xl:text-[23px]">{title}</p>
                {text && <p className="mt-1.5 text-balance text-[16px] leading-[1.45] text-[#5E6169]">{text}</p>}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 text-center md:mt-14">
          {c.closing && <p className="mx-auto max-w-[24em] text-balance font-serif text-[22px] font-semibold leading-[1.3] text-ink sm:text-[26px] md:text-[32px]"><Rich>{c.closing}</Rich></p>}
          {c.more && <TextLink to="/how-it-works" className="mt-3 md:mt-4">{c.more}</TextLink>}
        </div>
      </div>
    </section>
  )
}
