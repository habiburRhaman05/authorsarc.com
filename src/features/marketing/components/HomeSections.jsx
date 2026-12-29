'use client'

import { AriaFrame, Body, CtaButton, DemoLink, Eyebrow, TextLink, Title } from '@/components/brand/Brand'
import { useOffers } from '@/content/ContentProvider'
import { Paragraphs, Rich } from '@/content/Rich'
import { cn } from '@/lib/utils'
import { LOOKS, Stage, STEP_TIME, StepLine, useBookToSite } from './BookToSite'
import { PlanCard } from './PlanCards'

/*
 * The home page is one path: the promise, a website to look at, three steps, what you get, the price, then people and
 * questions. Details belong on How It Works, Pricing and Our Story.
 */

/** Three looks that differ clearly; others take their place when one is not on the website. */
const SAMPLES = ['classic', 'creative', 'modern']
function sampleStyles(templates) {
  const live = templates.filter((t) => t.status === 'live' && t.image.src && t.demo)
  const picked = SAMPLES.map((id) => live.find((t) => t.id === id)).filter(Boolean)
  return [...picked, ...live.filter((t) => !picked.includes(t))].slice(0, 3)
}

export function ThreeSteps({ c, copy }) {
  const samples = sampleStyles(useOffers().templates)
  const { ref, step, look, playing, goTo, setLook } = useBookToSite()
  return (
    <section id={copy ? undefined : 'how'} className="bg-paper px-5 py-14 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Title className="text-balance text-center lg:text-left"><Rich>{c.heading}</Rich></Title>
        {/* two columns of the same height: the steps with the button, and one panel with the picture and its looks */}
        <div className="mt-7 grid gap-x-14 gap-y-7 md:mt-10 lg:grid-cols-[1fr_1.3fr]">
          <div ref={ref} className="rounded-[24px] bg-[#FFE0D3] pb-4 sm:rounded-[28px] sm:pb-6 lg:order-2">
            <Stage step={step} look={look} />
            <div role="group" aria-label="Try a look" className="flex items-center justify-center gap-3">
              <span aria-hidden className="hidden text-[15px] font-medium text-ink/75 sm:inline">Try a look</span>
              <span className="flex rounded-full bg-white p-1">
                {LOOKS.map(([id, name]) => {
                  const on = step > 0 && look === id
                  return <button key={id} type="button" aria-pressed={on} onClick={() => setLook(id)} className={cn('min-h-11 rounded-full px-4 text-[15px] font-semibold transition-colors sm:px-5', on ? 'bg-ink text-white' : 'text-ink hover:text-rustdeep')}>{name}</button>
                })}
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <ol className="flex flex-1 flex-col">
              {c.steps.map(({ title, text }, i) => {
                const on = i === Math.min(step, c.steps.length - 1)
                return (
                  <li key={i} className="flex flex-1">
                    <button type="button" onClick={() => goTo(i)} aria-current={on ? 'step' : undefined} className="group relative grid w-full grid-cols-[auto_1fr] content-center gap-x-4 py-4 pl-5 text-left md:gap-x-5 md:pl-7">
                      <StepLine state={i < step || (on && !playing) ? 'done' : on ? 'playing' : 'waiting'} time={STEP_TIME[i]} />
                      <span className={cn('w-[1ch] font-serif text-[30px] font-semibold leading-none transition-colors duration-500 md:text-[38px]', on ? 'text-rust' : 'text-ink/35')}>{i + 1}</span>
                      <span>
                        <span className={cn('block font-serif text-[21px] font-semibold leading-tight transition-colors duration-500 sm:text-[24px] lg:text-[26px]', on ? 'text-ink' : 'text-ink/60 group-hover:text-ink')}>{title}</span>
                        <span className="mt-1.5 block text-balance text-[16px] leading-[1.5] text-[#5E6169] md:text-[17px]">{text}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
            <div className="mt-6 flex flex-col items-center gap-1 sm:flex-row sm:justify-center sm:gap-6 lg:flex-col lg:items-start lg:gap-1 xl:flex-row xl:items-center xl:justify-start xl:gap-5"><CtaButton className="whitespace-nowrap" /><DemoLink className="whitespace-nowrap" /></div>
          </div>
        </div>

        {samples.length > 0 && (
          <div id={copy ? undefined : 'styles-slider'} className="mt-14 scroll-mt-28 md:mt-24">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
              <p className="font-serif text-[20px] font-semibold text-ink sm:text-[26px]">{c.stylesText}</p>
              {c.stylesLink && <TextLink to="/how-it-works#styles">{c.stylesLink}</TextLink>}
            </div>
            <ul className="-mx-5 mt-4 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-[1.5fr_1fr_1fr] md:gap-5 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
              {samples.map((t) => (
                <li key={t.id} className="w-[80%] shrink-0 snap-start sm:w-[48%] md:w-auto">
                  <a href={t.demo} target="_blank" rel="noopener" className="group block">
                    <span className="block h-[210px] overflow-hidden rounded-[16px] border-2 border-black sm:h-[230px] md:h-[250px] lg:h-[300px]">
                      <img src={t.image.src} alt={t.image.alt || `Sample author website in the ${t.name} style`} loading="lazy" className="size-full object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.04]" />
                    </span>
                    <span className="mt-2.5 block font-serif text-[18px] font-semibold text-ink underline-offset-4 group-hover:underline md:text-[20px]">{t.name}</span>
                    {t.blurb && <span className="block text-[15px] text-[#5E6169] md:text-[16px]">{t.blurb}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

/** One price: the first plan. The other plans are one link away, on the Pricing page. */
export function SimplePrice({ c }) {
  const { cards } = useOffers()
  const card = cards.find((x) => x.status === 'live')
  if (!card) return null
  const { month, trialDays } = card.price ?? {}
  // Without a price from GHL the headline simply does without it.
  const heading = month ? c.heading.replaceAll('{price}', month.label) : c.heading.includes('{price}') ? 'One simple price for your *author website.*' : c.heading
  const dates = month && trialDays > 0 ? [['Today', 'You pay $0. We ask for a card to start.'], [`After ${trialDays} days`, `Your first payment of ${month.label}, then monthly.`], ['Any time', 'Cancel when you like. Cancel in the trial and you pay nothing.']] : []
  return (
    <section id="pricing" className="scroll-mt-24 bg-paper px-5 py-14 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-9 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div className="reveal-l">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Title className="mt-2 md:text-[48px] lg:text-[54px]"><Rich mark="text-rust whitespace-nowrap">{heading}</Rich></Title>
          <Body className="mt-4 md:text-[19px]">{c.text}</Body>
          {dates.length > 0 && (
            <ol className="mt-7 border-l-2 border-rust pl-5 md:mt-9 md:pl-7">
              {dates.map(([when, what]) => (
                <li key={when} className="relative pb-5 last:pb-0">
                  <span aria-hidden className="absolute -left-[27px] top-1.5 size-3 rounded-full border-2 border-rust bg-paper md:-left-[35px]" />
                  <p className="font-serif text-[18px] font-semibold leading-tight text-ink md:text-[21px]">{when}</p>
                  <p className="mt-0.5 text-[16px] leading-[1.5] text-[#5E6169] md:text-[17px]">{what}</p>
                </li>
              ))}
            </ol>
          )}
          {c.compare && <TextLink to="/pricing" className="mt-5">{c.compare}</TextLink>}
        </div>
        <div className="reveal-r">
          <PlanCard card={card} className="lg:max-w-none" />
          <div className="mt-4 text-center"><DemoLink /></div>
        </div>
      </div>
    </section>
  )
}

export function PaulAndAria({ c, copy }) {
  return (
    <section id={copy ? undefined : 'story'} className="bg-[#FFE9DF] px-5 py-14 md:py-20">
      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[.8fr_1fr] md:gap-14">
        <AriaFrame src={c.image.src} alt={c.image.alt} className="mx-auto w-full max-w-[280px] sm:max-w-[360px] md:max-w-none" imgClass="aspect-square object-[50%_35%]" />
        <div className="reveal-r">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Title className="mt-2 md:text-[46px] lg:text-[50px]"><Rich mark="italic text-rust">{c.heading}</Rich></Title>
          <div className="mt-4 space-y-3 text-[16px] leading-[1.6] text-ink sm:text-[18px] md:mt-5 md:text-[19px]"><Paragraphs>{c.text}</Paragraphs></div>
          {c.closing && <p className="mt-4 font-serif text-[18px] font-semibold italic text-ink md:text-[20px]">{c.closing}</p>}
          {c.link && <TextLink to="/our-story" className="mt-3">{c.link}</TextLink>}
        </div>
      </div>
    </section>
  )
}
