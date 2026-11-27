

export default function Stats() {



  return (

    <>

    <section id="stats" className="bg-paper pt-24 pb-16 md:pb-28 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card spot p-7 text-center reveal"><span className="material-symbols-outlined text-rust text-[30px]">groups</span><div className="font-serif text-5xl md:text-6xl text-ink mt-3 tabular-nums"><span data-count="10000" data-suffix="+">0</span></div><p className="text-sm text-stone-500 mt-2">Authors on AuthorsARC</p></div>
        <div className="card spot p-7 text-center reveal" style={{"--d": ".1s"}}><span className="material-symbols-outlined text-rust text-[30px]">palette</span><div className="font-serif text-5xl md:text-6xl text-ink mt-3 tabular-nums"><span data-count="5">0</span></div><p className="text-sm text-stone-500 mt-2">Editorial styles</p></div>
        <div className="card spot p-7 text-center reveal" style={{"--d": ".2s"}}><span className="material-symbols-outlined text-rust text-[30px]">verified_user</span><div className="font-serif text-5xl md:text-6xl text-ink mt-3 tabular-nums"><span data-count="99.9" data-dec="1" data-suffix="%">0</span></div><p className="text-sm text-stone-500 mt-2">Uptime, hosting included</p></div>
        <div className="card spot p-7 text-center reveal" style={{"--d": ".3s"}}><span className="material-symbols-outlined text-rust text-[30px]">payments</span><div className="font-serif text-5xl md:text-6xl text-ink mt-3 tabular-nums"><span data-count="9.97" data-dec="2" data-prefix="$">0</span></div><p className="text-sm text-stone-500 mt-2">Per month, all-in</p></div>
      </div>
    </section>

    </>

  )

}

