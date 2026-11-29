

export default function Founder() {



  return (

    <>

    <section id="story" className="bg-paper py-28 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-4 reveal-l">
          <div className="relative overflow-hidden rounded-3xl border border-rust/15 bg-rust/[0.04] p-2 sm:p-3">
            <img className="aspect-[2/3] w-full object-contain drop-shadow-sm" alt="Paul Stryer, Founder" src="/founder.webp" />
          </div>
        </div>
        <div className="md:col-span-8 reveal-r">
          <span className="font-mono text-[11px] uppercase tracking-[.2em] text-rust">Why AuthorsARC exists</span>
          <blockquote className="font-serif text-3xl md:text-4xl leading-tight tracking-tight mt-4 font-light"><span className="text-gold text-6xl leading-none align-top">“</span>I didn't set out to build another web agency. I wanted to eliminate the <span className="text-rust">tech tax</span> on writers.”</blockquote>
          <p className="text-stone-600 mt-6 leading-relaxed">I'm Paul, and I'm an author too. After decades in technology, I watched fellow authors hit the same wall: you pour years into your manuscript, but the second you publish, you're expected to be a full-stack engineer, email marketer and DNS wizard.</p>
          <p className="text-stone-600 mt-3 leading-relaxed">AuthorsARC gives every author a stunning, bookstore-grade website with reader capture from day one - for less than a paperback a month.</p>
          <p className="font-serif font-semibold mt-5">- Paul Stryer <span className="block font-sans font-normal text-xs text-stone-500">Author &amp; Founder of AuthorsARC</span></p>
        </div>
      </div>
    </section>

    </>

  )

}

