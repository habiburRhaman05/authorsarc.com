import DashboardApp from './DashboardApp'


export default function Dashboard() {



  return (

    <>

    <section id="dashboard" className="relative bg-ink text-white py-28 px-6 overflow-hidden grain">
      <div className="absolute inset-0 mesh opacity-70"></div>
      <div className="orb w-[520px] h-[520px] bg-rust/30 -top-40 -left-32"></div>
      <div className="orb w-[420px] h-[420px] bg-gold/20 bottom-20 -right-32" style={{"animationDelay": "-6s"}}></div>
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto reveal">
          <span className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[.2em] text-gold"><span className="material-symbols-outlined text-[14px]">dashboard</span>Author dashboard</span>
          <h2 className="font-serif text-4xl md:text-6xl tracking-tight mt-5 font-light leading-[1.05]">Your whole author business, <span className="text-gold">one dashboard.</span></h2>
          <p className="text-white/65 mt-5 text-lg leading-relaxed">Every AuthorsARC site comes with a private control room - manage your fan list, books, site versions, community and campaigns without ever touching code. Try it below.</p>
        </div>
    
        <DashboardApp />
    
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="spot rounded-2xl border border-white/10 bg-white/[.04] p-5 reveal" style={{"--d": "0.00s"}}><span className="w-11 h-11 rounded-xl bg-gradient-to-br from-rust to-gold text-white grid place-items-center mb-4"><span className="material-symbols-outlined">groups</span></span><h4 className="font-semibold text-sm">Fan list & CRM</h4><p className="text-xs text-white/55 mt-1.5 leading-relaxed">Every subscriber, tagged by source and book. Search, segment and export to CSV anytime.</p></div>
          <div className="spot rounded-2xl border border-white/10 bg-white/[.04] p-5 reveal" style={{"--d": "0.07s"}}><span className="w-11 h-11 rounded-xl bg-gradient-to-br from-rust to-gold text-white grid place-items-center mb-4"><span className="material-symbols-outlined">auto_stories</span></span><h4 className="font-semibold text-sm">Book catalog</h4><p className="text-xs text-white/55 mt-1.5 leading-relaxed">Add unlimited titles, series, editions and buy links. Drafts stay private until you publish.</p></div>
          <div className="spot rounded-2xl border border-white/10 bg-white/[.04] p-5 reveal" style={{"--d": "0.14s"}}><span className="w-11 h-11 rounded-xl bg-gradient-to-br from-rust to-gold text-white grid place-items-center mb-4"><span className="material-symbols-outlined">history</span></span><h4 className="font-semibold text-sm">Version history</h4><p className="text-xs text-white/55 mt-1.5 leading-relaxed">Every site change is saved. Preview any version and roll back in one click.</p></div>
          <div className="spot rounded-2xl border border-white/10 bg-white/[.04] p-5 reveal" style={{"--d": "0.21s"}}><span className="w-11 h-11 rounded-xl bg-gradient-to-br from-rust to-gold text-white grid place-items-center mb-4"><span className="material-symbols-outlined">forum</span></span><h4 className="font-semibold text-sm">Community hub</h4><p className="text-xs text-white/55 mt-1.5 leading-relaxed">Host a reader circle, moderate comments, post updates and announce events.</p></div>
          <div className="spot rounded-2xl border border-white/10 bg-white/[.04] p-5 reveal" style={{"--d": "0.00s"}}><span className="w-11 h-11 rounded-xl bg-gradient-to-br from-rust to-gold text-white grid place-items-center mb-4"><span className="material-symbols-outlined">campaign</span></span><h4 className="font-semibold text-sm">Email campaigns</h4><p className="text-xs text-white/55 mt-1.5 leading-relaxed">Send launch announcements and newsletters to segments of your fans.</p></div>
          <div className="spot rounded-2xl border border-white/10 bg-white/[.04] p-5 reveal" style={{"--d": "0.07s"}}><span className="w-11 h-11 rounded-xl bg-gradient-to-br from-rust to-gold text-white grid place-items-center mb-4"><span className="material-symbols-outlined">monitoring</span></span><h4 className="font-semibold text-sm">Analytics</h4><p className="text-xs text-white/55 mt-1.5 leading-relaxed">See visits, signups, clicks to retailers and where your readers come from.</p></div>
          <div className="spot rounded-2xl border border-white/10 bg-white/[.04] p-5 reveal" style={{"--d": "0.14s"}}><span className="w-11 h-11 rounded-xl bg-gradient-to-br from-rust to-gold text-white grid place-items-center mb-4"><span className="material-symbols-outlined">public</span></span><h4 className="font-semibold text-sm">Domain & SEO</h4><p className="text-xs text-white/55 mt-1.5 leading-relaxed">Connect your domain, edit metadata and social previews without touching code.</p></div>
          <div className="spot rounded-2xl border border-white/10 bg-white/[.04] p-5 reveal" style={{"--d": "0.21s"}}><span className="w-11 h-11 rounded-xl bg-gradient-to-br from-rust to-gold text-white grid place-items-center mb-4"><span className="material-symbols-outlined">group_add</span></span><h4 className="font-semibold text-sm">Team access</h4><p className="text-xs text-white/55 mt-1.5 leading-relaxed">Invite your assistant, publicist or agent with the exact permissions they need.</p></div>
        </div>
        <div className="mt-12 text-center reveal"><a href="/get-started" className="btn-gold magnetic rounded-full px-8 py-4 text-sm font-semibold inline-flex items-center gap-2">Get my dashboard <span className="material-symbols-outlined text-[18px]">arrow_forward</span></a></div>
      </div>
    </section>

    </>

  )

}

