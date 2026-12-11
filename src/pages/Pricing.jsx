import { GsFooter, SiteHeader } from '@/components/getstarted/Chrome'
import { Body, Eyebrow, Hl, PageHero, TextLink, Title } from '@/components/home/Brand'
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
        <div className="mt-8"><TextLink href="#pricing">View Plans ↓</TextLink></div>
      </PageHero>

      <div className="-mt-10 md:-mt-16"><FoundationPricing more={false} /></div>

      <section className="bg-[#F2EADD] px-5 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mx-auto max-w-2xl text-center">
            <Eyebrow>The AuthorsARC menu</Eyebrow>
            <Title className="mt-2">Add a little more when you’re <Hl>ready.</Hl></Title>
            <Body className="mt-4">No giant package upgrade. Pick what you need, skip what you don’t.</Body>
            <p className="mt-3 font-serif text-[20px] font-semibold italic text-ink md:text-[24px]">Build your ARC à la carte.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MENU.map(([title, text, soon], i) => (
              <div key={title} className="reveal rounded-[32px] border-2 border-black bg-paper p-7 shadow-[8px_9px_14px_0_rgba(112,112,112,.55)]" style={{ '--d': `${(i % 3) * 0.07}s` }}>
                <p className={cn('text-[13px] font-bold uppercase tracking-[2.5px]', soon ? 'text-[#B98A1E]' : 'text-rust')}>{soon ? 'Coming soon' : 'Available as an add-on'}</p>
                <h3 className="mt-3 font-serif text-[26px] font-semibold leading-tight text-ink">{title}</h3>
                <Body className="mt-2 md:text-[18px]">{text}</Body>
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
