import Book3D from './Book3D'
import { D } from '../data'


export default function FinalCta() {



  return (

    <>

    <section className="relative bg-ink text-white py-32 px-6 overflow-hidden grain">
      <div className="absolute inset-0 mesh"></div>
      <div className="orb w-[560px] h-[560px] bg-rust/40 -left-40 top-0"></div>
      <div className="orb w-[460px] h-[460px] bg-gold/25 -right-32 bottom-0" style={{"animationDelay": "-5s"}}></div>
      <div className="hidden md:block absolute left-[4%] lg:left-[8%] top-[32%] floaty" style={{"--r": "0deg"}}><Book3D src={D[0].img} w="130" ry="35" rx="8" /></div>
      <div className="hidden md:block absolute right-[4%] lg:right-[8%] top-[26%] floaty" style={{"--r": "0deg", "animationDelay": "-3s"}}><Book3D src={D[4].img} w="140" ry="-35" rx="8" /></div>
      <div className="relative z-10 max-w-4xl mx-auto reveal">
        <div className="glass rounded-[2rem] px-6 sm:px-14 py-16 text-center border-white/20 bg-white/[.06] shadow-[0_40px_120px_-40px_rgba(0,0,0,.7)] relative overflow-hidden">
          <div className="absolute -top-px left-10 right-10 h-px bg-gradient-to-r from-transparent via-gold to-transparent"></div>
          <span className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[.25em] text-gold"><span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse"></span>Begin your next chapter</span>
          <h2 className="font-serif text-5xl md:text-7xl tracking-tight mt-6 font-light leading-[1.04]">You wrote the book.<br /><span className="shine-text">Let's build what comes next.</span></h2>
          <p className="text-white/70 text-lg mt-6 max-w-xl mx-auto leading-relaxed">Launch a captivating, reader-focused website that grows with your literary career - live in minutes, from $9.97/month.</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="/get-started" className="btn-gold magnetic rounded-full pl-9 pr-3 py-3 text-[15px] font-semibold inline-flex items-center gap-4 group">Build my author site <span className="w-10 h-10 rounded-full bg-ink text-gold grid place-items-center transition-transform group-hover:translate-x-1"><span className="material-symbols-outlined text-[20px]">arrow_forward</span></span></a>
            <a href="#pricing" className="glass rounded-full px-7 py-4 text-[15px] font-medium hover:bg-white/15 transition">View pricing</a>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-white/50"><span>✓ No setup fee</span><span>✓ 14-day guarantee</span><span>✓ Cancel anytime</span></div>
        </div>
      </div>
    </section>

    </>

  )

}

