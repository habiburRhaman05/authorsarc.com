

export default function HowItWorks() {



  return (

    <>

    <section id="how-it-works" className="bg-paper py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <span className="font-mono text-[11px] uppercase tracking-[.2em] text-rust">Simple &amp; fast</span>
          <h2 className="font-serif text-4xl md:text-6xl tracking-tight mt-3 font-light">Live in <span className="text-rust">three</span> steps.</h2>
          <p className="text-stone-600 mt-4 text-lg">From manuscript to professional web presence without a line of code.</p>
        </div>
        <div className="relative grid md:grid-cols-3 gap-6">
          <div className="hidden md:block absolute top-14 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-gold to-transparent"></div>
          <div className="card spot p-8 relative reveal">
            <div className="font-serif text-7xl text-sand absolute top-4 right-6 select-none">01</div>
            <span className="w-14 h-14 rounded-2xl bg-forest text-gold grid place-items-center mb-6"><span className="material-symbols-outlined text-[28px]">post_add</span></span>
            <h3 className="font-serif text-2xl mb-2">Share your book details</h3>
            <p className="text-stone-600 text-sm leading-relaxed">Send us your title, cover, Amazon or ISBN link, and bio. We handle the layout.</p>
            <p className="mt-4 text-xs text-forest font-semibold">✓ Under 5 minutes</p>
          </div>
          <div className="card spot p-8 relative reveal" style={{"--d": ".15s"}}>
            <div className="font-serif text-7xl text-sand absolute top-4 right-6 select-none">02</div>
            <span className="w-14 h-14 rounded-2xl bg-forest text-gold grid place-items-center mb-6"><span className="material-symbols-outlined text-[28px]">palette</span></span>
            <h3 className="font-serif text-2xl mb-2">Choose your style</h3>
            <p className="text-stone-600 text-sm leading-relaxed">Classic, Creative, Minimalist, Modern or Bold - designed to match literary genres.</p>
            <p className="mt-4 text-xs text-forest font-semibold">✓ Switch anytime</p>
          </div>
          <div className="card spot p-8 relative reveal" style={{"--d": ".3s"}}>
            <div className="font-serif text-7xl text-sand absolute top-4 right-6 select-none">03</div>
            <span className="w-14 h-14 rounded-2xl bg-forest text-gold grid place-items-center mb-6"><span className="material-symbols-outlined text-[28px]">rocket_launch</span></span>
            <h3 className="font-serif text-2xl mb-2">Get your author website</h3>
            <p className="text-stone-600 text-sm leading-relaxed">Live with hosting, SSL, buy links, and reader newsletter capture from day one.</p>
            <p className="mt-4 text-xs text-forest font-semibold">✓ Custom domain ready</p>
          </div>
        </div>
      </div>
    </section>

    </>

  )

}

