import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

/* Building blocks measured from authorsarc.com (the client's own site):
   - headlines: Fraunces 600/700, 52-72px, ink #191A22
   - eyebrows: DM Sans 19-20px, 600, 3px tracking, coral
   - body: DM Sans 20-25px, gray #6D7078; lead lines 27-29px, 500, ink
   - Aria frames: 50px radius, 2px black border, soft gray drop shadow, bold Fraunces caption
   - buttons: Fraunces 600 16px coral pill / black-outline pill */

export function Eyebrow({ children, className }) {
  return <p className={cn('text-[12px] font-bold uppercase tracking-[2.5px] text-rust sm:text-[14px] sm:tracking-[3px] md:text-[19px]', className)}>{children}</p>
}

export function Title({ as: Tag = 'h2', children, className }) {
  return <Tag className={cn('font-serif text-[29px] font-semibold leading-[1.15] text-ink sm:text-[36px] md:text-[52px] lg:text-[60px]', className)}>{children}</Tag>
}

export const Hl = ({ children, italic }) => <span className={cn('text-rust', italic && 'italic')}>{children}</span>

/** Body copy in her gray. */
export const Body = ({ children, className }) => <p className={cn('text-[16px] leading-[1.55] text-[#6D7078] sm:text-[18px] md:text-[21px]', className)}>{children}</p>

/** Larger dark lead sentence under a headline. */
export const Lead = ({ children, className }) => <p className={cn('text-[18px] font-medium leading-[1.45] text-ink sm:text-[21px] md:text-[26px]', className)}>{children}</p>

const pill = 'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 font-serif text-[15px] font-semibold sm:px-9 sm:py-3.5 sm:text-[16px] transition hover:-translate-y-0.5'

export function CtaButton({ to = '/get-started', children = 'Build My Author Site →', className }) {
  return <Link to={to} className={cn(pill, 'bg-rust text-white shadow-[0_10px_24px_-12px_rgba(240,91,69,.8)] hover:bg-rustdeep', className)}>{children}</Link>
}

export function GhostButton({ to, href, children, className }) {
  const cls = cn(pill, 'border border-ink bg-transparent text-ink hover:bg-white/70', className)
  return href ? <a href={href} className={cls}>{children}</a> : <Link to={to} className={cls}>{children}</Link>
}

export function TextLink({ to, href, children, className }) {
  const cls = cn('inline-flex items-center gap-1 font-serif text-[15px] font-semibold sm:text-[16px] text-ink underline underline-offset-4 transition hover:text-rust', className)
  return href ? <a href={href} className={cls}>{children}</a> : <Link to={to} className={cls}>{children}</Link>
}

/** Aria illustration in the frame used on authorsarc.com, with its bold caption. */
/** bare: the picture already has its own photo frame (her How It Works scenes), so add none. */
export function AriaFrame({ src, alt, caption, className, imgClass, bare }) {
  return (
    <figure className={cn('reveal', className)}>
      <img src={src} alt={alt} loading="lazy" className={cn('block w-full', bare ? 'object-contain' : 'rounded-[28px] border-2 border-black object-cover shadow-[6px_7px_12px_0_rgba(112,112,112,.6)] sm:rounded-[44px] sm:shadow-[10px_11px_16px_0_rgba(112,112,112,.85)] md:rounded-[52px]', imgClass)} />
      {caption && <figcaption className="mx-auto mt-3 max-w-md text-center font-serif text-[16px] font-bold leading-snug text-black sm:mt-5 sm:text-[19px] md:text-[22px]">{caption}</figcaption>}
    </figure>
  )
}

/** Aria's speech-bubble line, as on authorsarc.com ("See? You already did most of the homework."). */
export function AriaSays({ children, className }) {
  return <p className={cn('font-serif text-[17px] font-semibold italic leading-snug text-rust sm:text-[19px] md:text-[22px]', className)}>“{children}”</p>
}

/** One of Aria's asides, as a chat bubble from her (avatar on the left). */
export function AriaNote({ children, className, textClass }) {
  return (
    <figure className={cn('flex items-start gap-2.5 sm:gap-3', className)}>
      <span aria-hidden className="size-10 shrink-0 overflow-hidden rounded-full border-2 border-black bg-[#FFF3EA] sm:size-12">
        <img src="/aria/aria-guide.webp" alt="" loading="lazy" className="size-full origin-[50%_10%] scale-[2.6] object-cover object-top" />
      </span>
      <blockquote className={cn('rounded-[20px] rounded-tl-[6px] bg-[#FFF3EA] px-4 py-2.5 text-left font-serif text-[15.5px] font-semibold italic leading-snug text-rust sm:px-5 sm:py-3 sm:text-[18px]', textClass)}>“{children}”</blockquote>
    </figure>
  )
}

/**
 * Top of every inner page: cream background under the floating header, copy on the left and an
 * Aria scene on the right (stacked on mobile).
 */
export function PageHero({ eyebrow, title, children, image, alt, caption, imgClass }) {
  return (
    <section className="bg-paper px-5 pb-8 pt-28 sm:pb-16 sm:pt-32 md:pb-24 md:pt-44">
      <div className={cn('mx-auto grid max-w-6xl items-center gap-8 md:gap-12', image && 'md:grid-cols-[1.1fr_.9fr]')}>
        <div className={cn('reveal-l', !image && 'mx-auto max-w-3xl text-center')}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Title as="h1" className="mt-3 md:text-[62px]">{title}</Title>
          {children}
        </div>
        {image && <AriaFrame src={image} alt={alt} caption={caption} className="mx-auto w-full max-w-[290px] sm:max-w-[460px]" imgClass={imgClass} />}
      </div>
    </section>
  )
}
