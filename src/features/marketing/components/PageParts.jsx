import { SiteHeader } from '@/components/layout/Chrome'
import Footer from '@/components/layout/Footer'
import useReveal from '@/hooks/useReveal'
import { BLOCK_VIEWS } from './Blocks'
import JoinBar from './JoinBar'

/** These leave room for the floating menu themselves. */
const isOpening = (part) => (part.own ? part.type === 'hero' : part.type === 'top')

/**
 * The sections of a page in their order. sections: the page's own ones, { hero: Hero }; the ready-made ones are in ./Blocks.
 * Each gets c (its texts), copy (true: a copy, so no second #anchor), first, and parts (all sections of the page).
 */
export default function PageParts({ sections = {}, parts }) {
  return (
    <>
      {parts.length > 0 && !isOpening(parts[0]) && <div className="h-[84px] bg-paper md:h-[100px]" />}
      {parts.map((part, i) => {
        const Section = part.own ? sections[part.type] : BLOCK_VIEWS[part.type]
        return <Section key={part.id} id={part.id} c={part.texts} copy={part.copy} first={i === 0} parts={parts} />
      })}
    </>
  )
}

/** A whole public page: menu, sections, footer. */
export function MarketingPage({ sections, parts }) {
  useReveal()
  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <SiteHeader />
      <main><PageParts sections={sections} parts={parts} /></main>
      <JoinBar parts={parts} />
      <Footer />
    </div>
  )
}
