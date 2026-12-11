import { GsFooter, SiteHeader } from '@/components/getstarted/Chrome'
import { AriaFrame, AriaSays, Body, CtaButton, Eyebrow, Hl, Lead, PageHero, TextLink, Title } from '@/components/home/Brand'
import useReveal from '@/hooks/useReveal'
import { cn } from '@/lib/utils'

/* Story, wording and illustrations from authorsarc.com/our-story (the client's own page). */
const SAND = 'bg-[#F2EADD]'
const PATH = ['Website', 'Readers', 'Email', 'More Books', 'Publishing Help', 'Marketing Help', 'Whatever Comes Next']

function Chapter({ eyebrow, title, image, alt, caption, flip, tone, children }) {
  return (
    <section className={cn('px-5 py-20 md:py-28', tone)}>
      <div className="mx-auto grid max-w-6xl items-start gap-12 md:grid-cols-[.85fr_1.15fr] md:gap-16">
        <div className={cn('md:sticky md:top-28', flip && 'md:order-2')}>
          <AriaFrame src={image} alt={alt} caption={caption} className="mx-auto w-full max-w-[440px]" />
        </div>
        <div className={flip ? 'reveal-l' : 'reveal-r'}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <Title className="mt-2">{title}</Title>
          <div className="mt-6 space-y-4">{children}</div>
        </div>
      </div>
    </section>
  )
}

const List = ({ items }) => (
  <ul className="flex flex-wrap gap-2 py-1">
    {items.map((t) => <li key={t} className="rounded-full border border-black/15 bg-white/60 px-3.5 py-1 text-[15px] text-ink md:text-[16px]">{t}</li>)}
  </ul>
)

export default function OurStory() {
  useReveal()
  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <SiteHeader />

      <PageHero eyebrow="Our story" title={<>You wrote the book. We help with <Hl>what comes next.</Hl></>}>
        <Body className="mx-auto mt-5 max-w-2xl">Meet the author who kept asking “why does this have to be this hard?”, and the guide who knows exactly what it feels like on the other side of Publish.</Body>
      </PageHero>

      <Chapter eyebrow="The author" title={<>Meet <Hl>Paul.</Hl></>} image="/aria/paul.webp" alt="Paul, author and founder of AuthorsARC" caption="This is Paul. His original career plan was rock star. Fortunately for the music industry, that didn’t work out.">
        <Body>Paul grew up in East Tennessee and picked up a guitar around age 12. For the next fourteen years or so, the plan was pretty straightforward: <span className="font-semibold text-ink">become a rock star.</span> There was just one small problem. According to Paul, he eventually realized he wasn’t nearly as good at guitar as the plan required.</Body>
        <Body>So sometime around age 26, he traded guitar amps for computer networks. That turned into nearly four decades in networking and technology, including decades as a network engineer, technical trainer, course developer, and problem solver for a Fortune 100 technology company.</Body>
        <Body>Somewhere along the way, Paul developed a habit. He notices things that are harder than they should be. Then he asks:</Body>
        <Lead className="font-serif italic">“Why does this have to be this hard?”</Lead>
        <Body>Eventually, Paul became an author too. He wrote and published books including <em>Living the Zero Life</em>, <em>Wanderlust Diaries</em>, and <em>Where-D The Money Go</em>, helped other authors bring their own books into the world, and built NextWave AI Agency.</Body>
        <Body>Then publishing handed him another problem. After the writing, editing, formatting, cover design and publishing, he discovered something every author eventually learns: <span className="font-semibold text-ink">publishing the book does not finish the job.</span> Suddenly the author is expected to understand:</Body>
        <List items={['websites', 'Amazon', 'reviews', 'email', 'social media', 'marketing', 'sales', 'advertising']} />
        <Lead>The book was finished. The author journey wasn’t.</Lead>
        <AriaSays>Forty years of networking apparently prepared him for his true calling: arguing with book formatting and author websites.</AriaSays>
      </Chapter>

      <Chapter flip tone={SAND} eyebrow="The guide" title={<>And then there was <Hl>Aria.</Hl></>} image="/aria/aria-guide.webp" alt="Aria, the fictional AuthorsARC guide" caption="Aria is AuthorsARC’s fictional guide. Her author problems, unfortunately, are very real.">
        <Body>AuthorsARC needed a guide. Someone who understood writers. Someone who could make complicated things feel simple. Someone patient enough for publishing and sarcastic enough to survive it.</Body>
        <Body>Curly hair. Coral-red glasses. A pencil shoved through her bun. A love of books. Enough technology knowledge to be useful, and enough sarcasm to keep everyone honest.</Body>
        <AriaSays>I’m just the only woman in his life who lives in the Media Library.</AriaSays>
        <Body>But Aria is more than a mascot. She represents the author AuthorsARC was built for. She wrote the book. She edited it until commas became personal enemies. She published it. She celebrated. Then she waited for readers to magically appear. <span className="font-semibold text-ink">They did not.</span></Body>
        <Body>Suddenly she was expected to become:</Body>
        <List items={['a web designer', 'a marketer', 'an email strategist', 'a social media manager', 'an advertising expert', 'a salesperson', 'a part-time wizard']} />
        <Lead><span className="font-serif">“I wrote a book!”</span> became <span className="font-serif text-rust">“Wait... now what?”</span></Lead>
        <Body>Overwhelmed author → confident author with a foundation and a path forward. That is Aria’s ARC, and it is the same ARC AuthorsARC wants for every author who comes through the door.</Body>
        <AriaSays>Trust me. If I had known publishing came with this many side quests, I would’ve packed snacks.</AriaSays>
      </Chapter>

      <Chapter eyebrow="The ARC" title={<>That’s where AuthorsARC <Hl>began.</Hl></>} image="/aria/arc.webp" alt="Paul and Aria, the technology and the story behind AuthorsARC" caption="Paul brought the technology. You bring the story. I mostly keep everyone from making this more complicated than it needs to be.">
        <Body>Paul had spent decades taking complicated technology and making it easier for people to understand and use. Aria represented the author standing on the other side of Publish, wondering what in the world just happened. Somewhere between those two stories, AuthorsARC started to make sense.</Body>
        <Lead>Authors should not have to learn an entirely new profession just to give their books a chance to be discovered.</Lead>
        <p className="font-serif text-[24px] font-semibold leading-snug text-ink md:text-[30px]">Publishing makes your book available.<br /><Hl>AuthorsARC helps make you discoverable.</Hl></p>
        <Body>The first step is simple: give the author a professional home online. Not another technology project. Not a blank website staring back at them waiting to be designed. A real author home where their books, story, readers, and future can begin to come together.</Body>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 py-2 font-serif text-[16px] font-semibold text-ink md:text-[18px]">
          {PATH.map((t, i) => <li key={t} className="flex items-center gap-2">{i > 0 && <span className="text-rust">→</span>}<span className={cn('rounded-full px-3 py-1', i === 0 ? 'bg-rust text-white' : 'bg-white/70')}>{t}</span></li>)}
        </ol>
        <Body>That is why we call the first package the <span className="font-semibold text-ink">AuthorsARC Foundation</span>. The website is not supposed to be the whole journey. It is the foundation underneath it. Add what you need. Skip what you do not.</Body>
        <Lead>Start with strong roots. Grow from there.</Lead>
      </Chapter>

      <section className={cn(SAND, 'px-5 py-20 md:py-24')}>
        <div className="reveal mx-auto max-w-3xl text-center">
          <Eyebrow>And we’re just getting started</Eyebrow>
          <Body className="mt-4">AuthorsARC will keep growing alongside the authors who use it. New tools. New services. More ways to help authors publish, connect with readers, market their work, and build whatever comes next in their own ARC. But the idea underneath all of it stays the same:</Body>
          <h2 className="mt-6 font-serif text-[34px] font-bold leading-tight text-black md:text-[48px]">Make the next part <Hl>easier.</Hl></h2>
          <AriaSays className="mt-6">And if we can do that without making you learn six new software platforms, I’m calling it a win.</AriaSays>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CtaButton />
            <TextLink to="/how-it-works">See How It Works →</TextLink>
          </div>
        </div>
      </section>

      <GsFooter />
    </div>
  )
}
