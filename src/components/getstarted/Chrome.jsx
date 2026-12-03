import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import SocialLinks from '@/components/SocialLinks'
import { getAuth } from '@/lib/api'

export const LOGO = 'https://assets.cdn.filesafe.space/LtcjOt33PCXFEbu8fs7a/media/6ac84b63195f9172ed0210d0.png'

// Page links only, no on-page section anchors. Used by every page.
const nav = [
  ['Home', '/'],
  ['Pricing', '/pricing'],
  ['How It Works', '/how-it-works'],
  ['Our Story', '/our-story'],
  ['Contact', '/contact'],
]

/**
 * The one site header used on every page.
 * Always floats over the page so each hero's background runs behind it seamlessly.
 */
export function SiteHeader({ overlay = false, shadow = true }) {
  const [open, setOpen] = useState(false)
  const auth = getAuth()
  const home = auth?.user?.role === 'owner' ? '/owner' : '/dashboard'
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const linkCls = ({ isActive }) => cn('navlink transition-colors hover:text-ink', isActive && 'text-ink font-semibold')
  return (
    <header className={cn('fixed inset-x-0 top-0', 'z-50 px-3 pt-3 transition-all duration-300 sm:px-6', scrolled && 'pt-2')}>
      <div className="mx-auto max-w-6xl">
        <div className={cn(
          'flex items-center justify-between rounded-full border bg-white/90 py-2 pl-5 pr-2 backdrop-blur-xl transition-all duration-300',
          scrolled ? 'border-sand' : 'border-white/70',
          shadow && (scrolled ? 'shadow-[0_18px_45px_-20px_rgba(11,20,38,.35)]' : 'shadow-[0_8px_30px_-16px_rgba(11,20,38,.25)]'),
        )}>
          <Link to="/" aria-label="AuthorsARC home"><img src={LOGO} alt="AuthorsARC" className="h-8 w-auto md:h-9" /></Link>
          <nav className="hidden items-center gap-8 text-[13px] font-medium text-ink/70 lg:flex">
            {nav.map(([t, h]) => <NavLink key={t} to={h} end className={linkCls}>{t}</NavLink>)}
          </nav>
          <div className="flex items-center gap-1">
            {auth?.token ? (
              <Link to={home} className="btn-gold flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold">Dashboard <ArrowRight className="size-4" /></Link>
            ) : (
              <>
                <Link to="/login" className="hidden px-3 text-[13px] font-medium text-ink/70 hover:text-ink sm:inline">Log in</Link>
                <Link to="/get-started" className="btn-gold flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold">Get Started <ArrowRight className="size-4" /></Link>
              </>
            )}
            <button onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open} className="grid size-10 place-items-center rounded-full text-ink hover:bg-ink/5 lg:hidden">{open ? <X className="size-5" /> : <Menu className="size-5" />}</button>
          </div>
        </div>
        {open && (
          <div className="mt-2 flex flex-col gap-1 rounded-3xl border border-sand bg-white p-3 shadow-xl animate-in fade-in slide-in-from-top-2 lg:hidden" onClick={() => setOpen(false)}>
            {nav.map(([t, h]) => (
              <NavLink key={t} to={h} end className={({ isActive }) => cn('rounded-xl px-4 py-3 text-[15px] font-medium text-ink hover:bg-secondary', isActive && 'bg-accent text-rustdeep')}>{t}</NavLink>
            ))}
            <Link to={auth?.token ? home : '/login'} className="rounded-xl px-4 py-3 text-[15px] font-medium text-ink hover:bg-secondary">{auth?.token ? 'Dashboard' : 'Log in'}</Link>
          </div>
        )}
      </div>
    </header>
  )
}

// Kept so existing imports keep working.
export const GsHeader = SiteHeader

export function GsFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-ink text-white/70">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[700px] -translate-x-1/2 rounded-full bg-rust/25 blur-[110px]" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 pb-10 pt-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link to="/" className="inline-block" aria-label="AuthorsARC home"><img src={LOGO} alt="AuthorsARC" className="h-10 w-auto" style={{ filter: 'brightness(0) invert(1)' }} /></Link>
          <p className="mt-5 font-serif text-xl leading-snug text-white">You wrote the book.<br />We help with what comes next.</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">A simple author home that grows with you through every chapter of your author journey (ARC).</p>
          <SocialLinks className="mt-6" />
        </div>
        <div className="md:col-span-3">
          <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[.2em] text-gold">Explore</h4>
          <nav className="flex flex-col gap-2.5 text-sm">
            {[['Home', '/'], ['How It Works', '/how-it-works'], ['Author Websites', '/#features'], ['Website Styles', '/#styles-slider'], ['Pricing', '/pricing'], ['Our Story', '/our-story'], ['FAQ', '/pricing#faq']].map(([t, h]) => (
              <a key={t} href={h} className="transition hover:translate-x-1 hover:text-white">{t}</a>
            ))}
          </nav>
        </div>
        <div className="md:col-span-4">
          <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[.2em] text-gold">AuthorsARC</h4>
          <nav className="flex flex-col gap-2.5 text-sm">
            {['Contact', 'Publishing Services', 'Marketing', 'Services', 'Resources'].map((t) => <a key={t} href={t === 'Contact' ? '/contact' : 'mailto:plottwist@authorsarc.com'} className="transition hover:translate-x-1 hover:text-white">{t}</a>)}
          </nav>
          <h4 className="mb-2 mt-7 text-[11px] font-semibold uppercase tracking-[.2em] text-gold">Contact</h4>
          <a href="mailto:plottwist@authorsarc.com" className="font-medium text-white hover:text-gold">plottwist@authorsarc.com</a>
        </div>
      </div>
      <div className="relative mx-auto flex max-w-6xl flex-col justify-between gap-3 border-t border-white/10 px-6 py-6 text-xs sm:flex-row">
        <p>© 2026 AuthorsARC Inc. All rights reserved.</p>
        <p className="flex gap-4"><a href="#" className="hover:text-white">Terms of Service</a><span className="text-white/20">|</span><a href="/privacy-policy" className="hover:text-white">Privacy Policy</a></p>
      </div>
    </footer>
  )
}
