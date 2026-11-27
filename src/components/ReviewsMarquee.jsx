import { reviews, reviewGrads } from '../data'

function Card({ r, i }) {
  const [name, role, ini, text] = r
  return (
    <figure className="rv-card w-[340px] sm:w-[400px] shrink-0 mx-3 rounded-3xl bg-white border border-[#E7E1D4] p-7 flex flex-col gap-5 shadow-[0_20px_50px_-30px_rgba(20,40,75,.35)]">
      <div className="flex items-center justify-between"><div className="flex text-[#F5B301] text-lg tracking-tight">★★★★★</div><span className="font-serif text-6xl leading-none text-gold/50 select-none h-6">”</span></div>
      <blockquote className="text-[15px] text-stone-700 leading-relaxed">{text}</blockquote>
      <figcaption className="flex items-center gap-3 mt-auto pt-4 border-t border-sand">
        <span className={`w-11 h-11 rounded-full bg-gradient-to-br ${reviewGrads[i % 4]} text-white font-semibold text-sm grid place-items-center`}>{ini}</span>
        <span><b className="block text-sm text-ink">{name}</b><span className="text-xs text-stone-500">{role}</span></span>
        <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-forest bg-forest/10 rounded-full px-2.5 py-1"><span className="material-symbols-outlined text-[13px]">verified</span>Verified</span>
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
    <div className="rv-mask mt-14 flex flex-col gap-6">
      <Track list={reviews} />
      <Track list={row2} rev />
    </div>
  )
}
