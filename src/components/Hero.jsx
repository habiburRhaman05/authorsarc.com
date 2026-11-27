import { useEffect, useRef, useState } from 'react'
import Book3D from './Book3D'


export default function Hero() {

  const heroRef = useRef(null)

  const glowRef = useRef(null)

  const vidRef = useRef(null)

  const isbnRef = useRef(null)

  const instaRef = useRef(null)

  const [playing, setPlaying] = useState(true)



  useEffect(() => {

    const vid = vidRef.current

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce && vid) { vid.pause(); setPlaying(false) }

    const onScroll = () => { if (window.scrollY < window.innerHeight && vid) vid.style.transform = `scale(1.05) translateY(${window.scrollY * 0.15}px)` }

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)

  }, [])



  const onMove = (e) => {

    const r = heroRef.current.getBoundingClientRect()

    const g = glowRef.current

    g.style.left = e.clientX - r.left + 'px'

    g.style.top = e.clientY - r.top + 'px'

    g.style.opacity = 1

  }

  const onLeave = () => { glowRef.current.style.opacity = 0 }

  const toggleVideo = () => {

    const vid = vidRef.current

    if (vid.paused) { vid.play(); setPlaying(true) } else { vid.pause(); setPlaying(false) }

  }

  const onSubmit = (e) => {

    e.preventDefault()

    const q = new URLSearchParams({ isbn: isbnRef.current.value.trim(), instagram: instaRef.current.value.trim().replace(/^@/, '') })

    window.location.href = '/get-started?' + q.toString()

  }



  return (

    <>

    <section id="hero" ref={heroRef} onMouseMove={onMove} onMouseLeave={onLeave} className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-ink grain">
      <img alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" src="https://lh3.googleusercontent.com/aida/ALJJyrCoCUIXTrLoXN4vdJzF7jSGDhmJQHDDZZpZyG7izhPPnXHD6VsCR6Za9RnSCf5m4vk1hyrOMUwQF-X8xMos6BryiZZmUV1I1eo9DiDdYBjbsdKV4p7FIjent0fxoIQExgbleoJJH8G7K4UZYWfOJd4Qdy2iyUs01dzt6wME0SxQ_6jjcisrIBz3L8_cCcymWA8al0efyR5fiYrUD1ercM6WSFLErBGfZmeRdZ8cluJN" />
      <video id="heroVideo" ref={vidRef} className="absolute inset-0 w-full h-full object-cover opacity-90 scale-105" autoPlay muted loop playsInline preload="auto">
        <source src="/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/30 to-ink/85"></div>
      <div className="absolute inset-0" style={{"background": "radial-gradient(ellipse at 50% 50%, rgba(11,20,38,.28) 0%, transparent 45%, rgba(11,20,38,.45) 100%)"}}></div>
      <div className="orb w-[420px] h-[420px] bg-rust/25 -top-20 -left-20"></div>
      <div className="orb w-[380px] h-[380px] bg-gold/15 bottom-0 right-0" style={{"animationDelay": "-6s"}}></div>
      <div id="heroGlow" ref={glowRef}></div>
    
      {/* 4 corner 3D books: static pose, scale in / scale out only */}
      <div className="hidden xl:block absolute left-[1.5%] top-[15%] z-[5]"><div className="hero-book" style={{"--bd": "0s"}}><Book3D src="/books/atomic-habits.jpg" w="215" ry="24" rx="6" /></div></div>
      <div className="hidden xl:block absolute right-[1.5%] top-[13%] z-[5]"><div className="hero-book" style={{"--bd": "-1.6s"}}><Book3D src="/books/fourth-wing.jpg" w="225" ry="-24" rx="6" /></div></div>
      <div className="hidden xl:block absolute left-[3%] bottom-[8%] z-[5]"><div className="hero-book" style={{"--bd": "-3.2s"}}><Book3D src="/books/midnight-library.jpg" w="190" ry="20" rx="-4" /></div></div>
      <div className="hidden xl:block absolute right-[3%] bottom-[8%] z-[5]"><div className="hero-book" style={{"--bd": "-4.8s"}}><Book3D src="/books/seven-husbands.jpg" w="195" ry="-20" rx="-4" /></div></div>
    
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-36 pb-32 text-center flex flex-col items-center" style={{"textShadow": "0 2px 24px rgba(0,0,0,.45)"}}>
        <div className="fade-up glass rounded-full px-4 py-1.5 flex items-center gap-2.5 mb-8" style={{"--d": ".1s"}}>
          <span className="relative flex w-2 h-2"><span className="absolute inset-0 rounded-full bg-gold animate-ping"></span><span className="relative w-2 h-2 rounded-full bg-gold"></span></span>
          <span className="text-[11px] uppercase tracking-[.16em] font-medium text-white/90">Trusted by 10,000+ writers &amp; storytellers</span>
        </div>
    
        <h1 className="hero-title font-serif text-white text-[34px] sm:text-5xl md:text-[56px] lg:text-[64px] tracking-[-0.02em]">
          <span className="md:whitespace-nowrap"><span className="w"><span style={{"--i": "0"}}>Turn</span></span> <span className="w"><span style={{"--i": "1"}}>your</span></span> <span className="w"><span style={{"--i": "2"}}>story</span></span> <span className="w"><span style={{"--i": "3"}}>into</span></span> <span className="w"><span style={{"--i": "4"}}>a</span></span> <span className="w"><span style={{"--i": "5"}}>brand</span></span></span><br />
          <span className="hl md:whitespace-nowrap"><span className="w"><span style={{"--i": "6"}}>readers</span></span> <span className="w"><span style={{"--i": "7"}}>love,</span></span> <span className="w"><span style={{"--i": "8"}}>remember</span></span> <span className="w"><span style={{"--i": "9"}}>&amp;</span></span> <span className="w"><span style={{"--i": "10"}}>buy.</span></span></span>
        </h1>
    
        <p className="fade-up mt-7 max-w-2xl text-lg md:text-xl text-white/85 font-light leading-relaxed" style={{"--d": "1s"}}>
          AuthorsARC builds a stunning, bookstore-grade website around your book - complete with buy links, your author story and a built-in reader newsletter. No code, no plugins, no agency. Paste your ISBN and watch it come to life in minutes.
        </p>
    
        <form id="heroForm" onSubmit={onSubmit} className="fade-up mt-10 w-full max-w-3xl text-left" style={{"--d": "1.2s", "textShadow": "none"}}>
          <div className="flex flex-col md:flex-row md:items-center gap-2 p-2 rounded-[1.75rem] md:rounded-full bg-gradient-to-b from-white/80 to-slate-200/70 border border-white/70 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_25px_70px_-15px_rgba(0,0,0,.55),inset_0_1px_0_rgba(255,255,255,.9)] transition focus-within:from-white/90 focus-within:to-slate-100/80">
            <label className="flex-1 flex items-center gap-3 px-5 py-3.5 md:py-2.5 rounded-full">
              <span className="material-symbols-outlined text-slate-500 text-[20px]">menu_book</span>
              <input id="isbn" ref={isbnRef} required type="text" placeholder="ISBN/ASIN of your book" className="w-full bg-transparent border-0 p-0 text-slate-900 placeholder-slate-500 text-[15px] focus:ring-0" />
            </label>
            <span className="hidden md:block w-px h-8 bg-slate-400/40"></span>
            <label className="flex-1 flex items-center gap-3 px-5 py-3.5 md:py-2.5 rounded-full">
              <span className="text-slate-600 font-medium">@</span>
              <input id="insta" ref={instaRef} type="text" placeholder="Instagram (optional)" className="w-full bg-transparent border-0 p-0 text-slate-900 placeholder-slate-500 text-[15px] focus:ring-0" />
            </label>
            <button type="submit" className="btn-gold magnetic rounded-full px-8 py-4 text-[15px] font-semibold whitespace-nowrap flex items-center justify-center gap-2 group">See Your Website <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">arrow_forward</span></button>
          </div>
          <p className="mt-4 text-center text-xs text-white/70 flex flex-wrap justify-center gap-x-5 gap-y-1"><span>✓ Free instant preview</span><span>✓ From $9.97/mo</span><span>✓ Cancel anytime</span></p>
        </form>
    
        <a href="#styles-slider" className="fade-up mt-6 text-sm font-medium text-white/85 hover:text-white flex items-center gap-2" style={{"--d": "1.4s"}}><span className="material-symbols-outlined text-[20px]">play_circle</span> Or explore live website styles</a>
    
      </div>
    
      <button id="vidBtn" onClick={toggleVideo} className="glass absolute bottom-8 right-6 z-20 rounded-full px-3.5 py-2 text-xs text-white/85 hover:text-white flex items-center gap-1.5" aria-label="Pause background video">
        <span id="vidIcon" className="material-symbols-outlined text-[16px]">{playing ? 'pause' : 'play_arrow'}</span><span className="hidden sm:inline" id="vidTxt">{playing ? 'Pause' : 'Play'}</span>
      </button>
      <a href="#stats" aria-label="Scroll down" className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-3 group">
        <span className="text-[10px] tracking-[.3em] uppercase text-white/70 group-hover:text-white transition">Scroll</span>
        <span className="relative w-[26px] h-[44px] rounded-full border-2 border-white/60 group-hover:border-white transition flex justify-center bg-white/5 backdrop-blur-sm">
          <span className="scroll-dot mt-2 w-1 h-2 rounded-full bg-white"></span>
        </span>
        <span className="material-symbols-outlined text-white/60 text-[18px] -mt-1 scroll-chev">keyboard_double_arrow_down</span>
      </a>
    
    </section>

    </>

  )

}

