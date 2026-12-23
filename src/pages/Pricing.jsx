import { GsFooter, SiteHeader } from '@/components/getstarted/Chrome'
import { ArrowDown } from 'lucide-react'
import { Body, Eyebrow, GhostButton, Hl, PageHero, Title } from '@/components/home/Brand'
import { AriaFaq, ClosingCta, FoundationPricing } from '@/components/home/Sections'
import useReveal from '@/hooks/useReveal'
import { cn } from '@/lib/utils'

/* Wording from authorsarc.com/pricing (the client's own page). */
const MENU = [
  ['Custom domain', 'Use your own professional web address.'],
  ['Additional books', 'Grow your site as your catalog grows.'],
  ['Email campaigns', 'Stay connected with the readers you collect.'],
  ['Publishing help', 'Get help getting your next book ready for the world.'],
  ['Marketing support', 'When you’re ready to help more readers find you.'],
  ['More AuthorsARC tools', 'New tools and services will be added as AuthorsARC grows.', true],
]

export default function Pricing() {
  useReveal()
  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <SiteHeader />

      <PageHero eyebrow="Simple pricing" title={<>Start with the Foundation. <Hl>Grow when you’re ready.</Hl></>}>
        <Body className="mx-auto mt-5 max-w-2xl">Everything you need to create your professional author home, with simple add-ons when your journey needs a little more.</Body>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
          <a href="#pricing" className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-7 pr-2 font-serif text-[16px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(25,26,34,.7)] transition hover:-translate-y-0.5 hover:bg-black">
            View plans
            <span className="grid size-10 place-items-center rounded-full bg-rust transition group-hover:translate-y-0.5"><ArrowDown className="size-5" strokeWidth={2.5} /></span>
          </a>
          <GhostButton to="/get-started">Build My Author Site</GhostButton>
        </div>
        <p className="mt-4 text-[14px] text-[#6D7078]">From $9.97 / month · No setup fee · Cancel anytime</p>
      </PageHero>

      <FoundationPricing more={false} />

      <section className="bg-[#F2EADD] px-5 py-14 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mx-auto max-w-2xl text-center">
            <Eyebrow>The AuthorsARC menu</Eyebrow>
            <Title className="mt-2">Add a little more when you’re <Hl>ready.</Hl></Title>
            <Body className="mt-3 sm:mt-4">No giant package upgrade. Pick what you need, skip what you don’t.</Body>
            <p className="mt-2 font-serif text-[18px] font-semibold italic text-ink sm:mt-3 sm:text-[20px] md:text-[24px]">Build your ARC à la carte.</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-3">
            {MENU.map(([title, text, soon], i) => (
              <div key={title} className="reveal group rounded-[20px] border border-black/10 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-rust/40 hover:shadow-[0_24px_50px_-28px_rgba(240,91,69,.45)] sm:rounded-[28px] sm:p-7" style={{ '--d': `${(i % 3) * 0.07}s` }}>
                <p className={cn('inline-block rounded-full px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[1.5px] sm:px-3 sm:py-1 sm:text-[11px] sm:tracking-[2px]', soon ? 'bg-gold/25 text-[#8A6410]' : 'bg-rust/10 text-rust')}>{soon ? 'Coming soon' : 'Add-on'}</p>
                <h3 className="mt-2 font-serif text-[17px] font-semibold leading-tight text-ink sm:mt-3 sm:text-[26px]">{title}</h3>
                <Body className="mt-1 text-[13.5px] leading-snug sm:mt-2 sm:text-[18px]">{text}</Body>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AriaFaq />
      <ClosingCta note="Start simple. Add more only when you need it." />
      <GsFooter />
    </div>
  )
}
