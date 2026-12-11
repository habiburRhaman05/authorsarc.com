import { Plus } from 'lucide-react'
import { GsFooter, SiteHeader } from '@/components/getstarted/Chrome'
import { TemplateSlider } from '@/components/Templates'
import { AriaFrame, AriaSays, Body, CtaButton, Eyebrow, Hl, PageHero, TextLink, Title } from '@/components/home/Brand'
import { ClosingCta } from '@/components/home/Sections'
import useReveal from '@/hooks/useReveal'
import { cn } from '@/lib/utils'

/* Copy and Aria scenes from authorsarc.com/how-it-works (the client's own page). */
const CHAPTERS = [
  ['Tell us', 'Tell us about you and your book.', 'Share the things you already have: your book title, cover, Amazon link or ISBN, author bio, and a little about you and your work.', 'See? You already did most of the homework.'],
  ['Choose', 'Choose the look that feels like you.', 'Pick from our professionally designed author styles. You choose the direction. We take care of the website-building part.', 'This one says mysterious novelist. This one says I own bookmarks.'],
  ['We build', 'We build your author home.', 'AuthorsARC combines the information you provide with your book details and turns it into a professional author website designed around you and your books.', 'You write books. I’ll wrestle with the website.'],
  ['Go live', 'Review it and go live.', 'Give everything a final read-through, make sure it feels right, and when you’re happy, your author home is ready for readers. If you choose a custom domain, it can be connected here as well.', 'One last proofread. Authors love those, right?'],
  ['Grow', 'Grow your ARC.', 'Your website is the beginning. Start building your reader list and add more tools, books, and services whenever your author journey needs them.', 'Strong roots. Then we grow.'],
]

const GROW = [
  ['Additional books', 'Grow your site as your catalog grows.'],
  ['Email campaigns', 'Stay connected with the readers you collect.'],
  ['Custom domain', 'Give your author home its own professional address.'],
  ['Publishing help', 'Get help getting your next book ready for the world.'],
  ['Marketing support', 'Get help bringing more readers to your books and website.'],
]

export default function HowItWorks() {
  useReveal()
  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <SiteHeader />

      <PageHero eyebrow="How it works" title={<>From your book to your author home in <Hl>five chapters.</Hl></>}>
        <Body className="mx-auto mt-5 max-w-2xl">You already did the hard part. You wrote the book. Here’s what happens next.</Body>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <CtaButton />
          <TextLink href="#journey">See the Journey ↓</TextLink>
        </div>
      </PageHero>

      <section id="journey" className="scroll-mt-24 bg-paper px-5 pb-20 md:pb-28">
        <p className="reveal mx-auto max-w-2xl text-center font-serif text-[22px] font-semibold leading-snug text-ink md:text-[28px]">What actually happens after you decide to build your author site: five short chapters.</p>
        <div className="mx-auto mt-16 max-w-6xl space-y-20 md:space-y-28">
          {CHAPTERS.map(([label, title, text, quote], i) => (
            <article key={label} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <AriaFrame src={`/aria/hiw-${i + 1}.webp`} alt={`Aria, chapter ${i + 1}: ${title}`} className={cn('mx-auto w-full max-w-[460px]', i % 2 === 1 && 'md:order-2')} bare />
              <div className={i % 2 === 1 ? 'reveal-l' : 'reveal-r'}>
                <p className="font-serif text-[64px] font-bold leading-none text-rust/25 md:text-[84px]">0{i + 1}</p>
                <Eyebrow className="mt-2">0{i + 1} - {label}</Eyebrow>
                <h2 className="mt-2 font-serif text-[30px] font-semibold leading-tight text-ink md:text-[42px]">{title}</h2>
                <Body className="mt-4">{text}</Body>
                <AriaSays className="mt-6">{quote}</AriaSays>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#F2EADD] px-5 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mx-auto max-w-2xl text-center">
            <Eyebrow>Chapter two, up close</Eyebrow>
            <Title className="mt-2">Choose the look that feels like <Hl>you.</Hl></Title>
          </div>
          <div className="mt-12"><TemplateSlider /></div>
        </div>
      </section>

      <section className="bg-paper px-5 py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="reveal-l">
            <Eyebrow>Grow from here</Eyebrow>
            <Title className="mt-2">Your website is just the <Hl>beginning.</Hl></Title>
            <Body className="mt-4">Start with your AuthorsARC Foundation, then add the pieces that make sense for your author journey.</Body>
            <ul className="mt-7 space-y-4">
              {GROW.map(([t, d]) => (
                <li key={t} className="flex gap-3">
                  <Plus className="mt-1.5 size-5 shrink-0 text-rust" strokeWidth={3} />
                  <p className="text-[18px] md:text-[20px]"><span className="font-semibold text-ink">{t}.</span> <span className="text-[#6D7078]">{d}</span></p>
                </li>
              ))}
            </ul>
            <p className="mt-8 font-serif text-[24px] font-semibold text-ink md:text-[30px]">Add what you need. Skip what you don’t.</p>
            <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <CtaButton />
              <TextLink to="/pricing">See Pricing →</TextLink>
            </div>
          </div>
          <AriaFrame src="/aria/grow.webp" alt="A young tree growing from the AuthorsARC foundation" className="mx-auto w-full max-w-[440px]" />
        </div>
      </section>

      <ClosingCta note="No coding. No blank canvas. No second career in web design." />
      <GsFooter />
    </div>
  )
}
