import { Check } from 'lucide-react'
import { CtaButton, Eyebrow, GhostButton } from './Brand'

/** Hero: headline and buttons on the left, Aria in a framed picture on the right (stacked on phones). Compact on purpose. */
export default function AriaHero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-paper pt-[92px] md:pt-[112px]">
      {/* soft coral + gold glow behind the content */}
      <div aria-hidden className="pointer-events-none absolute -left-32 top-10 size-[420px] rounded-full bg-rust/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-24 size-[340px] rounded-full bg-gold/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1180px] items-center gap-8 px-5 pb-14 md:pb-16 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
        <div className="text-center lg:text-left">
          <Eyebrow className="fade-up">For authors</Eyebrow>
          <h1 className="fade-up mt-2 font-serif text-[40px] font-bold leading-[1.1] tracking-[-0.5px] text-ink md:text-[58px]" style={{ '--d': '.08s' }}>
            You wrote the book.<br /><span className="text-rust">We help with what comes next.</span>
          </h1>
          <p className="fade-up mx-auto mt-5 max-w-[560px] text-[17px] leading-[1.55] text-[#4E5058] md:text-[19px] lg:mx-0" style={{ '--d': '.2s' }}>
            Start with a professional author website. Then grow with the tools to publish, market, connect with readers and sell your books, without becoming a tech expert.
          </p>
          <div className="fade-up mt-7 flex flex-col items-center gap-3 sm:flex-row lg:justify-start" style={{ '--d': '.32s' }}>
            <CtaButton>Build My Author Site</CtaButton>
            <GhostButton to="/how-it-works">See How It Works →</GhostButton>
          </div>
          <ul className="fade-up mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[14px] font-medium text-ink/70 lg:justify-start" style={{ '--d': '.44s' }}>
            {['Free trial', 'No tech skills needed', 'Your own domain'].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5"><Check className="size-4 text-rust" strokeWidth={3} />{t}</li>
            ))}
          </ul>
        </div>
        <figure className="fade-up relative mx-auto w-full max-w-[520px] lg:max-w-none" style={{ '--d': '.2s' }}>
          <img
            src="/aria/desk.webp"
            alt="Aria, the AuthorsARC author, dreaming up her next chapter at her writing desk"
            className="aspect-[5/4] w-full rounded-[36px] border-2 border-black object-cover object-[46%_40%] shadow-[10px_11px_0_0_rgba(0,0,0,.16)] md:rounded-[44px] lg:aspect-[1/1]"
          />
          <figcaption className="absolute -bottom-4 left-5 rotate-[-3deg] rounded-2xl border-2 border-black bg-white px-4 py-2 font-serif text-[16px] font-bold italic text-ink shadow-[4px_5px_0_0_rgba(0,0,0,.15)] md:left-8 md:text-[18px]">Your book deserves a home</figcaption>
        </figure>
      </div>
    </section>
  )
}
