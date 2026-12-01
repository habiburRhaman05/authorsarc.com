import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { LOGO } from '@/components/getstarted/Chrome'
import SocialLinks from './SocialLinks'

const exploreLinks = [
  ['Home', '#top'],
  ['Website Styles', '#styles-slider'],
  ['How It Works', '#how-it-works'],
  ['Pricing', '#pricing'],
  ['FAQ', '#faq'],
]

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#091326] px-5 pb-7 pt-24 text-white/65 sm:px-8 sm:pt-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_8%,rgba(210,80,69,.15),transparent_35%),radial-gradient(ellipse_at_90%_50%,rgba(38,69,117,.2),transparent_40%)]" />

      <div className="mx-auto max-w-6xl">
        <section className="relative mb-16 overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#1a2944] to-[#111d33] p-7 shadow-[0_24px_70px_-42px_rgba(0,0,0,.8)] sm:p-10 lg:mb-20 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="pointer-events-none absolute -right-12 -top-20 size-64 rounded-full border border-white/[.06]" />
          <div className="pointer-events-none absolute -right-2 -top-10 size-44 rounded-full border border-white/[.06]" />
          <div className="relative max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-gold">Your next chapter starts here</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-white sm:text-4xl">Give your books a home readers remember.</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/65">A thoughtful, book-first website makes it easier for readers to discover your work and follow what comes next.</p>
          </div>
          <a href="/get-started" className="btn-gold relative mt-6 inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold lg:mt-0">
            Build your site <ArrowRight className="size-4" />
          </a>
        </section>

        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-12 md:gap-8 lg:pb-16">
          <div className="md:col-span-6 lg:col-span-5">
            <a href="#top" className="inline-flex rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold" aria-label="AuthorsARC home">
              <img src={LOGO} alt="AuthorsARC" className="h-10 w-auto" style={{ filter: 'brightness(0) invert(1)' }} />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/60">Editorial, book-first author websites for independent novelists, traditionally published authors, and storytellers around the world.</p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[.06] px-3.5 py-2 text-xs text-white/70">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              All systems operational <span className="text-white/30">·</span> 99.9% uptime
            </p>
            <SocialLinks className="mt-6 gap-2" />
          </div>

          <div className="md:col-span-3 lg:col-span-3 lg:pl-8">
            <h3 className="text-[11px] font-semibold uppercase tracking-[.2em] text-gold">Explore</h3>
            <nav aria-label="Footer navigation" className="mt-5 flex flex-col items-start gap-3.5">
              {exploreLinks.map(([label, href]) => (
                <a key={label} href={href} className="group inline-flex items-center gap-1 text-sm text-white/65 transition-colors hover:text-white">
                  {label}<ArrowUpRight className="size-3 -translate-y-0.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-70" />
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-3 lg:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[.2em] text-gold">Let’s talk</h3>
            <a href="mailto:plottwist@authorsarc.com" className="mt-5 inline-block text-base font-semibold text-white transition-colors hover:text-gold">
              plottwist@authorsarc.com
            </a>
            <p className="mt-3 max-w-xs text-sm leading-6 text-white/55">Questions about your author site, migration, or book catalog? We’re happy to help.</p>
            <p className="mt-4 text-xs text-white/40">We typically reply within one business day.</p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-6 text-xs text-white/40 sm:flex-row sm:items-center">
          <p>© 2026 AuthorsARC Inc. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="#" className="transition-colors hover:text-white/80">Terms</a>
            <a href="/privacy-policy" className="transition-colors hover:text-white/80">Privacy Policy</a>
            <a href="#" className="transition-colors hover:text-white/80">Cookies</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
