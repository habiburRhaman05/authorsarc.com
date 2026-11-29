import ReviewsMarquee from './ReviewsMarquee'


export default function Reviews() {



  return (

    <>

    <section id="reviews" className="relative bg-sand/60 py-28 overflow-hidden">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-gold/15 blur-[120px] pointer-events-none"></div>
      <div className="relative max-w-6xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto reveal">
          <span className="font-mono text-[11px] uppercase tracking-[.2em] text-rust">Author reviews</span>
          <h2 className="font-serif text-4xl md:text-6xl tracking-tight mt-3 font-light">Loved by <span className="text-rust">writers</span> of every genre across the entire globe</h2>
          <p className="text-stone-600 mt-4 text-lg">Thousands of authors trust AuthorsARC as the home for their books. Here's what they say.</p>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 reveal">
          <div className="card !rounded-full px-6 py-3 flex items-center gap-3"><span className="font-serif text-3xl text-ink"><span data-count="4.9" data-dec="1">0</span></span><span className="flex flex-col leading-tight"><span className="text-[#F5B301] text-sm tracking-tight">★★★★★</span><span className="text-[11px] text-stone-500">Average author rating</span></span></div>
          <div className="card !rounded-full px-6 py-3 flex items-center gap-3"><span className="font-serif text-3xl text-ink"><span data-count="2400" data-suffix="+">0</span></span><span className="text-[11px] text-stone-500 leading-tight">Five-star<br />reviews</span></div>
          <div className="card !rounded-full px-6 py-3 flex items-center gap-3"><span className="font-serif text-3xl text-ink"><span data-count="98" data-suffix="%">0</span></span><span className="text-[11px] text-stone-500 leading-tight">Would<br />recommend</span></div>
        </div>
      </div>
    
      <ReviewsMarquee />
      <p className="relative text-center text-xs text-stone-500 mt-10 px-6">Hover to pause · <a href="/get-started" className="text-rustdeep font-semibold hover:underline">Join 10,000+ authors →</a></p>
    </section>

    </>

  )

}

