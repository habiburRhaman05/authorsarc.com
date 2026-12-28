import { Fragment } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { isLink } from './fields'

/** A headline from the admin area: *words between stars* get the coral look, a new line breaks the line (wide: only on larger screens). */
export function Rich({ children, mark = 'text-rust', short, wide }) {
  return children.split('\n').map((line, i) => (
    <Fragment key={i}>
      {i > 0 && (wide ? <><br className="hidden md:block" />{' '}</> : <br />)}
      {line.split(/\*([^*]+)\*/).map((part, k) => (k % 2 ? <span key={k} className={cn(mark, part.length <= 18 && short)}>{part}</span> : part))}
    </Fragment>
  ))
}

const PIECES = /(\*[^*\n]+\*|\b_[^_\n]+_\b|\[[^\]\n]+\]\([^)\s]+\)|→)/

/** Words in a running text: *bold*, _italic_, [a link](/pricing) and → as an arrow. */
export function Inline({ children }) {
  return children.split(PIECES).map((part, i) => {
    if (i % 2 === 0) return part
    if (part === '→') return <ArrowRight key={i} aria-label="to" className="mx-1 inline size-[.95em] align-[-.12em]" />
    if (part[0] === '*') return <span key={i} className="font-semibold text-ink">{part.slice(1, -1)}</span>
    if (part[0] === '_') return <em key={i}>{part.slice(1, -1)}</em>
    const [, words, link] = /^\[(.+)\]\((.+)\)$/.exec(part)
    if (!isLink(link)) return words
    return <a key={i} href={link} {...(/^https?:/i.test(link) && { target: '_blank', rel: 'noopener' })} className="font-semibold text-rustdeep underline underline-offset-4 hover:text-ink">{words}</a>
  })
}

const split = (text) => text.split(/\n\s*\n/).filter((p) => p.trim())

/** A text with empty lines between its paragraphs. */
export const Paragraphs = ({ children, ...props }) => split(children).map((p, i) => <p key={i} {...props}>{p}</p>)

/** A longer text: "# " starts a headline, "- " a point of a list. */
export function Prose({ children, className }) {
  return split(children).map((block, i) => {
    const rows = block.trim().split('\n')
    if (/^#+\s/.test(rows[0])) {
      const rest = rows.slice(1).join('\n')
      return <Fragment key={i}><h3 className="pt-3 font-serif text-[21px] font-semibold leading-snug text-ink sm:text-[24px] md:text-[28px]"><Inline>{rows[0].replace(/^#+\s+/, '')}</Inline></h3>{rest && <Prose className={className}>{rest}</Prose>}</Fragment>
    }
    if (rows.every((row) => /^\s*[-•]\s/.test(row))) return <ul key={i} className={cn('list-disc space-y-1.5 pl-5 marker:text-rust', className)}>{rows.map((row, k) => <li key={k}><Inline>{row.replace(/^\s*[-•]\s+/, '')}</Inline></li>)}</ul>
    return <p key={i} className={cn('whitespace-pre-line', className)}><Inline>{block.trim()}</Inline></p>
  })
}
