import Book3D from './Book3D'
import { D } from '../data'


export default function FinalCta() {



  return (

    <>

    <section className="relative bg-ink text-white py-20 md:py-24 px-6 overflow-hidden grain">
      <div className="absolute inset-0 mesh"></div>
      <div className="orb w-[440px] h-[440px] bg-rust/35 -left-40 top-0"></div>
      <div className="orb w-[360px] h-[360px] bg-gold/20 -right-32 bottom-0" style={{"animationDelay": "-5s"}}></div>
      <div className="hidden md:block absolute left-[5%] lg:left-[9%] top-[34%] floaty" style={{"--r": "0deg"}}><Book3D src={D[0].img} w="100" ry="35" rx="8" /></div>
      <div className="hidden md:block absolute right-[5%] lg:right-[9%] top-[30%] floaty" style={{"--r": "0deg", "animationDelay": "-3s"}}><Book3D src={D[4].img} w="110" ry="-35" rx="8" /></div>
      <div className="relative z-10 max-w-3xl mx-auto reveal">
        <div className="glass rounded-[1.75rem] px-6 sm:px-10 py-10 md:py-12 text-center border-white/20 bg-white/[.06] shadow-[0_30px_90px_-40px_rgba(0,0,0,.65)] relative overflow-hidden">
          <div className="absolute -top-px left-10 right-10 h-px bg-gradient-to-r from-transparent via-gold to-transparent"></div>
          <span className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[.22em] text-gold"><span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse"></span>Begin your next chapter</span>
          <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl md:text-5xl tracking-tight font-light leading-[1.08]">You wrote the book.<br /><span className="shine-text">We help you publish and promote what comes next.</span></h2>
          <p className="text-white/70 text-base md:text-lg mt-4 max-w-lg mx-auto leading-relaxed">Launch a captivating, reader-focused website that grows with your literary career - live in minutes, from $9.97/month.</p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <a href="/get-started" className="btn-gold magnetic rounded-full pl-7 pr-2.5 py-2.5 text-sm font-semibold inline-flex items-center gap-3 group">Build my author site <span className="w-9 h-9 rounded-full bg-ink text-gold grid place-items-center transition-transform group-hover:translate-x-1"><span className="material-symbols-outlined text-[18px]">arrow_forward</span></span></a>
            <a href="#pricing" className="glass rounded-full px-6 py-3.5 text-sm font-medium hover:bg-white/15 transition">View pricing</a>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[11px] text-white/50"><span>✓ No setup fee</span><span>✓ 14-day guarantee</span><span>✓ Cancel anytime</span></div>
        </div>
      </div>
    </section>

    </>

  )

}

