'use client'

import { cn } from '@/lib/utils'

// Soft Aria tints, rotated through the cards: peach, cream, sage, blush.
const TINTS = ['bg-[#FFF3EA]', 'bg-white', 'bg-[#EEF2E6]', 'bg-[#FDEDE9]']

/** One written review; fills its column. */
export function ReviewCard({ r, i }) {
  const { name, role, quote, photo, stars } = r
  return (
    <figure className={`rv-card relative flex flex-col gap-3 overflow-hidden rounded-[24px] border border-black/10 p-5 sm:gap-4 sm:rounded-[28px] sm:p-6 transition duration-300 hover:-translate-y-1 hover:border-rust/40 h-full w-full ${TINTS[i % TINTS.length]}`}>
      <span aria-hidden className="pointer-events-none absolute right-6 top-3 h-14 select-none font-serif text-[88px] leading-[1.1] text-rust/20">”</span>
      <div className="relative flex items-center gap-2">
        {stars && <span role="img" aria-label={`${stars} of 5 stars`} className="text-[15px] tracking-[2px] text-[#E7A91B]">{'★'.repeat(Number(stars))}<span className="text-ink/15">{'★'.repeat(5 - Number(stars))}</span></span>}
        <span className="rounded-full bg-rust/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[1.5px] text-rust">Author</span>
      </div>
      <blockquote className="relative font-serif text-[15px] leading-[1.5] whitespace-pre-line [overflow-wrap:anywhere] text-ink sm:text-[17px] sm:leading-[1.55]">{quote}</blockquote>
      <figcaption className="relative mt-auto flex items-center gap-3 pt-2">
        {photo.src
          ? <img src={photo.src} alt="" loading="lazy" className="size-10 shrink-0 rounded-full object-cover outline outline-2 outline-rust/40 ring-2 ring-white sm:size-12" />
          : <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-rust/10 font-serif text-[17px] font-semibold text-rustdeep sm:size-12">{[...name][0]}</span>}
        <span className="min-w-0">
          <b className="block truncate text-[15px] text-ink">{name}</b>
          <span className="block truncate text-[13px] text-[#6D7078]">{role}</span>
        </span>
      </figcaption>
    </figure>
  )
}

/* Fewer reviews get fewer, centred columns. */
const COLUMNS = { 1: 'sm:max-w-md', 2: 'sm:grid sm:max-w-3xl sm:grid-cols-2' }

/** The written reviews, standing still. Phone: one row to swipe through; larger screens: a grid. */
export default function ReviewCards({ list, className }) {
  return (
    <div className={cn('reveal -mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 [scrollbar-width:none] sm:mx-auto sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 md:mt-12 [&::-webkit-scrollbar]:hidden', COLUMNS[list.length] ?? 'sm:grid sm:grid-cols-2 lg:grid-cols-3', className)}>
      {list.map((r, i) => <div key={r.id} className="flex w-[84%] shrink-0 snap-center sm:w-auto"><ReviewCard r={r} i={i} /></div>)}
    </div>
  )
}
