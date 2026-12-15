import { Check } from 'lucide-react'
import { CtaButton, Eyebrow, GhostButton } from './Brand'

/** Hero: headline and buttons on the left, Aria in a framed picture on the right (stacked on phones). Compact on purpose. */
export default function AriaHero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-paper pt-[84px] md:pt-[112px]">
      {/* soft coral + gold glow behind the content */}
      <div aria-hidden className="pointer-events-none absolute -left-32 top-10 size-[420px] rounded-full bg-rust/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-24 size-[340px] rounded-full bg-gold/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1180px] items-center gap-7 px-5 pb-10 md:pb-16 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
        <div className="text-center lg:text-left">
          <Eyebrow className="fade-up">For authors</Eyebrow>
          <h1 className="fade-up mt-2 font-serif text-[33px] font-bold leading-[1.1] tracking-[-0.5px] text-ink sm:text-[44px] md:text-[58px]" style={{ '--d': '.08s' }}>
            You wrote the book.<br /><span className="text-rust">We help with what comes next.</span>
          </h1>
          <p className="fade-up mx-auto mt-4 max-w-[560px] text-[16px] leading-[1.55] sm:mt-5 sm:text-[17px] text-[#4E5058] md:text-[19px] lg:mx-0" style={{ '--d': '.2s' }}>
            Start with a professional author website. Then grow with the tools to publish, market, connect with readers and sell your books, without becoming a tech expert.
          </p>
          <div className="fade-up mt-6 flex flex-col items-center gap-2.5 sm:mt-7 sm:flex-row sm:gap-3 lg:justify-start" style={{ '--d': '.32s' }}>
            <CtaButton className="w-full max-w-[300px] sm:w-auto sm:max-w-none">Build My Author Site</CtaButton>
            <GhostButton to="/how-it-works" className="w-full max-w-[300px] sm:w-auto sm:max-w-none">See How It Works →</GhostButton>
          </div>
          <ul className="fade-up mt-5 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[13px] sm:mt-6 sm:gap-x-5 sm:text-[14px] font-medium text-ink/70 lg:justify-start" style={{ '--d': '.44s' }}>
            {['Free trial', 'No tech skills needed', 'Your own domain'].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5"><Check className="size-4 text-rust" strokeWidth={3} />{t}</li>
            ))}
          </ul>
        </div>
        <figure className="fade-up relative mx-auto w-full max-w-[520px] lg:max-w-none" style={{ '--d': '.2s' }}>
          <img
            src="/aria/desk.webp"
            alt="Aria, the AuthorsARC author, dreaming up her next chapter at her writing desk"
            className="aspect-[4/3] w-full rounded-[26px] sm:aspect-[5/4] sm:rounded-[36px] border-2 border-black object-cover object-[46%_40%] shadow-[10px_11px_0_0_rgba(0,0,0,.16)] md:rounded-[44px] lg:aspect-[1/1]"
          />
          <figcaption className="absolute -bottom-3 left-4 rotate-[-3deg] rounded-xl border-2 border-black bg-white px-3 py-1.5 font-serif text-[14px] sm:-bottom-4 sm:left-5 sm:rounded-2xl sm:px-4 sm:py-2 sm:text-[16px] font-bold italic text-ink shadow-[4px_5px_0_0_rgba(0,0,0,.15)] md:left-8 md:text-[18px]">Your book deserves a home</figcaption>
        </figure>
      </div>
    </section>
  )
}
