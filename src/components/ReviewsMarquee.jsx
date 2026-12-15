import { reviews } from '../data'

// Soft Aria tints, rotated through the cards: peach, cream, sage, blush.
const TINTS = ['bg-[#FFF3EA]', 'bg-white', 'bg-[#EEF2E6]', 'bg-[#FDEDE9]']

function Card({ r, i }) {
  const [name, role, , text, avatar] = r
  return (
    <figure className={`rv-card relative mx-2 flex w-[270px] shrink-0 flex-col gap-3 overflow-hidden rounded-[24px] border border-black/10 p-5 sm:mx-3 sm:w-[320px] sm:gap-4 sm:rounded-[28px] sm:p-6 transition duration-300 hover:-translate-y-1 hover:border-rust/40 sm:w-[390px] sm:p-7 ${TINTS[i % TINTS.length]}`}>
      <span aria-hidden className="pointer-events-none absolute right-6 top-3 h-14 select-none font-serif text-[88px] leading-[1.1] text-rust/20">”</span>
      <div className="relative flex items-center gap-2">
        <span className="text-[15px] tracking-[2px] text-[#E7A91B]">★★★★★</span>
        <span className="rounded-full bg-rust/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[1.5px] text-rust">Author</span>
      </div>
      <blockquote className="relative font-serif text-[15px] leading-[1.5] text-ink sm:text-[17px] sm:leading-[1.55]">{text}</blockquote>
      <figcaption className="relative mt-auto flex items-center gap-3 pt-2">
        <img src={avatar} alt={`${name} portrait`} loading="lazy" className="size-10 shrink-0 rounded-full sm:size-12 object-cover ring-2 ring-white outline outline-2 outline-rust/40" />
        <span className="min-w-0">
          <b className="block truncate text-[15px] text-ink">{name}</b>
          <span className="block truncate text-[13px] text-[#6D7078]">{role}</span>
        </span>
      </figcaption>
    </figure>
  )
}

function Track({ list, rev }) {
  return (
    <div className={'rv-track' + (rev ? ' rv-rev' : '')}>
      <div className="rv-row">{list.map((r, i) => <Card key={r[0]} r={r} i={i} />)}</div>
      <div className="rv-row" aria-hidden="true">{list.map((r, i) => <Card key={r[0]} r={r} i={i} />)}</div>
    </div>
  )
}

export default function ReviewsMarquee() {
  const row2 = reviews.slice(4).concat(reviews.slice(0, 4))
  return (
    <div className="rv-mask mt-8 flex flex-col gap-4 sm:mt-14 sm:gap-6">
      <Track list={reviews} />
      <Track list={row2} rev />
    </div>
  )
}
