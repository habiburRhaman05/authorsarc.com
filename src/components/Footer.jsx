import SocialLinks from './SocialLinks'


export default function Footer() {



  return (

    <>

    <footer className="relative bg-ink text-white/70 pt-20 pb-8 px-6 overflow-hidden grain">
      <div className="orb w-[500px] h-[300px] bg-rust/25 left-1/2 -translate-x-1/2 -bottom-32"></div>
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="glass rounded-3xl p-8 md:p-10 grid md:grid-cols-12 gap-10 mb-14 bg-white/[.04]">
          <div className="md:col-span-5">
            <a href="#top" className="inline-block" aria-label="AuthorsARC home"><img src="https://assets.cdn.filesafe.space/LtcjOt33PCXFEbu8fs7a/media/6ac84b63195f9172ed0210d0.png" alt="AuthorsARC" className="h-10 w-auto" style={{"filter": "brightness(0) invert(1)"}} /></a>
            <p className="text-sm mt-4 max-w-sm leading-relaxed">Editorial, book-first author websites for independent novelists, traditionally published authors, and storytellers around the world.</p>
            <p className="text-xs mt-5 inline-flex items-center gap-2 glass rounded-full px-3 py-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>All systems operational · 99.9% uptime</p>
            <SocialLinks className="mt-6" />
          </div>
          <div className="md:col-span-3">
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-gold mb-4">Explore</h4>
            <nav className="flex flex-col gap-2.5 text-sm">
              <a className="hover:text-white hover:translate-x-1 transition" href="#top">Home</a><a className="hover:text-white hover:translate-x-1 transition" href="#styles-slider">Website Styles</a><a className="hover:text-white hover:translate-x-1 transition" href="#how-it-works">How It Works</a><a className="hover:text-white hover:translate-x-1 transition" href="#pricing">Pricing</a><a className="hover:text-white hover:translate-x-1 transition" href="#faq">FAQ</a>
            </nav>
          </div>
          <div className="md:col-span-4">
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-gold mb-4">Contact</h4>
            <a href="mailto:plottwist@authorsarc.com" className="text-white hover:text-gold text-base font-medium">plottwist@authorsarc.com</a>
            <p className="text-sm mt-2">Questions about migrating your site or catalog? We answer within one business day.</p>
            <a href="/get-started" className="btn-gold inline-flex mt-5 rounded-full px-6 py-2.5 text-sm font-semibold">Get Started</a>
          </div>
        </div>
        <div className="select-none text-center font-serif font-light tracking-tighter leading-none text-[16vw] md:text-[11rem] pb-10 bg-gradient-to-b from-white/30 via-white/10 to-transparent bg-clip-text text-transparent">AuthorsARC</div>
        <div className="relative pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-xs">
          <p>© 2026 AuthorsARC Inc. All rights reserved.</p>
          <div className="flex gap-5"><a href="#" className="hover:text-white">Terms</a><a href="/privacy-policy" className="hover:text-white">Privacy Policy</a><a href="#" className="hover:text-white">Cookies</a></div>
        </div>
      </div>
    </footer>

    </>

  )

}

