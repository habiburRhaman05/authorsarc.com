import { LOGO } from '@/components/getstarted/Chrome'
import SocialLinks from './SocialLinks'

/* Dark footer, laid out like authorsarc.com. */
const explore = [['Home', '/'], ['How It Works', '/how-it-works'], ['Author Websites', '/#styles-slider'], ['Website Styles', '/#styles-slider'], ['Pricing', '/pricing'], ['Our Story', '/our-story'], ['FAQ', '/#faq']]
const company = [['Contact', '/contact'], ['Publishing Services', 'mailto:plottwist@authorsarc.com'], ['Marketing', 'mailto:plottwist@authorsarc.com'], ['Services', 'mailto:plottwist@authorsarc.com'], ['Resources', 'mailto:plottwist@authorsarc.com']]
const link = 'text-[16px] text-rust transition hover:text-[#FF8A73]'

export default function Footer() {
  return (
    <footer className="bg-ink px-6 pb-8 pt-16 text-white/85 sm:px-10 md:pt-20">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12">
        <div className="md:col-span-6">
          <a href="/" aria-label="AuthorsARC home" className="inline-block bg-black px-2 py-1.5">
            <img src={LOGO} alt="AuthorsARC" className="h-10 w-auto [filter:brightness(0)_invert(1)]" />
          </a>
          <p className="mt-6 font-serif text-[22px] font-semibold leading-snug text-paper md:text-[26px]">You wrote the book.<br />We help with what comes next.</p>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/80">A simple author home that grows with you through every chapter of your author journey (ARC).</p>
          <SocialLinks className="mt-6 gap-2" />
        </div>
        <nav aria-label="Explore" className="md:col-span-3">
          <h3 className="font-serif text-[18px] font-semibold text-paper">Explore</h3>
          <ul className="mt-4 space-y-2">{explore.map(([t, h]) => <li key={t}><a href={h} className={link}>{t}</a></li>)}</ul>
        </nav>
        <div className="md:col-span-3">
          <h3 className="font-serif text-[16px] font-semibold text-paper">AuthorsARC</h3>
          <ul className="mt-4 space-y-2">{company.map(([t, h]) => <li key={t}><a href={h} className={link}>{t}</a></li>)}</ul>
          <h3 className="mt-6 font-serif text-[18px] font-semibold text-paper">Contact</h3>
          <a href="mailto:plottwist@authorsarc.com" className={link + ' mt-2 inline-block'}>plottwist@authorsarc.com</a>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-col justify-between gap-3 border-t border-white/30 pt-6 text-[13px] text-white/80 sm:flex-row">
        <p>© 2026 AuthorsARC. All rights reserved.</p>
        <p><a href="#" className="hover:text-white">Terms of Service</a> | <a href="/privacy-policy" className="hover:text-white">Privacy Policy</a></p>
      </div>
    </footer>
  )
}
