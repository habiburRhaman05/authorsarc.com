'use client'

import { AriaFrame, Body, CtaButton, DemoLink, Eyebrow, TextLink, Title } from '@/components/brand/Brand'
import { useOffers } from '@/content/ContentProvider'
import { Paragraphs, Rich } from '@/content/Rich'
import { cn } from '@/lib/utils'
import { Stage, STEP_TIME, StepMark, useBookToSite } from './BookToSite'
import { PlanCard } from './PlanCards'
import StylesSlider from './StylesSlider'

/*
 * The home page is one path: the promise, a website to look at, three steps, what you get, the price, then people and
 * questions. Details belong on How It Works, Pricing and Our Story.
 */

export function ThreeSteps({ c, copy }) {
  const styles = useOffers().templates.filter((t) => t.status === 'live' && t.image.src && t.demo)
  const { ref, step, playing, goTo, stage } = useBookToSite()
  return (
    <section id={copy ? undefined : 'how'} className="bg-paper px-5 py-14 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Title className="mt-2 text-balance text-[27px] min-[360px]:text-[29px]"><Rich>{c.heading}</Rich></Title>
        </div>
        {/* two columns of the same height: the steps with the button, and one panel with the film */}
        <div className="mt-7 grid gap-x-14 gap-y-7 md:mt-10 lg:grid-cols-[1fr_1.3fr]">
          <div ref={ref} className="grid items-center overflow-hidden rounded-[24px] bg-[#FFE0D3] sm:rounded-[28px] lg:order-2"><Stage {...stage} /></div>
          <div className="flex flex-col">
            <ol className="flex flex-1 flex-col">
              {c.steps.map(({ title, text }, i) => {
                const on = i === Math.min(step, c.steps.length - 1)
                return (
                  <li key={i} className="flex flex-1">
                    <button type="button" onClick={() => goTo(i)} aria-current={on ? 'step' : undefined} className={cn('group relative flex w-full items-center gap-4 rounded-[20px] px-3 py-4 text-left transition-[background-color,box-shadow] duration-500 sm:gap-5 sm:px-5 lg:py-5', on ? 'bg-white shadow-[0_8px_22px_-16px_rgba(25,26,34,.22)]' : 'hover:bg-white/60')}>
                      <StepMark number={i + 1} state={i < step ? 'done' : !on ? 'waiting' : playing ? 'playing' : 'here'} time={STEP_TIME[i]} first={i === 0} last={i === c.steps.length - 1} />
                      <span className="min-w-0">
                        <span className="block font-serif text-[20px] font-semibold leading-tight text-ink sm:text-[24px]">{title}</span>
                        <span className="mt-1 block text-[15.5px] leading-[1.45] text-balance text-[#5E6169] sm:text-[16.5px]">{text}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:flex-col lg:items-start xl:flex-row xl:items-center xl:justify-start"><CtaButton className="whitespace-nowrap xl:gap-3 xl:pl-6" /><DemoLink className="xl:gap-3 xl:pl-6" /></div>
          </div>
        </div>

        {styles.length > 0 && (
          <div id={copy ? undefined : 'styles-slider'} className="mt-14 scroll-mt-28 md:mt-24">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
              <p className="font-serif text-[20px] font-semibold text-ink sm:text-[26px]">{c.stylesText}</p>
              {c.stylesLink && <TextLink to="/how-it-works#styles">{c.stylesLink}</TextLink>}
            </div>
            <StylesSlider templates={styles} />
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
