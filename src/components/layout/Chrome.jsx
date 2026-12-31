'use client'

import { RollLabel } from '@/components/brand/ButtonEffects'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Link, NavLink } from '@/lib/router'
import { ChevronDown, Menu, X } from 'lucide-react'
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

/** A link of the menu; other websites open in a new tab. */
const MenuItem = ({ to, className, children, ...props }) => (isExternal(to)
  ? <a href={to} target="_blank" rel="noopener" className={className({ isActive: false })} {...props}>{children}</a>
  : <NavLink to={to} end className={className} {...props}>{children}</NavLink>)

/** An item with a list below it: opens with the mouse, a tap or the keyboard; Escape closes it. */
function Dropdown({ title, links, className }) {
  const [open, setOpen] = useState(false)
  const button = useRef(null)
  const pathname = usePathname() || '/'
  useEffect(() => setOpen(false), [pathname])
  const mouse = (value) => (e) => { if (e.pointerType === 'mouse') setOpen(value) }
  return (
    <div className="relative" onPointerEnter={mouse(true)} onPointerLeave={mouse(false)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
      onKeyDown={(e) => { if (e.key === 'Escape') { setOpen(false); button.current.focus() } }}>
      <button ref={button} type="button" aria-expanded={open} onClick={(e) => setOpen((o) => (e.nativeEvent.pointerType === 'mouse' ? true : !o))} className={cn('flex items-center gap-1', className({ isActive: links.some(([, to]) => to === pathname) }))}>
        {title}<ChevronDown aria-hidden className={cn('size-3.5 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
          <ul className="min-w-[230px] rounded-2xl border border-sand bg-white p-2 shadow-[0_18px_40px_-20px_rgba(11,20,38,.4)]">
            {links.map(([t, to], i) => <li key={i}><MenuItem to={to} className={({ isActive }) => cn('block rounded-xl px-4 py-2.5 text-ink/80 hover:bg-secondary hover:text-ink', isActive && 'bg-accent font-semibold text-rustdeep')}>{t}</MenuItem></li>)}
          </ul>
        </div>
      )}
    </div>
  )
}

/** The same in the menu on phones: the links fold out below the name. */
function FoldOut({ title, links, className }) {
  const pathname = usePathname() || '/'
  const [open, setOpen] = useState(links.some(([, to]) => to === pathname))
  return (
    <>
      <button type="button" aria-expanded={open} onClick={(e) => { e.stopPropagation(); setOpen((o) => !o) }} className={cn('flex items-center justify-between text-left', className({ isActive: false }))}>{title}<ChevronDown aria-hidden className={cn('size-5 transition-transform', open && 'rotate-180')} /></button>
      {open && <div className="ml-3 flex flex-col border-l border-sand pl-2">{links.map(([t, to], i) => <MenuItem key={i} to={to} className={className}>{t}</MenuItem>)}</div>}
    </>
  )
}

/**
 * The one site header used on every page.
 * A bar across the whole screen; what is in it keeps to the width of the page. It lies over the page, so each page leaves room for it.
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
  const nav = menu.items.map((item) => ({ title: item.title, to: linkTo(item.link), links: item.links.map((l) => [l.title, linkTo(l.link)]) }))
  const hasBar = announcement.show && announcement.text
  const linkCls = ({ isActive }) => cn('navlink transition-colors hover:text-ink', isActive && 'text-ink font-semibold')
  const phoneCls = ({ isActive }) => cn('rounded-xl px-3 py-3 text-[15px] font-medium text-ink hover:bg-secondary', isActive && 'bg-accent text-rustdeep')
  const header = (
    <header className={cn(
      'inset-x-0 top-0', hasBar ? 'absolute' : 'fixed', 'z-50 border-b border-sand bg-white/95 backdrop-blur-xl transition-shadow duration-300',
      shadow && scrolled && 'shadow-[0_14px_30px_-22px_rgba(11,20,38,.45)]',
    )}>
      <div className="px-4 sm:px-5">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between md:h-[72px]">
          <Link to="/" aria-label="AuthorsARC home"><Logo className="h-[30px] min-[360px]:h-9 md:h-11" /></Link>
          <nav className="hidden items-center gap-4 whitespace-nowrap font-serif text-[14px] font-medium text-ink/80 lg:flex xl:gap-7 xl:text-[15px]">
            {nav.map(({ title, to, links }, i) => (links.length
              ? <Dropdown key={i} title={title} links={links} className={linkCls} />
              : <MenuItem key={i} to={to} className={linkCls}>{title}</MenuItem>))}
          </nav>
          <div className="flex items-center gap-1">
            {auth?.token ? (
              <Link to={home} className="btn-gold btn-roll flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold"><RollLabel>Dashboard</RollLabel></Link>
            ) : (
              <>
                <Link to="/login" className="hidden px-3 text-[13px] font-medium text-ink/70 hover:text-ink sm:inline">{menu.login}</Link>
                <Link to="/get-started" className="btn-gold btn-roll flex items-center gap-1.5 rounded-full px-4 min-[360px]:px-5 py-2.5 text-[13px] font-semibold"><RollLabel>{menu.start}</RollLabel></Link>
              </>
            )}
            <button onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open} className="grid size-10 place-items-center rounded-full text-ink hover:bg-ink/5 lg:hidden">{open ? <X className="size-5" /> : <Menu className="size-5" />}</button>
          </div>
        </div>
        {open && (
          <div className="mx-auto flex max-h-[calc(100dvh-4rem)] max-w-6xl flex-col overflow-y-auto border-t border-sand py-2 animate-in fade-in slide-in-from-top-2 lg:hidden" onClick={() => setOpen(false)}>
            {nav.map(({ title, to, links }, i) => (links.length
              ? <FoldOut key={i} title={title} links={links} className={phoneCls} />
              : <MenuItem key={i} to={to} className={phoneCls}>{title}</MenuItem>))}
            <Link to={auth?.token ? home : '/login'} className="rounded-xl px-3 py-3 text-[15px] font-medium text-ink hover:bg-secondary">{auth?.token ? 'Dashboard' : menu.login}</Link>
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
