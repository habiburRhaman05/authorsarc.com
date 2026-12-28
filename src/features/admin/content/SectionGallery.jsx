import { Undo2 } from 'lucide-react'
import { Dialog } from '@/components/dashboard/kit'
import { BLOCKS } from '@/content/blocks'

/* Small drawings of the ready-made sections: [x, y, width, height, colour, corner radius] on a 120 × 72 page. */
const LINE = '#CFC5B4'
const DARK = '#191A22'
const CORAL = '#F05B45'
const SOFT = '#EFE6D8'
const DRAWINGS = {
  top: [[10, 18, 48, 7, DARK], [10, 28, 36, 7, CORAL], [10, 41, 44, 3, LINE], [10, 52, 24, 8, DARK, 4], [70, 14, 40, 46, SOFT, 6]],
  text: [[24, 13, 52, 6, DARK], [24, 26, 72, 3, LINE], [24, 33, 72, 3, LINE], [24, 40, 64, 3, LINE], [24, 51, 72, 3, LINE], [24, 58, 40, 3, LINE]],
  picture: [[10, 16, 44, 6, DARK], [10, 28, 42, 3, LINE], [10, 35, 42, 3, LINE], [10, 42, 34, 3, LINE], [64, 12, 46, 48, SOFT, 6]],
  cards: [[36, 10, 48, 6, DARK], ...[9, 45, 81].flatMap((x) => [[x, 25, 30, 36, SOFT, 5], [x + 5, 33, 16, 4, CORAL], [x + 5, 42, 20, 3, LINE], [x + 5, 48, 14, 3, LINE]])],
  steps: [[10, 16, 34, 6, DARK], [10, 28, 30, 3, LINE], ...[12, 31, 50].flatMap((y) => [[58, y, 10, 10, CORAL, 5], [74, y + 1, 26, 4, DARK], [74, y + 8, 34, 2, LINE]])],
  questions: [[10, 16, 34, 6, DARK], [10, 28, 26, 3, LINE], ...[12, 26, 40, 54].flatMap((y) => [[54, y, 56, 10, SOFT, 3], [59, y + 4, 28, 2.5, DARK], [101, y + 3.5, 4, 3, CORAL, 1]])],
  reviews: [[36, 10, 48, 6, DARK], ...[-8, 41, 90].flatMap((x) => [[x, 26, 42, 32, SOFT, 6], [x + 6, 32, 18, 3, '#E7B44A'], [x + 6, 40, 30, 2.5, LINE], [x + 6, 46, 24, 2.5, LINE]])],
  video: [[36, 8, 48, 5, DARK], [20, 19, 80, 46, DARK, 6], [53, 35, 14, 14, CORAL, 7]],
  pricing: [[36, 10, 48, 6, DARK], ...[22, 64].flatMap((x) => [[x, 24, 34, 40, SOFT, 5], [x + 6, 31, 14, 6, DARK], [x + 6, 43, 22, 2.5, LINE], [x + 6, 49, 18, 2.5, LINE], [x + 6, 56, 22, 5, CORAL, 2.5]])],
  templates: [[36, 9, 48, 5, DARK], [-14, 26, 36, 28, SOFT, 4], [28, 21, 64, 40, SOFT, 5], [28, 21, 64, 7, LINE, 3], [34, 34, 26, 4, DARK], [98, 26, 36, 28, SOFT, 4]],
  banner: [[8, 18, 104, 36, DARK, 9], [18, 29, 42, 5, '#FFFFFF'], [18, 38, 30, 3, '#7C7D86'], [76, 30, 27, 11, CORAL, 5.5]],
}
const Drawing = ({ type }) => (
  <svg viewBox="0 0 120 72" aria-hidden className="block w-full rounded-xl bg-paper">
    {DRAWINGS[type].map(([x, y, width, height, fill, rx = 1.5], i) => <rect key={i} {...{ x, y, width, height, fill, rx }} />)}
  </svg>
)

/** What can be added to a page. removed: its own sections that were taken off, [[id, section]]. */
export default function SectionGallery({ removed, onPick, onBack, onClose }) {
  return (
    <Dialog open onClose={onClose} title="Add a section" className="max-w-4xl">
      <div className="-mx-2 max-h-[68vh] overflow-y-auto px-2 pb-1">
        {removed.length > 0 && (
          <div className="mb-6">
            <h3 className="mb-2.5 text-[13px] font-semibold text-ink">Taken off this page</h3>
            <div className="flex flex-wrap gap-2">
              {removed.map(([id, section]) => (
                <button key={id} type="button" onClick={() => onBack(id)} className="inline-flex h-10 items-center gap-2 rounded-full border border-sand bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-ink/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"><Undo2 className="size-3.5 text-primary" />{section.title}</button>
              ))}
            </div>
          </div>
        )}
        <h3 className="mb-2.5 text-[13px] font-semibold text-ink">{removed.length > 0 ? 'New sections' : 'Choose one, then fill in your own words'}</h3>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {Object.entries(BLOCKS).map(([type, block]) => (
            <button key={type} type="button" onClick={() => onPick(type)} className="rounded-2xl border border-sand bg-white p-2.5 text-left transition hover:border-primary/60 hover:shadow-[0_12px_28px_-16px_rgba(25,26,34,.4)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 sm:p-3">
              <Drawing type={type} />
              <span className="mt-2.5 block text-sm font-semibold text-ink">{block.title}</span>
              <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{block.about}</span>
            </button>
          ))}
        </div>
      </div>
    </Dialog>
  )
}
