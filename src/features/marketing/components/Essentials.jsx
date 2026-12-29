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
