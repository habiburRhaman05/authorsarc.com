import { Children, useEffect, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { GsFooter, SiteHeader } from '@/components/getstarted/Chrome'
import { Body, CtaButton, Eyebrow, GhostButton, Hl, TextLink, Title } from '@/components/home/Brand'
import useReveal from '@/hooks/useReveal'
import { cn } from '@/lib/utils'

/* Story, wording and illustrations from authorsarc.com/our-story (the client's own page). */
const SAND = 'bg-[#F2EADD]'
const PATH = ['Website', 'Readers', 'Email', 'More Books', 'Publishing Help', 'Marketing Help', 'Whatever Comes Next']

/** Counts up to `to` once it scrolls into view. */
function CountUp({ to }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    let raf = 0
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(to); return undefined }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (t) => {
        const p = Math.min(1, (t - t0) / 1400)
        setN(Math.round(to * (1 - (1 - p) ** 3)))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); if (raf) cancelAnimationFrame(raf) }
  }, [to])
  return <span ref={ref}>{n}</span>
}

/** Headline that arrives word by word. */
const Words = ({ text, className, start = 0 }) => text.split(' ').map((w, i) => (
  <span key={i} className='fade-up inline-block' style={{ '--d': `${start + i * 0.07}s` }}><span className={className}>{w}</span>&nbsp;</span>
))

const STATS = [
  [4, 'decades', 'in networking and technology'],
  [3, 'books', 'written and published by Paul'],
  [14, 'years', 'of rock-star ambition (it didn’t work out)'],
]

function Hero() {
  const card = 'floaty absolute overflow-hidden rounded-[22px] border-2 border-black bg-white shadow-[0_24px_50px_-24px_rgba(25,26,34,.55)] md:rounded-[28px]'
  const tag = 'absolute bottom-2 left-2 rounded-full border-2 border-black bg-white px-2.5 py-0.5 font-serif text-[11px] font-bold italic text-ink md:bottom-3 md:left-3 md:text-[14px]'
  return (
    <section className="relative overflow-hidden bg-paper px-5 pb-12 pt-28 sm:pb-16 sm:pt-32 md:pb-24 md:pt-40">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-20 size-[480px] rounded-full bg-rust/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-10 size-[420px] rounded-full bg-gold/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl text-center">
        <Eyebrow className="fade-up">Our story</Eyebrow>
        <h1 className="mt-3 font-serif text-[31px] font-semibold leading-[1.1] tracking-[-0.5px] text-ink sm:text-[50px] md:text-[64px]">
          <Words text="You wrote the book." /><br />
          <span className="md:whitespace-nowrap"><Words text="We help with" start={0.35} /><Words text="what comes next." className="story-shine" start={0.6} /></span>
        </h1>
        <div className="fade-up" style={{ '--d': '1s' }}>
          <Body className="mx-auto mt-4 max-w-2xl sm:mt-6">Meet the author who kept asking “why does this have to be this hard?”, and the guide who knows exactly what it feels like on the other side of Publish.</Body>
        </div>
        <div className="fade-up mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8" style={{ '--d': '1.15s' }}>
          <a href="#story-timeline" className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-7 pr-2 font-serif text-[16px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(25,26,34,.7)] transition hover:-translate-y-0.5">
            Read the story
            <span className="story-pulse grid size-10 place-items-center rounded-full bg-rust"><ArrowDown className="size-5" strokeWidth={2.5} /></span>
          </a>
          <GhostButton to="/how-it-works">See How It Works →</GhostButton>
        </div>

        {/* Paul, the two of them, and Aria, floating */}
        <div className="fade-up relative mx-auto mt-10 h-[200px] w-full max-w-[880px] sm:h-[340px] md:h-[420px]" style={{ '--d': '.5s' }}>
          <div className={cn(card, 'left-[4%] top-8 w-[29%]')} style={{ '--r': '-6deg' }}>
            <img src="/aria/paul.webp" alt="Paul, author and founder of AuthorsARC" className="aspect-[3/4] w-full object-cover" />
            <span className={tag}>Paul</span>
          </div>
          <div className={cn(card, 'left-[35.5%] top-0 z-10 w-[29%]')} style={{ '--r': '0deg', animationDelay: '-2s' }}>
            <img src="/aria/arc.webp" alt="Paul and Aria together" className="aspect-[3/4] w-full object-cover" />
            <span className={tag}>Paul + Aria</span>
          </div>
          <div className={cn(card, 'right-[4%] top-8 w-[29%]')} style={{ '--r': '6deg', animationDelay: '-4s' }}>
            <img src="/aria/aria-guide.webp" alt="Aria, the AuthorsARC guide" className="aspect-[3/4] w-full object-cover" />
            <span className={tag}>Aria</span>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-8 grid max-w-4xl grid-cols-3 gap-2 sm:mt-14 sm:gap-4">
        {STATS.map(([n, unit, label], i) => (
          <div key={unit} className="reveal rounded-[18px] border border-black/10 bg-white px-2 py-3.5 text-center transition duration-300 hover:-translate-y-1 hover:border-rust/40 sm:rounded-[24px] sm:p-5" style={{ '--d': `${i * 0.1}s` }}>
            <p className="font-serif text-[30px] font-bold leading-none text-ink sm:text-[48px]"><CountUp to={n} /><span className="block text-[13px] font-semibold text-rust sm:ml-1.5 sm:inline sm:text-[18px]">{unit}</span></p>
            <p className="mt-1.5 text-[11.5px] leading-snug text-[#6D7078] sm:mt-2 sm:text-[14px]">{label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

const MARQUEE = ['You wrote the book', 'We help with what comes next', 'Start with strong roots', 'Grow from there', 'Make the next part easier']
function Ribbon() {
  const row = MARQUEE.concat(MARQUEE)
  return (
    <div aria-hidden className="overflow-hidden bg-ink py-3 sm:py-4">
      <div className="marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => <span key={`${k}-${i}`} className="flex items-center font-serif text-[16px] font-semibold italic text-white/90 sm:text-[20px] md:text-[24px]"><span className="px-4 sm:px-6">{t}</span><span className="text-gold">✦</span></span>)}
          </div>
        ))}
      </div>
    </div>
  )
}

const MILESTONES = [
  ['Age 12', 'A guitar', 'Paul picks one up. The plan: become a rock star.'],
  ['Age 26', 'Amps for networks', 'He trades guitar amps for computer networks.'],
  ['Four decades', 'Technology', 'Network engineer, trainer, course developer and problem solver.'],
  ['The author years', 'Books of his own', 'He writes and publishes books, and helps other authors do the same.'],
  ['The problem', 'Publishing isn’t the finish line', 'The book was done. The author journey wasn’t. Enter Aria.'],
  ['Today', 'AuthorsARC', 'A professional author home to start with, and room to grow.'],
]

/** "The story so far": six milestones on one line (stacked on phones). */
function Timeline() {
  return (
    <section id="story-timeline" className="scroll-mt-20 bg-white px-5 py-14 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal mx-auto max-w-2xl text-center">
          <Eyebrow>The story so far</Eyebrow>
          <Title className="mt-2">From a guitar to <Hl>an author home.</Hl></Title>
        </div>
        <ol className="relative mt-9 space-y-6 sm:mt-14 sm:space-y-9 lg:grid lg:grid-cols-6 lg:gap-5 lg:space-y-0">
          <span aria-hidden className="absolute bottom-2 left-[9px] top-2 w-[3px] rounded-full bg-gradient-to-b from-rust via-gold to-rust/30 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[9px] lg:h-[3px] lg:w-auto lg:bg-gradient-to-r" />
          {MILESTONES.map(([when, title, text], i) => (
            <li key={when} className="reveal relative pl-9 lg:pl-0 lg:pt-10" style={{ '--d': `${i * 0.1}s` }}>
              <span className={cn('absolute left-0 top-1 size-[21px] rounded-full border-[4px] border-white shadow-[0_0_0_2px_rgba(240,91,69,.5)] lg:top-0', i === MILESTONES.length - 1 ? 'story-pulse bg-rust' : 'bg-gold')} />
              <p className="text-[12px] font-bold uppercase tracking-[2px] text-rust">{when}</p>
              <p className="mt-1 font-serif text-[18px] font-semibold leading-tight text-ink sm:text-[20px]">{title}</p>
              <p className="mt-1 text-[14px] leading-snug text-[#6D7078] sm:mt-2 sm:text-[14.5px]">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** A story chapter: picture on one side (stays in view while you read), the text on a timeline rail on the other. */
function Chapter({ id, num, eyebrow, title, image, alt, caption, flip, tone, children }) {
  return (
    <section id={id} className={cn('relative scroll-mt-20 overflow-clip px-5 py-14 md:py-28', tone)}>
      <span aria-hidden className={cn('pointer-events-none absolute top-6 select-none font-serif text-[150px] font-bold leading-none text-rust/[0.07] sm:text-[200px] md:text-[320px]', flip ? 'left-4' : 'right-4')}>{num}</span>
      <div className="relative mx-auto grid max-w-6xl items-start gap-9 md:grid-cols-[.85fr_1.15fr] md:gap-16">
        <div className={cn('md:sticky md:top-24', flip && 'md:order-2')}>
          <figure className={cn(flip ? 'reveal-r' : 'reveal-l', 'relative mx-auto w-full max-w-[250px] sm:max-w-[400px]')}>
            <div aria-hidden className={cn('absolute -inset-2 rounded-[32px] opacity-80 sm:-inset-3 sm:rounded-[44px]', flip ? 'rotate-3 bg-gold/20' : '-rotate-3 bg-rust/10')} />
            <img src={image} alt={alt} loading="lazy" className="relative block aspect-[4/5] max-h-[62vh] w-full rounded-[26px] border-2 border-black object-cover object-top shadow-[0_30px_60px_-30px_rgba(25,26,34,.55)] sm:aspect-auto sm:rounded-[36px]" />
            {caption && <figcaption className="relative -mx-6 -mt-5 rounded-2xl border-2 border-black bg-white px-3 py-2.5 text-center font-serif text-[13px] font-bold leading-snug text-ink shadow-[4px_5px_0_0_rgba(0,0,0,.1)] sm:mx-0 sm:-mt-6 sm:ml-4 sm:mr-2 sm:px-4 sm:py-3 sm:text-[14px] md:ml-6 md:text-[16px]">{caption}</figcaption>}
          </figure>
        </div>
        <div>
          <div className="reveal">
            <span className="inline-block rounded-full bg-rust/10 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[1.5px] text-rust sm:px-3 sm:py-1 sm:text-[12px] sm:tracking-[2px]">Chapter {num} · {eyebrow}</span>
            <Title className="mt-2 sm:mt-3">{title}</Title>
          </div>
          {/* the timeline rail: every block of the story gets its own marker */}
          <div className="relative mt-6 space-y-5 pl-6 sm:mt-8 sm:space-y-6 sm:pl-7 md:pl-9">
            <span aria-hidden className="absolute bottom-2 left-0 top-2 w-[3px] rounded-full bg-gradient-to-b from-rust via-gold to-rust/20" />
            {Children.toArray(children).map((child, i) => (
              <div key={i} className="reveal relative">
                <span aria-hidden className="absolute -left-[30px] top-[7px] size-[15px] rounded-full border-[3px] border-white bg-rust shadow-[0_0_0_2px_rgba(240,91,69,.35)] sm:-left-[35px] sm:top-[9px] md:-left-[43px]" />
                {child}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const Quote = ({ children }) => (
  <p className="rounded-2xl border-l-4 border-rust bg-[#FFF3EA] px-4 py-3 font-serif text-[16.5px] font-semibold italic leading-snug text-rust sm:px-5 sm:py-4 sm:text-[19px] md:text-[22px]">“{children}”</p>
)
const Big = ({ children, className }) => <p className={cn('font-serif text-[20px] font-semibold leading-snug text-ink sm:text-[24px] md:text-[30px]', className)}>{children}</p>

const List = ({ items }) => (
  <ul className="flex flex-wrap gap-1.5 py-1 sm:gap-2">
    {items.map((t, i) => <li key={t} className="reveal rounded-full border border-black/10 bg-white px-3 py-1 text-[13.5px] font-medium text-ink shadow-sm sm:px-4 sm:py-1.5 sm:text-[15px] md:text-[16px]" style={{ '--d': `${i * 0.06}s` }}>{t}</li>)}
  </ul>
)

function ArcPath() {
  return (
    <ol className="relative flex flex-wrap items-center gap-1.5 py-2 sm:gap-y-3 sm:py-3">
      {PATH.map((t, i) => (
        <li key={t} className="reveal flex items-center gap-1.5" style={{ '--d': `${i * 0.12}s` }}>
          {i > 0 && <span aria-hidden className="hidden h-[2px] w-4 rounded-full bg-gradient-to-r from-rust to-gold sm:block md:w-6" />}
          <span className={cn('rounded-full px-3 py-1 font-serif text-[14px] font-semibold sm:px-3.5 sm:py-1.5 sm:text-[15px] md:text-[17px]', i === 0 ? 'bg-rust text-white shadow-[0_8px_18px_-8px_rgba(240,91,69,.8)]' : i === PATH.length - 1 ? 'bg-ink text-white' : 'border border-black/10 bg-white text-ink')}>{t}</span>
        </li>
      ))}
    </ol>
  )
}

export default function OurStory() {
  useReveal()
  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <SiteHeader />
      <Hero />
      <Ribbon />
      <Timeline />

      <Chapter id="paul" num="1" eyebrow="The author" title={<>Meet <Hl>Paul.</Hl></>} image="/aria/paul.webp" alt="Paul, author and founder of AuthorsARC" caption="This is Paul. His original career plan was rock star. Fortunately for the music industry, that didn’t work out.">
        <Body>Paul grew up in East Tennessee and picked up a guitar around age 12. For the next fourteen years or so, the plan was pretty straightforward: <span className="font-semibold text-ink">become a rock star.</span> There was just one small problem. According to Paul, he eventually realized he wasn’t nearly as good at guitar as the plan required.</Body>
        <Body>So sometime around age 26, he traded guitar amps for computer networks. That turned into nearly four decades in networking and technology, including decades as a network engineer, technical trainer, course developer, and problem solver for a Fortune 100 technology company.</Body>
        <Body>Somewhere along the way, Paul developed a habit. He notices things that are harder than they should be. Then he asks:</Body>
        <Big className="italic text-rust">“Why does this have to be this hard?”</Big>
        <Body>Eventually, Paul became an author too. He wrote and published books including <em>Living the Zero Life</em>, <em>Wanderlust Diaries</em>, and <em>Where-D The Money Go</em>, helped other authors bring their own books into the world, and built NextWave AI Agency.</Body>
        <Body>Then publishing handed him another problem. After the writing, editing, formatting, cover design and publishing, he discovered something every author eventually learns: <span className="font-semibold text-ink">publishing the book does not finish the job.</span> Suddenly the author is expected to understand:</Body>
        <List items={['websites', 'Amazon', 'reviews', 'email', 'social media', 'marketing', 'sales', 'advertising']} />
        <Big>The book was finished. The author journey wasn’t.</Big>
        <Quote>Forty years of networking apparently prepared him for his true calling: arguing with book formatting and author websites.</Quote>
      </Chapter>

      <Chapter id="aria" num="2" flip tone={SAND} eyebrow="The guide" title={<>And then there was <Hl>Aria.</Hl></>} image="/aria/aria-guide.webp" alt="Aria, the fictional AuthorsARC guide" caption="Aria is AuthorsARC’s fictional guide. Her author problems, unfortunately, are very real.">
        <Body>AuthorsARC needed a guide. Someone who understood writers. Someone who could make complicated things feel simple. Someone patient enough for publishing and sarcastic enough to survive it.</Body>
        <Body>Curly hair. Coral-red glasses. A pencil shoved through her bun. A love of books. Enough technology knowledge to be useful, and enough sarcasm to keep everyone honest.</Body>
        <Quote>I’m just the only woman in his life who lives in the Media Library.</Quote>
        <Body>But Aria is more than a mascot. She represents the author AuthorsARC was built for. She wrote the book. She edited it until commas became personal enemies. She published it. She celebrated. Then she waited for readers to magically appear. <span className="font-semibold text-ink">They did not.</span></Body>
        <Body>Suddenly she was expected to become:</Body>
        <List items={['a web designer', 'a marketer', 'an email strategist', 'a social media manager', 'an advertising expert', 'a salesperson', 'a part-time wizard']} />
        <Big><span>“I wrote a book!”</span> became <span className="text-rust">“Wait... now what?”</span></Big>
        <Body>Overwhelmed author → confident author with a foundation and a path forward. That is Aria’s ARC, and it is the same ARC AuthorsARC wants for every author who comes through the door.</Body>
        <Quote>Trust me. If I had known publishing came with this many side quests, I would’ve packed snacks.</Quote>
      </Chapter>

      <Chapter id="arc" num="3" eyebrow="The ARC" title={<>That’s where AuthorsARC <Hl>began.</Hl></>} image="/aria/arc.webp" alt="Paul and Aria, the technology and the story behind AuthorsARC" caption="Paul brought the technology. You bring the story. I mostly keep everyone from making this more complicated than it needs to be.">
        <Body>Paul had spent decades taking complicated technology and making it easier for people to understand and use. Aria represented the author standing on the other side of Publish, wondering what in the world just happened. Somewhere between those two stories, AuthorsARC started to make sense.</Body>
        <Big>Authors should not have to learn an entirely new profession just to give their books a chance to be discovered.</Big>
        <p className="font-serif text-[19px] font-semibold leading-snug text-ink sm:text-[22px] md:text-[28px]">Publishing makes your book available.<br /><span className="story-shine">AuthorsARC helps make you discoverable.</span></p>
        <Body>The first step is simple: give the author a professional home online. Not another technology project. Not a blank website staring back at them waiting to be designed. A real author home where their books, story, readers, and future can begin to come together.</Body>
        <ArcPath />
        <Body>That is why we call the first package the <span className="font-semibold text-ink">AuthorsARC Foundation</span>. The website is not supposed to be the whole journey. It is the foundation underneath it. Add what you need. Skip what you do not.</Body>
        <Big>Start with strong roots. Grow from there.</Big>
      </Chapter>

      <section className="relative overflow-hidden bg-white px-5 py-14 text-center sm:py-24 md:py-32">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 size-[560px] -translate-x-1/2 rounded-full bg-rust/10 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-20 bottom-0 size-[360px] rounded-full bg-gold/20 blur-3xl" />
        <div className="reveal relative mx-auto max-w-3xl">
          <Eyebrow>And we’re just getting started</Eyebrow>
          <Body className="mt-5">AuthorsARC will keep growing alongside the authors who use it. New tools. New services. More ways to help authors publish, connect with readers, market their work, and build whatever comes next in their own ARC. But the idea underneath all of it stays the same:</Body>
          <h2 className="mt-5 font-serif text-[32px] font-bold leading-tight text-ink sm:mt-7 sm:text-[40px] md:text-[64px]">Make the next part <span className="story-shine">easier.</span></h2>
          <p className="mx-auto mt-5 max-w-xl rounded-2xl border-l-4 border-rust bg-[#FFF3EA] px-4 py-3 text-left font-serif text-[16.5px] font-semibold italic leading-snug text-rust sm:mt-6 sm:px-5 sm:py-4 sm:text-[19px] md:text-[22px]">“And if we can do that without making you learn six new software platforms, I’m calling it a win.”</p>
          <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:mt-10 sm:flex-row sm:gap-5">
            <CtaButton />
            <TextLink to="/how-it-works">See How It Works →</TextLink>
          </div>
        </div>
      </section>

      <GsFooter />
    </div>
  )
}
