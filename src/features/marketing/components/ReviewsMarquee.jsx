'use client'

import { cn } from '@/lib/utils'

// Soft Aria tints, rotated through the cards: peach, cream, sage, blush.
const TINTS = ['bg-[#FFF3EA]', 'bg-white', 'bg-[#EEF2E6]', 'bg-[#FDEDE9]']

/** One written review. fluid: fills its column (reviews page) instead of the fixed marquee width. again: a copy that keeps the row moving. */
export function ReviewCard({ r, i, fluid, again }) {
  const { name, role, quote, photo, stars } = r
  return (
    <figure aria-hidden={again || undefined} className={`rv-card relative flex flex-col gap-3 overflow-hidden rounded-[24px] border border-black/10 p-5 sm:gap-4 sm:rounded-[28px] sm:p-7 transition duration-300 hover:-translate-y-1 hover:border-rust/40 ${fluid ? 'h-full w-full sm:!p-6' : 'mx-2 w-[270px] shrink-0 sm:mx-3 sm:w-[390px]'} ${TINTS[i % TINTS.length]}`}>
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

function Track({ list, count, rev }) {
  const row = list.map((r, i) => <ReviewCard key={i} r={r} i={i} again={i >= count} />)
  return (
    <div className={'rv-track' + (rev ? ' rv-rev' : '')}>
      <div className="rv-row">{row}</div>
      <div className="rv-row" aria-hidden="true">{row}</div>
    </div>
  )
}

/** Two moving rows. Up to three reviews stand still instead: moving, the same few would come by again and again. */
export default function ReviewsMarquee({ list }) {
  if (list.length === 0) return null
  if (list.length <= 3) {
    return <div className="mx-auto mt-8 flex max-w-6xl flex-wrap justify-center gap-4 px-4 sm:mt-14 sm:gap-6">{list.map((r, i) => <div key={r.id} className="flex w-full max-w-[370px]"><ReviewCard r={r} i={i} fluid /></div>)}</div>
  }
  // A row has to be wider than the screen, so a short list is repeated.
  const long = list.length < 8 ? [...list, ...list] : list
  const half = Math.floor(list.length / 2)
  return (
    <div className="rv-mask mt-8 flex flex-col gap-4 sm:mt-14 sm:gap-6">
      <Track list={long} count={list.length} />
      <Track list={[...long.slice(half), ...long.slice(0, half)]} count={list.length} rev />
    </div>
  )
}
