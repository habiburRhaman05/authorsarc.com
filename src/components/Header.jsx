import { useEffect, useState } from 'react'
import { getAuth } from '@/lib/api'


export default function Header() {

  const [open, setOpen] = useState(false)
  const auth = getAuth()
  const home = auth?.user?.role === 'owner' ? '/owner' : '/dashboard'

  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {

    const onScroll = () => setScrolled(window.scrollY > 40)

    onScroll()

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)

  }, [])



  return (

    <>

    <div id="hdr" className={'fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3' + (scrolled ? ' scrolled' : '')}>
      <div className="max-w-6xl mx-auto">
        <div className="hidden sm:flex items-center justify-center gap-3 text-[11px] tracking-wide text-white/70 pb-2" id="topnote" style={{ display: scrolled ? 'none' : '' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse"></span>
          <span>Professional author websites from <b className="text-gold font-semibold">$9.97/mo</b></span>
          <span className="text-white/25">|</span>
          <a href="#pricing" className="underline underline-offset-4 hover:text-white">See pricing</a>
        </div>
        <div className="pill rounded-full flex items-center justify-between pl-5 pr-2 py-2 transition-all duration-500 bg-white/90 backdrop-blur-xl border border-white/70 shadow-[0_12px_40px_-12px_rgba(0,0,0,.45)]">
          <a href="#top" className="flex items-center" aria-label="AuthorsARC home"><img src="https://assets.cdn.filesafe.space/LtcjOt33PCXFEbu8fs7a/media/6ac84b63195f9172ed0210d0.png" alt="AuthorsARC" className="h-8 md:h-9 w-auto" /></a>
          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-ink/70">
            <a className="navlink hover:text-ink" href="#styles-slider">Website Styles</a>
            <a className="navlink hover:text-ink" href="#features">Features</a>
            <a className="navlink hover:text-ink" href="#how-it-works">How It Works</a>
            <a className="navlink hover:text-ink" href="#dashboard">Dashboard</a>
            <a className="navlink hover:text-ink" href="#reviews">Reviews</a>
            <a className="navlink hover:text-ink" href="#pricing">Pricing</a>
            <a className="navlink hover:text-ink" href="#faq">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            {auth?.token ? (
              <a href={home} className="btn-gold rounded-full px-5 py-2.5 text-[13px] font-semibold flex items-center gap-1.5">Dashboard <span className="material-symbols-outlined text-[16px]">arrow_forward</span></a>
            ) : (
              <>
                <a href="/login" className="hidden sm:inline text-[13px] font-medium text-ink/70 hover:text-ink px-3">Log in</a>
                <a href="/get-started" className="btn-gold rounded-full px-5 py-2.5 text-[13px] font-semibold flex items-center gap-1.5">Get Started <span className="material-symbols-outlined text-[16px]">arrow_forward</span></a>
              </>
            )}
            <button id="menuBtn" onClick={() => setOpen((o) => !o)} aria-label="Menu" className="lg:hidden w-10 h-10 rounded-full grid place-items-center text-ink hover:bg-ink/5"><span className="material-symbols-outlined">menu</span></button>
          </div>
        </div>
        <div id="mobileMenu" className={(open ? '' : 'hidden ') + 'lg:hidden mt-2 rounded-3xl p-5 bg-white text-ink shadow-xl'}>
          <div className="flex flex-col gap-4 text-base" onClick={() => setOpen(false)}>
            <a href="#styles-slider">Website Styles</a><a href="#features">Features</a><a href="#how-it-works">How It Works</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a>{auth?.token ? <a href={home}>Dashboard</a> : <a href="/login">Log in</a>}
          </div>
        </div>
      </div>
    </div>

    </>

  )

}

