import { ArrowRight, BookOpen, Feather, HeartHandshake, KeyRound, Quote, Scale, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GsFooter, SiteHeader } from '@/components/getstarted/Chrome'
import useReveal from '@/hooks/useReveal'

const FOUNDER_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAB557KYC421qUGuPBKn4fJ65p4SpUWjy1diN86POHzcwj2NB71EUUeLwTASXcIMIOtQG4jesDKobmWQy9nuryfgyroQXeOzEj8jiG0e3rc8dEwtAPzu2SBLVyTEZti9HhPDoNrZg3EJbAaAdnuBQpGEjm6ZmsiXrYLJPk7tSV00ymNg8GX72DXOZ2SYI0jeF_lHgRGUX9prabaGYSJJrE6MoxzbfEMBxxl2b46uz4'

const CHAPTERS = [
  {
    no: 'Chapter one',
    title: 'The wall every author hits',
    text: 'You pour years into a manuscript. Then, the moment you publish, the industry expects you to become a web developer, an email marketer and a DNS expert overnight. Paul watched author after author lose months to it.',
  },
  {
    no: 'Chapter two',
    title: 'Removing the tech tax',
    text: 'Instead of another web agency or another blank-canvas builder, Paul set out to build something made only for authors: a website built around your book, with the buy buttons, bio and reader signup already in place.',
  },
  {
    no: 'Chapter three',
    title: 'A home that grows with you',
    text: 'Today AuthorsARC gives every author a bookstore-grade website with reader capture from day one, for less than a paperback a month. It grows with you through every chapter of your author journey: your ARC.',
  },
]

const VALUES = [
  [Feather, 'Authors first', 'Every decision starts with one question: does this give a writer more time to write?'],
  [Sparkles, 'Simple over clever', 'No plugins, no code and no settings you’ll never use. Just what readers need to find and buy your book.'],
  [KeyRound, 'You own your readers', 'Your reader list is yours. Export it any time and take it wherever you go.'],
  [Scale, 'Fair, honest pricing', 'One clear plan, no setup fee, and you keep 100% of your royalties.'],
]

const STATS = [
  ['10,000+', 'Authors on AuthorsARC'],
  ['5', 'Editorial website styles'],
  ['99.9%', 'Uptime, hosting included'],
  ['$9.97', 'Per month, all-in'],
]

export default function OurStory() {
  useReveal()
  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-foreground">
      <SiteHeader />

      {/* hero */}
      <section className="relative px-6 pb-20 pt-36 text-center md:pt-44">
        <div className="pointer-events-none absolute -left-32 -top-40 size-[520px] rounded-full bg-rust/15 blur-[120px]" />
        <div className="pointer-events-none absolute -right-24 top-20 size-[420px] rounded-full bg-forest/10 blur-[120px]" />
        <div className="relative mx-auto max-w-3xl">
          <span className="reveal inline-flex items-center gap-2 rounded-full border border-sand bg-white px-3.5 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm"><BookOpen className="size-3.5 text-primary" />Our story</span>
          <h1 className="reveal mt-5 font-serif text-[40px] leading-[1.08] tracking-tight md:text-6xl" style={{ '--d': '.05s' }}>Built by an author,<br /><span className="text-primary">for authors.</span></h1>
          <p className="reveal mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground" style={{ '--d': '.1s' }}>AuthorsARC started with a simple frustration: great books were going unnoticed because their authors were stuck fighting technology.</p>
        </div>
      </section>

      {/* founder */}
      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-12 md:gap-14">
          <div className="reveal-l md:col-span-5">
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold/50 to-rust/30 blur-xl" />
              <img src={FOUNDER_IMG} alt="Paul Stryer, author and founder of AuthorsARC" className="relative aspect-[4/5] w-full rounded-[2rem] border border-sand object-cover shadow-xl" />
              <div className="absolute -bottom-5 left-6 right-6 rounded-2xl border border-sand bg-white/95 px-5 py-4 shadow-xl backdrop-blur">
                <p className="font-serif text-lg leading-tight">Paul Stryer</p>
                <p className="text-xs text-muted-foreground">Author &amp; Founder of AuthorsARC</p>
              </div>
            </div>
          </div>
          <div className="reveal-r md:col-span-7">
            <Quote className="size-10 text-primary/30" />
            <blockquote className="mt-3 font-serif text-3xl leading-tight tracking-tight md:text-4xl">I didn’t set out to build another web agency. I wanted to eliminate the <span className="text-primary">tech tax</span> on writers.</blockquote>
            <p className="mt-6 leading-relaxed text-muted-foreground">I’m Paul, and I’m an author too. After decades in technology, I watched fellow authors hit the same wall: you pour years into your manuscript, but the second you publish, you’re expected to be a full-stack engineer, email marketer and DNS wizard.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">AuthorsARC gives every author a stunning, bookstore-grade website with reader capture from day one — for less than a paperback a month.</p>
          </div>
        </div>
      </section>

      {/* chapters */}
      <section className="bg-sand/50 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="reveal mx-auto max-w-2xl text-center">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[.2em] text-primary">How we got here</span>
            <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">Every story has an arc</h2>
          </div>
          <ol className="relative mt-14 space-y-6 before:absolute before:bottom-6 before:left-[19px] before:top-6 before:w-px before:bg-gradient-to-b before:from-primary/50 before:via-primary/30 before:to-transparent md:before:left-1/2">
            {CHAPTERS.map((c, i) => (
              <li key={c.no} className={`reveal relative pl-14 md:grid md:grid-cols-2 md:gap-14 md:pl-0 ${i % 2 ? '' : 'md:[&>div]:col-start-1'}`} style={{ '--d': `${i * 0.08}s` }}>
                <span className="absolute left-0 top-6 grid size-10 place-items-center rounded-full bg-primary text-sm font-bold text-white shadow-lg shadow-primary/30 md:left-1/2 md:-translate-x-1/2">{i + 1}</span>
                <div className={`rounded-3xl border border-sand bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${i % 2 ? 'md:col-start-2' : ''}`}>
                  <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-primary">{c.no}</p>
                  <h3 className="mt-2 font-serif text-2xl">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* values */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mx-auto max-w-2xl text-center">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[.2em] text-primary">What we believe</span>
            <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">The principles behind every page</h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(([Icon, t, d], i) => (
              <div key={t} className="reveal rounded-3xl border border-sand bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ '--d': `${i * 0.07}s` }}>
                <span className="grid size-12 place-items-center rounded-2xl bg-ink text-white"><Icon className="size-5" /></span>
                <h3 className="mt-5 font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* numbers */}
      <section className="bg-ink px-6 py-20 text-white">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {STATS.map(([n, l], i) => (
            <div key={l} className="reveal" style={{ '--d': `${i * 0.07}s` }}>
              <div className="font-serif text-5xl text-gold md:text-6xl">{n}</div>
              <p className="mt-2 text-sm text-white/60">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* cta */}
      <section className="px-6 py-24">
        <div className="reveal mx-auto max-w-3xl text-center">
          <HeartHandshake className="mx-auto size-10 text-primary" />
          <h2 className="mt-5 font-serif text-4xl tracking-tight md:text-5xl">Your next chapter starts here.</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Join thousands of authors who spend their time writing, not wrestling with websites.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg"><a href="/get-started">Build my author site <ArrowRight /></a></Button>
            <Button asChild size="lg" variant="outline"><a href="/contact">Say hello</a></Button>
          </div>
        </div>
      </section>

      <GsFooter />
    </div>
  )
}
