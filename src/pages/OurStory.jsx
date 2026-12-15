import { Children, useEffect, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { GsFooter, SiteHeader } from '@/components/getstarted/Chrome'
import { Body, CtaButton, Eyebrow, GhostButton, Hl, TextLink, Title } from '@/components/home/Brand'
import useReveal from '@/hooks/useReveal'
import { cn } from '@/lib/utils'

/* Story, wording and illustrations from authorsarc.com/our-story (the client's own page). */
const SAND = 'bg-[#F2EADD]'
const PATH = ['Website', 'Readers', 'Email', 'More Books', 'Publishing Help', 'Marketing Help', 'Whatever Comes Next']

/** Thin coral bar across the top that fills as you read. */
function ReadingProgress() {
  const bar = useRef(null)
  useEffect(() => {
    let raf = 0
    const tick = () => {
      raf = 0
      const h = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    window.addEventListener('scroll', onScroll, { passive: true })
    tick()
    return () => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])
  return <div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-1"><div ref={bar} className="h-full origin-left scale-x-0 bg-gradient-to-r from-rust to-gold" /></div>
}

/** Counts up to `to` once it scrolls into view. */
function CountUp({ to }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    let raf = 0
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
  const card = 'floaty absolute overflow-hidden rounded-[26px] border-2 border-black bg-white shadow-[0_24px_50px_-24px_rgba(25,26,34,.55)]'
  return (
    <section className="relative overflow-hidden bg-paper px-5 pb-16 pt-32 md:pb-24 md:pt-40">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-20 size-[480px] rounded-full bg-rust/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-10 size-[420px] rounded-full bg-gold/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
        <div className="text-center lg:text-left">
          <Eyebrow className="fade-up">Our story</Eyebrow>
          <h1 className="mt-3 font-serif text-[42px] font-semibold leading-[1.08] tracking-[-0.5px] text-ink md:text-[66px]">
            <Words text="You wrote the book." /><br />
            <Words text="We help with" start={0.35} /><br />
            <Words text="what comes next." className="story-shine" start={0.6} />
          </h1>
          <div className="fade-up" style={{ '--d': '.9s' }}><Body className="mx-auto mt-6 max-w-xl lg:mx-0">Meet the author who kept asking “why does this have to be this hard?”, and the guide who knows exactly what it feels like on the other side of Publish.</Body></div>
          <div className="fade-up mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start" style={{ '--d': '1.05s' }}>
            <a href="#paul" className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-7 pr-2 font-serif text-[16px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(25,26,34,.7)] transition hover:-translate-y-0.5">
              Read the story
              <span className="story-pulse grid size-10 place-items-center rounded-full bg-rust"><ArrowDown className="size-5" strokeWidth={2.5} /></span>
            </a>
            <GhostButton to="/how-it-works">See How It Works →</GhostButton>
          </div>
        </div>

        {/* three floating portraits: Paul, Aria and the two of them together */}
        <div className="fade-up relative mx-auto h-[400px] w-full max-w-[460px] md:h-[500px]" style={{ '--d': '.3s' }}>
          <div className={cn(card, 'left-0 top-10 w-[56%]')} style={{ '--r': '-6deg' }}>
            <img src="/aria/paul.webp" alt="Paul, author and founder of AuthorsARC" className="aspect-[3/4] w-full object-cover" />
          </div>
          <div className={cn(card, 'right-0 top-0 w-[52%]')} style={{ '--r': '5deg', animationDelay: '-2s' }}>
            <img src="/aria/aria-guide.webp" alt="Aria, the AuthorsARC guide" className="aspect-[3/4] w-full object-cover" />
          </div>
          <div className={cn(card, 'bottom-0 left-[26%] w-[48%]')} style={{ '--r': '-2deg', animationDelay: '-4s' }}>
            <img src="/aria/arc.webp" alt="Paul and Aria together" className="aspect-[3/4] w-full object-cover" />
          </div>
          <span className="absolute -right-1 bottom-16 rotate-[4deg] rounded-2xl border-2 border-black bg-white px-3 py-1.5 font-serif text-[15px] font-bold italic text-ink shadow-[4px_5px_0_0_rgba(0,0,0,.12)]">Paul + Aria</span>
        </div>
      </div>

      <div className="relative mx-auto mt-16 grid max-w-4xl gap-4 sm:grid-cols-3">
        {STATS.map(([n, unit, label], i) => (
          <div key={unit} className="reveal rounded-[24px] border border-black/10 bg-white p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-rust/40" style={{ '--d': `${i * 0.1}s` }}>
            <p className="font-serif text-[48px] font-bold leading-none text-ink"><CountUp to={n} /><span className="ml-1.5 text-[18px] font-semibold text-rust">{unit}</span></p>
            <p className="mt-2 text-[14px] leading-snug text-[#6D7078]">{label}</p>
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
    <div aria-hidden className="overflow-hidden bg-ink py-4">
      <div className="marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => <span key={`${k}-${i}`} className="flex items-center font-serif text-[20px] font-semibold italic text-white/90 md:text-[24px]"><span className="px-6">{t}</span><span className="text-gold">✦</span></span>)}
          </div>
        ))}
      </div>
    </div>
  )
}

/** A story chapter: picture on one side (sticks while you read), words arriving one block at a time on the other. */
function Chapter({ id, num, eyebrow, title, image, alt, caption, flip, tone, children }) {
  return (
    <section id={id} className={cn('relative scroll-mt-20 overflow-hidden px-5 py-20 md:py-28', tone)}>
      <span aria-hidden className={cn('pointer-events-none absolute top-6 select-none font-serif text-[200px] font-bold leading-none text-rust/[0.07] md:text-[320px]', flip ? 'left-4' : 'right-4')}>{num}</span>
      <div className="relative mx-auto grid max-w-6xl items-start gap-12 md:grid-cols-[.85fr_1.15fr] md:gap-16">
        <div className={cn('md:sticky md:top-28', flip && 'md:order-2')}>
          <figure className={cn(flip ? 'reveal-r' : 'reveal-l', 'relative mx-auto w-full max-w-[420px]')}>
            <div aria-hidden className={cn('absolute -inset-3 rounded-[44px] opacity-80', flip ? 'rotate-3 bg-gold/20' : '-rotate-3 bg-rust/10')} />
            <img src={image} alt={alt} loading="lazy" className="relative block w-full rounded-[36px] border-2 border-black object-cover shadow-[0_30px_60px_-30px_rgba(25,26,34,.55)]" />
            {caption && <figcaption className="relative -mt-6 ml-4 mr-2 rounded-2xl border-2 border-black bg-white px-4 py-3 text-center font-serif text-[15px] font-bold leading-snug text-ink shadow-[4px_5px_0_0_rgba(0,0,0,.1)] md:ml-6 md:text-[17px]">{caption}</figcaption>}
          </figure>
        </div>
        <div>
          <div className="reveal">
            <span className="inline-block rounded-full bg-rust/10 px-3 py-1 text-[12px] font-bold uppercase tracking-[2px] text-rust">Chapter {num} · {eyebrow}</span>
            <Title className="mt-3">{title}</Title>
          </div>
          <div className="mt-7 space-y-5">
            {Children.toArray(children).map((child, i) => <div key={i} className="reveal" style={{ '--d': '.05s' }}>{child}</div>)}
          </div>
        </div>
      </div>
    </section>
  )
}

const Quote = ({ children }) => (
  <p className="rounded-2xl border-l-4 border-rust bg-[#FFF3EA] px-5 py-4 font-serif text-[19px] font-semibold italic leading-snug text-rust md:text-[22px]">“{children}”</p>
)
const Big = ({ children, className }) => <p className={cn('font-serif text-[24px] font-semibold leading-snug text-ink md:text-[30px]', className)}>{children}</p>

const List = ({ items }) => (
  <ul className="flex flex-wrap gap-2 py-1">
    {items.map((t, i) => <li key={t} className="reveal rounded-full border border-black/10 bg-white px-4 py-1.5 text-[15px] font-medium text-ink shadow-sm md:text-[16px]" style={{ '--d': `${i * 0.06}s` }}>{t}</li>)}
  </ul>
)

function ArcPath() {
  return (
    <ol className="relative flex flex-wrap items-center gap-x-1.5 gap-y-3 py-3">
      {PATH.map((t, i) => (
        <li key={t} className="reveal flex items-center gap-1.5" style={{ '--d': `${i * 0.12}s` }}>
          {i > 0 && <span aria-hidden className="h-[2px] w-4 rounded-full bg-gradient-to-r from-rust to-gold md:w-6" />}
          <span className={cn('rounded-full px-3.5 py-1.5 font-serif text-[15px] font-semibold md:text-[17px]', i === 0 ? 'bg-rust text-white shadow-[0_8px_18px_-8px_rgba(240,91,69,.8)]' : i === PATH.length - 1 ? 'bg-ink text-white' : 'border border-black/10 bg-white text-ink')}>{t}</span>
        </li>
      ))}
    </ol>
  )
}

export default function OurStory() {
  useReveal()
  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <ReadingProgress />
      <SiteHeader />
      <Hero />
      <Ribbon />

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
        <p className="font-serif text-[22px] font-semibold leading-snug text-ink md:text-[28px]">Publishing makes your book available.<br /><span className="story-shine">AuthorsARC helps make you discoverable.</span></p>
        <Body>The first step is simple: give the author a professional home online. Not another technology project. Not a blank website staring back at them waiting to be designed. A real author home where their books, story, readers, and future can begin to come together.</Body>
        <ArcPath />
        <Body>That is why we call the first package the <span className="font-semibold text-ink">AuthorsARC Foundation</span>. The website is not supposed to be the whole journey. It is the foundation underneath it. Add what you need. Skip what you do not.</Body>
        <Big>Start with strong roots. Grow from there.</Big>
      </Chapter>

      <section className="relative overflow-hidden bg-ink px-5 py-24 text-center md:py-32">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 size-[520px] -translate-x-1/2 rounded-full bg-rust/25 blur-3xl" />
        <div className="reveal relative mx-auto max-w-3xl">
          <Eyebrow className="text-gold">And we’re just getting started</Eyebrow>
          <p className="mt-5 text-[18px] leading-[1.6] text-white/75 md:text-[21px]">AuthorsARC will keep growing alongside the authors who use it. New tools. New services. More ways to help authors publish, connect with readers, market their work, and build whatever comes next in their own ARC. But the idea underneath all of it stays the same:</p>
          <h2 className="mt-7 font-serif text-[40px] font-bold leading-tight text-white md:text-[64px]">Make the next part <span className="story-shine">easier.</span></h2>
          <p className="mt-6 font-serif text-[19px] font-semibold italic text-gold md:text-[22px]">“And if we can do that without making you learn six new software platforms, I’m calling it a win.”</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <CtaButton />
            <TextLink to="/how-it-works" className="!text-white hover:!text-gold">See How It Works →</TextLink>
          </div>
        </div>
      </section>

      <GsFooter />
    </div>
  )
}
