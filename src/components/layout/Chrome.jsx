'use client'

import { RollLabel } from '@/components/brand/ButtonEffects'
import { useEffect, useState } from 'react'
import { Link, NavLink } from '@/lib/router'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { homeOf, useAuth } from '@/features/auth/auth'
import { useLinkTo, useSettings } from '@/content/ContentProvider'
import Footer from './Footer'
import Logo from './Logo'

const isExternal = (h) => /^(https?:\/\/|mailto:|tel:)/i.test(h)

/** The announcement from the site settings. It scrolls away with the page; the menu below it stays. */
function AnnouncementBar({ bar }) {
  const linkTo = useLinkTo()
  return (
    <p className="relative z-50 bg-ink px-5 py-2.5 text-center text-[14px] leading-snug text-white">
      {bar.text}{bar.link && bar.linkText && <> <a href={linkTo(bar.link)} className="ml-1 font-semibold text-gold underline underline-offset-4 hover:text-white">{bar.linkText}</a></>}
    </p>
  )
}

/**
 * The one site header used on every page.
 * Always floats over the page so each hero's background runs behind it seamlessly.
 */
export function SiteHeader({ overlay = false, shadow = true }) {
  const [open, setOpen] = useState(false)
  const auth = useAuth()
  const home = homeOf(auth?.user)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const { menu, announcement } = useSettings()
  const linkTo = useLinkTo()
  const nav = menu.items.map((item) => [item.title, linkTo(item.link)])
  const hasBar = announcement.show && announcement.text
  const linkCls = ({ isActive }) => cn('navlink transition-colors hover:text-ink', isActive && 'text-ink font-semibold')
  const header = (
    <header className={cn('inset-x-0 top-0', hasBar ? 'absolute' : 'fixed', 'z-50 px-3 pt-3 transition-all duration-300 sm:px-6', scrolled && 'pt-2')}>
      <div className="mx-auto max-w-6xl">
        <div className={cn(
          'flex items-center justify-between rounded-full border bg-white/90 py-2 pl-5 pr-2 backdrop-blur-xl transition-all duration-300',
          scrolled ? 'border-sand' : 'border-white/70',
          shadow && (scrolled ? 'shadow-[0_18px_45px_-20px_rgba(11,20,38,.35)]' : 'shadow-[0_8px_30px_-16px_rgba(11,20,38,.25)]'),
        )}>
          <Link to="/" aria-label="AuthorsARC home"><Logo className="h-9 md:h-11" /></Link>
          <nav className="hidden items-center gap-7 font-serif text-[15px] font-medium text-ink/80 lg:flex">
            {nav.map(([t, h], i) => isExternal(h)
              ? <a key={i} href={h} target="_blank" rel="noopener" className={linkCls({ isActive: false })}>{t}</a>
              : <NavLink key={i} to={h} end className={linkCls}>{t}</NavLink>)}
          </nav>
          <div className="flex items-center gap-1">
            {auth?.token ? (
              <Link to={home} className="btn-gold btn-roll flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold"><RollLabel>Dashboard</RollLabel></Link>
            ) : (
              <>
                <Link to="/login" className="hidden px-3 text-[13px] font-medium text-ink/70 hover:text-ink sm:inline">{menu.login}</Link>
                <Link to="/get-started" className="btn-gold btn-roll flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold"><RollLabel>{menu.start}</RollLabel></Link>
              </>
            )}
            <button onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open} className="grid size-10 place-items-center rounded-full text-ink hover:bg-ink/5 lg:hidden">{open ? <X className="size-5" /> : <Menu className="size-5" />}</button>
          </div>
        </div>
        {open && (
          <div className="mt-2 flex flex-col gap-1 rounded-3xl border border-sand bg-white p-3 shadow-xl animate-in fade-in slide-in-from-top-2 lg:hidden" onClick={() => setOpen(false)}>
            {nav.map(([t, h], i) => isExternal(h) ? (
              <a key={i} href={h} target="_blank" rel="noopener" className="rounded-xl px-4 py-3 text-[15px] font-medium text-ink hover:bg-secondary">{t}</a>
            ) : (
              <NavLink key={i} to={h} end className={({ isActive }) => cn('rounded-xl px-4 py-3 text-[15px] font-medium text-ink hover:bg-secondary', isActive && 'bg-accent text-rustdeep')}>{t}</NavLink>
            ))}
            <Link to={auth?.token ? home : '/login'} className="rounded-xl px-4 py-3 text-[15px] font-medium text-ink hover:bg-secondary">{auth?.token ? 'Dashboard' : menu.login}</Link>
          </div>
        )}
      </div>
    </header>
  )
  // With a bar the menu starts below it and then sticks to the top; without height, so the page keeps its place.
  return hasBar ? <><AnnouncementBar bar={announcement} /><div className="sticky top-0 z-50 h-0">{header}</div></> : header
}

// Kept so existing imports keep working.
export const GsHeader = SiteHeader

// Every page uses the one dark footer (styled like authorsarc.com).
export function GsFooter() {
  return <Footer />
}
