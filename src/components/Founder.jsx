

export default function Founder() {



  return (

    <>

    <section id="story" className="bg-paper py-28 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-4 reveal-l">
          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-gold/50 to-rust/30 blur-xl"></div>
            <img className="relative aspect-square w-full object-cover rounded-3xl border border-sand shadow-xl" alt="Paul Stryer, Founder" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAB557KYC421qUGuPBKn4fJ65p4SpUWjy1diN86POHzcwj2NB71EUUeLwTASXcIMIOtQG4jesDKobmWQy9nuryfgyroQXeOzEj8jiG0e3rc8dEwtAPzu2SBLVyTEZti9HhPDoNrZg3EJbAaAdnuBQpGEjm6ZmsiXrYLJPk7tSV00ymNg8GX72DXOZ2SYI0jeF_lHgRGUX9prabaGYSJJrE6MoxzbfEMBxxl2b46uz4" />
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

