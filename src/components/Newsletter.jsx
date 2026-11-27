import { useState } from 'react'


export default function Newsletter() {

  const [ok, setOk] = useState(false)

  const onSubmit = (e) => {

    e.preventDefault()

    setOk(true)

    e.target.reset()

  }



  return (

    <>

    <section className="bg-paper py-20 px-6">
      <div className="max-w-5xl mx-auto relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest to-ink p-8 md:p-14 grid md:grid-cols-2 gap-10 items-center reveal shadow-[0_40px_90px_-30px_rgba(20,30,60,.55)]">
        <div className="orb w-72 h-72 bg-gold/30 -top-24 -right-16"></div>
        <div className="absolute inset-0 opacity-[.07] dotbg" style={{"filter": "invert(1)"}}></div>
        <div className="relative text-white">
          <span className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1 font-mono text-[11px] uppercase tracking-[.2em] text-gold"><span className="material-symbols-outlined text-[14px]">mail</span>Join the ARC</span>
          <h3 className="font-serif text-3xl md:text-4xl leading-tight tracking-tight mt-4 font-light">Still figuring out your <span className="text-gold">next chapter?</span></h3>
          <p className="text-sm text-white/70 mt-3 leading-relaxed max-w-sm">Practical publishing insights, launch checklists and marketing breakdowns - no spam, zero noise.</p>
        </div>
        <div className="relative">
          <form id="nlForm" onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input required placeholder="Your name" className="w-full rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm px-5 py-3.5 backdrop-blur-xl focus:bg-white/15 focus:border-gold focus:ring-0" />
            <input required type="email" placeholder="Email address" className="w-full rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm px-5 py-3.5 backdrop-blur-xl focus:bg-white/15 focus:border-gold focus:ring-0" />
            <button className="btn-gold magnetic sm:col-span-2 rounded-2xl py-3.5 text-sm font-semibold flex items-center justify-center gap-2 group">Join the ARC <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">arrow_forward</span></button>
          </form>
          <p id="nlOk" className={(ok ? '' : 'hidden ') + 'text-gold font-semibold text-sm mt-3'}>✓ Welcome to the ARC! We're thrilled to have you.</p>
          <p className="text-xs text-white/50 mt-3">Join 10,000+ authors. Unsubscribe anytime.</p>
        </div>
      </div>
    </section>

    </>

  )

}

