'use client'

import { Check } from 'lucide-react'
import { CtaButton, Eyebrow, HaveDemo, GhostButton } from '@/components/brand/Brand'
import { useSettings } from '@/content/ContentProvider'
import { Rich } from '@/content/Rich'

/** Hero: headline and buttons on the left, Aria in a framed picture on the right (stacked on phones). The picture is shown wide so the book, the microphone and the readers around her stay in view. */
export default function AriaHero({ c }) {
  const { contact } = useSettings()
  return (
    <section id="hero" className="relative overflow-hidden bg-paper px-5 pt-[88px] md:pt-[128px]">
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 pb-14 md:gap-12 md:pb-24 lg:grid-cols-[.88fr_1.12fr] lg:gap-14 lg:pb-28">
        <div className="text-center lg:text-left">
          <Eyebrow className="fade-up">{c.eyebrow}</Eyebrow>
          <h1 className="fade-up mt-2 font-serif text-[33px] font-bold leading-[1.1] tracking-[-0.5px] text-ink sm:text-[44px] md:text-[52px] lg:text-[40px] xl:text-[48px]" style={{ '--d': '.08s' }}>
            <Rich mark="block text-balance text-rust">{c.heading}</Rich>
          </h1>
          {c.lead && <p className="fade-up mt-4 text-balance text-[18px] font-semibold leading-[1.35] text-ink sm:mt-5 sm:text-[20px] md:text-[22px]" style={{ '--d': '.14s' }}>{c.lead}</p>}
          <p className="fade-up mx-auto mt-3 max-w-[560px] text-[16px] leading-[1.55] sm:text-[17px] text-[#4E5058] md:text-[19px] lg:mx-0" style={{ '--d': '.2s' }}>
            {c.text}
          </p>
          <div className="fade-up mt-6 flex flex-col items-center gap-2.5 sm:mt-7 sm:flex-row sm:justify-center sm:gap-3 lg:flex-col lg:items-start" style={{ '--d': '.32s' }}>
            <CtaButton className="w-full max-w-[300px] whitespace-nowrap" />
            {c.second && <GhostButton href={contact.demo} className="w-full max-w-[300px] whitespace-nowrap">{c.second}</GhostButton>}
          </div>
          <div className="fade-up mt-2" style={{ '--d': '.38s' }}><HaveDemo /></div>
          <ul className="fade-up mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[13px] sm:mt-4 sm:gap-x-5 sm:text-[14px] font-medium text-ink/70 lg:justify-start" style={{ '--d': '.44s' }}>
            {c.ticks.map((t, i) => (
              <li key={i} className="inline-flex items-center gap-1.5"><Check className="size-4 text-rust" strokeWidth={3} />{t}</li>
            ))}
          </ul>
        </div>
        <figure className="fade-up relative mx-auto w-full max-w-[720px] lg:max-w-none" style={{ '--d': '.2s' }}>
          <img
            src={c.image.src}
            alt={c.image.alt}
            className="aspect-[4/3] w-full rounded-[26px] border-2 border-black object-cover object-[46%_50%] shadow-[7px_8px_0_0_rgba(0,0,0,.14)] sm:aspect-[3/2] sm:rounded-[36px] sm:shadow-[10px_11px_0_0_rgba(0,0,0,.14)] md:rounded-[44px] lg:aspect-[4/3] xl:aspect-[7/5]"
          />
          {c.caption && <figcaption className="absolute -bottom-3 left-4 rotate-[-3deg] rounded-xl border-2 border-black bg-white px-3 py-1.5 font-serif text-[14px] sm:-bottom-4 sm:left-5 sm:rounded-2xl sm:px-4 sm:py-2 sm:text-[16px] font-bold italic text-ink shadow-[4px_5px_0_0_rgba(0,0,0,.15)] md:left-8 md:text-[18px]">{c.caption}</figcaption>}
        </figure>
      </div>
    </section>
  )
}
