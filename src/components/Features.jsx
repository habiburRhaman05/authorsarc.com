import { useState } from 'react'


export default function Features() {

  const [email, setEmail] = useState('')

  const [ok, setOk] = useState(false)

  const onSample = (e) => {

    e.preventDefault()

    if (email.trim()) { setOk(true); setEmail('') }

  }



  return (

    <>

    <section id="features" className="bg-ink text-white py-28 px-6 relative overflow-hidden grain">
      <div className="orb w-[500px] h-[500px] bg-rust/20 -top-40 right-0"></div>
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="max-w-2xl mb-14 reveal">
          <span className="font-mono text-[11px] uppercase tracking-[.2em] text-gold">Everything included</span>
          <h2 className="font-serif text-4xl md:text-6xl tracking-tight mt-3 font-light">Your professional author home, <span className="text-gold">crafted effortlessly.</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 auto-rows-[minmax(220px,auto)]">
          {/* laptop */}
          <div className="spot md:col-span-4 md:row-span-2 rounded-3xl border border-white/10 bg-white/[.04] p-6 reveal">
            <span className="text-[11px] font-mono uppercase tracking-widest text-gold">01 · Author website</span>
            <h3 className="font-serif text-3xl mt-2 mb-2">No coding. No plugins. Zero headaches.</h3>
            <p className="text-white/60 text-sm max-w-md">Ready-to-publish literary architecture tailored to your catalog - hosting, SSL, and updates handled.</p>
            <div className="mt-6 rounded-xl overflow-hidden border border-white/10 relative">
              <img className="w-full object-cover" alt="Author website on laptop" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIb8LkzUWqNCBfaXi-s8ZPqkNVzm5fyXaCbac_heIpSuXgvn-WQ0ywus1M1C3P2BBe5YZ_B9XUBRMGr72RBJ1zSnjHzNHKi4wgOUFWQSF2WZL_ZqpkEVFy7ne7-I7DUuf1xma2TEh-35PQXw_ozn0rAyndPiF6XvqNCWILjZYg9y3paukMHbQGDTCvsxoigF4mPjHdSsm-gOr-TtEOAhMxrc5fmWVrEH9qc2pL_nw" />
              <div className="absolute bottom-3 left-3 glass rounded-lg px-3 py-1.5 text-xs flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-400"></span>Responsive on every device</div>
            </div>
          </div>
          {/* newsletter */}
          <div className="spot md:col-span-2 rounded-3xl border border-white/10 bg-gradient-to-br from-forest/60 to-forest/10 p-6 reveal" style={{"--d": ".1s"}}>
            <span className="material-symbols-outlined text-gold text-3xl">mark_email_read</span>
            <h3 className="font-serif text-2xl mt-3">Own your reader list</h3>
            <p className="text-white/60 text-sm mt-2">Newsletter capture built in. Export your subscribers as CSV anytime.</p>
            <div className="mt-4 font-mono text-xs text-gold bg-black/30 inline-block px-2.5 py-1 rounded">+124 this month</div>
          </div>
          {/* domain */}
          <div className="spot md:col-span-2 rounded-3xl border border-white/10 bg-white/[.04] p-6 reveal" style={{"--d": ".2s"}}>
            <span className="material-symbols-outlined text-gold text-3xl">public</span>
            <h3 className="font-serif text-2xl mt-3">Your own domain</h3>
            <p className="text-white/60 text-sm mt-2">One-click DNS and free SSL for yourname.com.</p>
          </div>
          {/* buy links */}
          <div className="spot md:col-span-3 rounded-3xl border border-white/10 bg-white/[.04] p-6 reveal">
            <span className="text-[11px] font-mono uppercase tracking-widest text-gold">02 · Dedicated book pages</span>
            <div className="flex gap-5 mt-4 items-center">
              <img className="w-24 rounded-md shadow-2xl -rotate-3" alt="The Quiet Harbor" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNLb-Fm79j5nlYoRA2yE8QbPXyDp363oEWg4RhVl3JQbJ0RfQhvramr3dodwaaHBF-yAK0Bt5LvWoPqQMfzPF9WKoQTxdF8ferXG-ceV17UDLDV87k_4QhPnKqpJEwZ5Pi7d4di_-INIjtclcf9bOjYi2LmVdtCqVOX20vrfaqPEnjFQ0ukCO5ahLOqhnsY9SyOQGU_v_2sye54RUnZZpMe77XFhA5qvpyQhswJfA" />
              <div>
                <div className="flex text-gold text-sm">★★★★★ <span className="text-white/60 text-xs ml-2">4.9 (310+)</span></div>
                <h4 className="font-serif text-xl mt-1">The Quiet Harbor</h4>
                <div className="flex flex-wrap gap-1.5 mt-3 text-[11px]"><span className="bg-white text-ink rounded px-2 py-1 font-medium">Amazon</span><span className="border border-white/20 rounded px-2 py-1">Bookshop</span><span className="border border-white/20 rounded px-2 py-1">B&amp;N</span></div>
              </div>
            </div>
          </div>
          <div className="spot md:col-span-3 rounded-3xl border border-white/10 bg-white/[.04] p-6 reveal" style={{"--d": ".1s"}}>
            <span className="text-[11px] font-mono uppercase tracking-widest text-gold">03 · Reader signup</span>
            <h3 className="font-serif text-2xl mt-2">Turn casual readers into lifelong fans</h3>
            <form id="sampleForm" className="mt-4 flex gap-2" onSubmit={onSample}>
              <input id="sampleEmail" value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="reader@email.com" className="flex-1 bg-black/30 border-white/15 text-white placeholder-white/30 rounded-lg text-sm focus:border-gold focus:ring-gold" />
              <button className="btn-gold rounded-lg px-4 text-sm font-semibold">Join</button>
            </form>
            <p id="sampleOk" className={(ok ? '' : 'hidden ') + 'text-gold text-xs mt-2'}>✓ Simulated email recorded to your author dashboard!</p>
          </div>
        </div>
      </div>
    </section>

    </>

  )

}

