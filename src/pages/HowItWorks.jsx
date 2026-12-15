import { ArrowDown, Plus } from 'lucide-react'
import { GsFooter, SiteHeader } from '@/components/getstarted/Chrome'
import { TemplateSlider } from '@/components/Templates'
import { AriaFrame, Body, CtaButton, Eyebrow, Hl, PageHero, TextLink, Title } from '@/components/home/Brand'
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

      <PageHero eyebrow="How it works" title={<>From your book to your<br className="hidden md:block" /> author home in<br className="hidden md:block" /> <Hl>five chapters.</Hl></>}>
        <Body className="mx-auto mt-5 max-w-2xl">You already did the hard part. You wrote the book. Here’s what happens next.</Body>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
          <CtaButton />
          <a href="#journey" className="group inline-flex items-center gap-3 rounded-full border border-ink/20 bg-white py-2 pl-6 pr-2 font-serif text-[16px] font-semibold text-ink transition hover:-translate-y-0.5">See the journey<span className="grid size-9 place-items-center rounded-full bg-ink text-white transition group-hover:translate-y-0.5"><ArrowDown className="size-4" strokeWidth={2.5} /></span></a>
        </div>
        <ol className="mx-auto mt-7 flex max-w-3xl flex-wrap items-center justify-center gap-1.5 sm:mt-10 sm:gap-2">
          {CHAPTERS.map(([label], i) => (
            <li key={label} className="flex items-center gap-2">
              <a href={`#chapter-${i + 1}`} className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white py-1 pl-1.5 pr-3 text-[13px] font-semibold text-ink transition hover:border-rust/50 sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[14px]"><span className="grid size-5 place-items-center rounded-full bg-rust text-[11px] text-white">{i + 1}</span>{label}</a>
              {i < CHAPTERS.length - 1 && <span aria-hidden className="hidden text-ink/30 sm:inline">→</span>}
            </li>
          ))}
        </ol>
      </PageHero>

      <section id="journey" className="relative scroll-mt-24 overflow-hidden bg-paper px-5 pb-14 md:pb-28">
        <div className="reveal mx-auto max-w-2xl text-center">
          <Eyebrow>The journey</Eyebrow>
          <p className="mt-2 font-serif text-[20px] font-semibold leading-snug text-ink sm:text-[24px] md:text-[32px]">What actually happens after you decide to build your author site: <Hl>five short chapters.</Hl></p>
        </div>

        <div className="relative mx-auto mt-10 max-w-6xl md:mt-16">
          {/* the thread that ties the chapters together */}
          <div aria-hidden className="absolute bottom-0 left-[17px] top-2 w-[3px] rounded-full bg-gradient-to-b from-rust via-gold to-rust/20 sm:left-[22px] md:left-1/2 md:-translate-x-1/2" />
          <div className="space-y-12 md:space-y-24">
            {CHAPTERS.map(([label, title, text, quote], i) => (
              <article key={label} id={`chapter-${i + 1}`} className="relative grid scroll-mt-28 items-center gap-4 pl-11 sm:gap-6 sm:pl-14 md:grid-cols-2 md:gap-20 md:pl-0">
                <span className="absolute left-0 top-1 z-10 grid size-[37px] place-items-center rounded-full border-[3px] border-paper bg-rust font-serif text-[16px] font-bold text-white shadow-[0_8px_20px_-6px_rgba(240,91,69,.7)] sm:size-[46px] sm:text-[20px] md:left-1/2 md:top-1/2 md:size-14 md:-translate-x-1/2 md:-translate-y-1/2 md:text-[24px]">{i + 1}</span>
                <div className={cn('relative mx-auto w-full max-w-[230px] sm:max-w-[420px]', i % 2 === 1 && 'md:order-2')}>
                  <div aria-hidden className={cn('absolute -inset-2 -z-0 rounded-[32px] opacity-70 sm:-inset-3 sm:rounded-[40px]', i % 2 ? 'bg-gold/20' : 'bg-rust/10', i % 2 ? 'rotate-2' : '-rotate-2')} />
                  <AriaFrame src={`/aria/hiw-${i + 1}.webp`} alt={`Aria, chapter ${i + 1}: ${title}`} className="relative" bare />
                </div>
                <div className={cn('rounded-[22px] border border-black/10 bg-white p-5 shadow-[0_30px_70px_-45px_rgba(25,26,34,.5)] sm:rounded-[28px] sm:p-6 md:p-8', i % 2 === 1 ? 'reveal-l' : 'reveal-r')}>
                  <span className="inline-block rounded-full bg-rust/10 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[1.5px] text-rust sm:px-3 sm:py-1 sm:text-[12px] sm:tracking-[2px]">Chapter {i + 1} · {label}</span>
                  <h2 className="mt-2 font-serif text-[22px] font-semibold leading-tight text-ink sm:mt-3 sm:text-[28px] md:text-[36px]">{title}</h2>
                  <Body className="mt-2 text-[15px] sm:mt-3 md:text-[18px]">{text}</Body>
                  <p className="mt-4 rounded-2xl border-l-4 border-rust bg-[#FFF3EA] px-3.5 py-2.5 font-serif text-[15px] font-semibold italic leading-snug text-rust sm:mt-5 sm:px-4 sm:py-3 sm:text-[17px] md:text-[19px]">“{quote}”</p>
                </div>
              </article>
            ))}
          </div>
          <div className="relative mt-10 flex justify-center md:mt-20">
            <span className="rounded-full bg-ink px-5 py-2.5 font-serif text-[15px] font-semibold text-white sm:px-6 sm:py-3 sm:text-[16px] md:text-[18px]">…and your author home is live.</span>
          </div>
        </div>
      </section>

      <section className="bg-[#F2EADD] px-5 py-14 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mx-auto max-w-2xl text-center">
            <Eyebrow>Chapter two, up close</Eyebrow>
            <Title className="mt-2">Choose the look that feels like <Hl>you.</Hl></Title>
          </div>
          <div className="mt-8 md:mt-12"><TemplateSlider /></div>
        </div>
      </section>

      <section className="bg-paper px-5 py-14 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="reveal max-w-2xl">
            <Eyebrow>Grow from here</Eyebrow>
            <Title className="mt-2">Your website is just the <Hl>beginning.</Hl></Title>
            <Body className="mt-4">Start with your AuthorsARC Foundation, then add the pieces that make sense for your author journey.</Body>
          </div>
          {/* the five cards and the picture share one row, so they are the same height */}
          <div className="mt-7 grid items-stretch gap-6 sm:mt-9 md:grid-cols-[1.2fr_.8fr] md:gap-8">
            <ul className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {GROW.map(([t, d], i) => (
                <li key={t} className={cn('rounded-2xl border border-black/10 bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-rust/40 sm:p-5', i === GROW.length - 1 && 'col-span-2')}>
                  <span className="grid size-7 place-items-center rounded-full bg-rust text-white sm:size-8"><Plus className="size-3.5 sm:size-4" strokeWidth={3} /></span>
                  <p className="mt-2 font-serif text-[16px] font-semibold leading-tight text-ink sm:mt-3 sm:text-[18px]">{t}</p>
                  <p className="mt-1 text-[13.5px] leading-snug text-[#6D7078] sm:text-[15px]">{d}</p>
                </li>
              ))}
            </ul>
            <AriaFrame src="/aria/grow.webp" alt="A young tree growing from the AuthorsARC foundation" className="mx-auto h-full w-full max-w-[260px] sm:max-w-[420px] md:max-w-none" imgClass="aspect-[4/5] md:aspect-auto md:h-full" />
          </div>
          <div className="reveal mt-8 text-center sm:mt-10 sm:text-left">
            <p className="font-serif text-[21px] font-semibold text-ink sm:text-[24px] md:text-[30px]">Add what you need. Skip what you don’t.</p>
            <div className="mt-5 flex flex-col items-center gap-4 sm:flex-row sm:items-center">
              <CtaButton />
              <TextLink to="/pricing">See Pricing →</TextLink>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta note="No coding. No blank canvas. No second career in web design." />
      <GsFooter />
    </div>
  )
}
