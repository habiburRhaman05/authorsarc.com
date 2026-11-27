import { useState } from 'react'


export default function Pricing() {

  const [yearly, setYearly] = useState(false)


  return (

    <>

    <section id="pricing" className="bg-ink text-white py-28 px-6 relative overflow-hidden grain">
      <div className="orb w-[500px] h-[500px] bg-gold/15 -bottom-40 -left-20"></div>
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12 reveal">
          <span className="font-mono text-[11px] uppercase tracking-[.2em] text-gold">Transparent value</span>
          <h2 className="font-serif text-4xl md:text-6xl tracking-tight mt-3 font-light">One simple foundation. <span className="text-gold">Build from there.</span></h2>
          <p className="text-white/60 mt-4">No setup fees. No confusing tiers.</p>
          <div className="mt-8 inline-flex p-1.5 rounded-full glass relative">
            <button id="tM" onClick={() => setYearly(false)} className={yearly ? 'relative z-10 px-6 py-2 rounded-full text-xs font-medium text-white/70 transition' : 'relative z-10 px-6 py-2 rounded-full text-xs font-semibold bg-white text-ink transition'}>Monthly</button>
            <button id="tY" onClick={() => setYearly(true)} className={yearly ? 'relative z-10 px-6 py-2 rounded-full text-xs font-semibold bg-white text-ink transition' : 'relative z-10 px-6 py-2 rounded-full text-xs font-medium text-white/70 transition'}>Yearly · Save 17%</button>
          </div>
        </div>
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 reveal relative rounded-3xl p-[1px] bg-gradient-to-br from-gold via-rust/60 to-gold/20">
            <div className="rounded-[23px] bg-ink2 p-8 md:p-10 h-full flex flex-col justify-between gap-8">
              <div>
                <span className="inline-block bg-gold text-ink text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">Recommended for all authors</span>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
                  <div><h3 className="font-serif text-3xl">AuthorsARC Foundation</h3><p className="text-white/50 text-sm mt-1">Full access to all templates. Cancel anytime.</p></div>
                  <div className="sm:text-right"><div id="price" className="font-serif text-6xl text-gold">{yearly ? '$99.70' : '$9.97'}</div><div id="cadence" className="text-xs text-white/50">{yearly ? 'per year, billed annually (save $20/yr)' : 'per month, billed monthly'}</div></div>
                </div>
                <ul className="grid sm:grid-cols-2 gap-3.5 pt-6 text-sm text-white/85">
                  <li className="flex gap-2.5"><span className="material-symbols-outlined text-gold text-[20px]">check_circle</span>Professional author website</li>
                  <li className="flex gap-2.5"><span className="material-symbols-outlined text-gold text-[20px]">check_circle</span>Hosting and SSL included</li>
                  <li className="flex gap-2.5"><span className="material-symbols-outlined text-gold text-[20px]">check_circle</span>Choice of all author styles</li>
                  <li className="flex gap-2.5"><span className="material-symbols-outlined text-gold text-[20px]">check_circle</span>Dedicated pages for your books</li>
                  <li className="flex gap-2.5"><span className="material-symbols-outlined text-gold text-[20px]">check_circle</span>Reader signup newsletter form</li>
                  <li className="flex gap-2.5"><span className="material-symbols-outlined text-gold text-[20px]">check_circle</span>Reader &amp; contact database</li>
                  <li className="flex gap-2.5"><span className="material-symbols-outlined text-gold text-[20px]">check_circle</span>Mobile-optimized design</li>
                  <li className="flex gap-2.5"><span className="material-symbols-outlined text-gold text-[20px]">check_circle</span>Continuous software updates</li>
                </ul>
              </div>
              <div>
                <a href="/get-started" className="btn-gold w-full rounded-full py-4 text-sm font-semibold flex items-center justify-center gap-2">Build my author site <span className="material-symbols-outlined text-[18px]">arrow_forward</span></a>
                <p className="text-center text-xs text-white/40 mt-3">Zero setup fee • Instant setup • Keep 100% of your royalties</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 reveal rounded-3xl border border-white/10 bg-white/[.04] p-8 flex flex-col gap-5" style={{"--d": ".15s"}}>
            <div><span className="font-mono text-[11px] uppercase tracking-widest text-gold">Optional add-ons</span><h3 className="font-serif text-3xl mt-1">Grow when you're ready</h3></div>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/10"><span className="flex items-center gap-3"><span className="material-symbols-outlined text-gold">public</span>Custom Domain</span><span className="font-mono text-[11px] text-white/50">One-click DNS</span></li>
              <li className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/10"><span className="flex items-center gap-3"><span className="material-symbols-outlined text-gold">campaign</span>Email Broadcasts</span><span className="font-mono text-[11px] text-white/50">Add-on suite</span></li>
              <li className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/10"><span className="flex items-center gap-3"><span className="material-symbols-outlined text-gold">library_books</span>Catalog Expansion</span><span className="font-mono text-[11px] text-white/50">Unlimited titles</span></li>
              <li className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/10"><span className="flex items-center gap-3"><span className="material-symbols-outlined text-gold">support_agent</span>Publishing Help</span><span className="font-mono text-[11px] text-white/50">Concierge</span></li>
            </ul>
            <div className="mt-auto p-4 rounded-xl border border-gold/30 bg-gold/10 text-sm text-gold/90"><b>Author Guarantee:</b> If AuthorsARC doesn't make your book marketing significantly simpler within 14 days, get a full refund.</div>
          </div>
        </div>
      </div>
    </section>

    </>

  )

}

