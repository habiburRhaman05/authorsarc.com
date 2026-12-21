import GalleryGrid from './GalleryGrid'


export default function Gallery() {



  return (

    <>

    <section className="bg-sand/60 py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 reveal">
          <div><span className="font-mono text-[11px] uppercase tracking-[.2em] text-rust">Curated templates</span>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight mt-3 font-light">Designed for <span className="">storytelling.</span></h2></div>
          <a href="/get-started" className="text-sm font-semibold text-rustdeep flex items-center gap-1 hover:gap-2 transition-all">Explore all layouts <span className="material-symbols-outlined text-[18px]">arrow_forward</span></a>
        </div>
        <div className="card p-5 lg:p-7 mb-6 reveal">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 aspect-[16/10] rounded-2xl overflow-hidden relative group border border-sand">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Classic template" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdEejArRnpV5-O0e02mpLdP5E1Ym00B1YPP47V1Pp701nshaezOZViYeFp2dLHp9BN_yAZdJsh6sE82hzrMy0U1Hosuf1deKfeB8fU_eopT6vffJPCdeb6cQRns99pAU3O_Vcrskym0CqY7tZZNjTdyE9ohcBuRVg85hLOYrjkzJJKWwM5A9uYjGyxJe-s2SwDNWq6IunOY3jOX1p1zEPkQeqP-BWaY8n07dRmK4w" />
              <span className="absolute top-3 left-3 bg-ink text-gold text-[11px] font-semibold uppercase px-3 py-1 rounded-full">Most popular</span>
            </div>
            <div className="lg:col-span-5">
              <span className="font-mono text-xs uppercase text-rust font-bold">Featured style</span>
              <h3 className="font-serif text-4xl mt-1 mb-3">Classic Literary</h3>
              <p className="text-stone-600 text-sm leading-relaxed">Warm cream aesthetics, elegant serif type, clothbound textures and prominent hardcover showcases. Perfect for historical fiction, literary novels, and narrative nonfiction.</p>
              <div className="flex flex-wrap gap-2 mt-4 text-[11px]"><span className="bg-paper border border-sand rounded px-2.5 py-1">Parchment palette</span><span className="bg-paper border border-sand rounded px-2.5 py-1">Gold foil accents</span><span className="bg-paper border border-sand rounded px-2.5 py-1">Reviews block</span></div>
              <div className="flex gap-3 mt-6">
                <a target="_blank" href="https://sites.leadconnectorhq.com/preview/qHOjiMwKBmse7iuxWu0C" className="border border-sand hover:border-ink rounded-full px-5 py-2.5 text-xs font-semibold transition">Live preview ↗</a>
                <a href="/get-started" className="bg-forest hover:bg-ink text-white rounded-full px-5 py-2.5 text-xs font-semibold transition">Choose Classic</a>
              </div>
            </div>
          </div>
        </div>
        <GalleryGrid />
      </div>
    </section>

    </>

  )

}

