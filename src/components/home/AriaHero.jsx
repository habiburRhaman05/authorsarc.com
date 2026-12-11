import { CtaButton, GhostButton } from './Brand'

/** Hero copied from authorsarc.com: Aria at her desk fills the section behind a bold, centered headline.
    The "Join the ARC" card (next section) overlaps the bottom of the image, like on her site. */
export default function AriaHero() {
  return (
    <section id="hero" className="bg-paper pt-[76px] md:pt-[96px]">
      <div
        className="relative min-h-[1180px] bg-cover bg-center sm:min-h-[1150px] md:min-h-[1150px] lg:min-h-[1396px]"
        style={{ backgroundImage: 'url(/aria/desk.webp)' }}
        role="img"
        aria-label="Aria, the AuthorsARC author, dreaming up her next chapter at her writing desk"
      >
      {/* soft cream wash, as on her site */}
      <div className="absolute inset-0 bg-paper/40" />
      <div className="relative mx-auto flex max-w-[1150px] flex-col items-center px-5 pt-8 text-center md:pt-10">
        <h1 className="fade-up font-serif text-[40px] font-bold leading-[1.3] tracking-[1px] text-black md:text-[65px] md:tracking-[2px]">You Wrote The Book</h1>
        <p className="fade-up font-serif text-[26px] font-bold leading-[1.3] text-black md:text-[44px]" style={{ '--d': '.15s' }}>We help with what comes next.</p>
        <p className="fade-up mt-3 max-w-[870px] text-[16px] leading-[1.3] text-black md:text-[20px]" style={{ '--d': '.3s' }}>
          Start with a professional author website. Then let AuthorsARC grow with you, with the tools and services you need to publish, market, connect with readers, and sell your books, without becoming a tech expert.
        </p>
        <div className="fade-up mt-6 flex flex-col items-center gap-3 sm:flex-row sm:gap-2" style={{ '--d': '.45s' }}>
          <CtaButton>Build My Author Site</CtaButton>
          <GhostButton to="/how-it-works">See How It Works →</GhostButton>
        </div>
      </div>
      </div>
    </section>
  )
}
