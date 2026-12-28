'use client'

import Logo from './Logo'
import SocialLinks from './SocialLinks'
import { useLinkTo, useSettings } from '@/content/ContentProvider'
import { Rich } from '@/content/Rich'
import { cn } from '@/lib/utils'

/* Dark footer, laid out like authorsarc.com. */
const link = 'text-[15px] text-rust transition hover:text-[#FF8A73] sm:text-[16px]'

export default function Footer() {
  const { footer, contact } = useSettings()
  const linkTo = useLinkTo()
  const list = (items) => items.map(({ title, link: to }, i) => <li key={i}><a href={linkTo(to)} className={link} {...(/^https?:/.test(to) ? { target: '_blank', rel: 'noopener' } : {})}>{title}</a></li>)
  const [mailbox, domain] = contact.email.split('@')
  const { columns } = footer
  // One or two columns stand beside the text; with more, everything shares the width.
  const many = columns.length > 2
  const email = footer.showEmail && (
    <>
      {footer.emailTitle && <h3 className="mt-6 font-serif text-[18px] font-semibold text-paper first:mt-0">{footer.emailTitle}</h3>}
      <a href={`mailto:${contact.email}`} className={cn(link, 'mt-2 inline-block break-words')}>{mailbox}@<wbr />{domain}</a>
    </>
  )
  return (
    <footer className="bg-ink px-5 pb-7 pt-12 text-white/85 sm:px-10 sm:pb-8 md:pt-20">
      <div style={many ? { '--cols': `1.7fr repeat(${columns.length}, 1fr)` } : undefined} className={cn('mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-9', many ? 'lg:gap-10 lg:[grid-template-columns:var(--cols)]' : 'md:grid-cols-12 md:gap-12')}>
        <div className={cn('col-span-2', many ? 'lg:col-span-1' : 'md:col-span-6')}>
          <a href="/" aria-label="AuthorsARC home" className="inline-block bg-black px-2 py-1.5">
            <Logo onDark className="h-10" />
          </a>
          <p className="mt-5 font-serif text-[20px] font-semibold leading-snug text-paper sm:mt-6 sm:text-[22px] md:text-[26px]"><Rich>{footer.heading}</Rich></p>
          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-white/80 sm:mt-4 sm:text-[15px]">{footer.text}</p>
          <SocialLinks className="mt-5 gap-2 sm:mt-6" />
        </div>
        {columns.map((column, i) => (
          <div key={column.id} className={many ? undefined : 'md:col-span-3'}>
            <nav aria-label={column.title}>
              <h3 className="font-serif text-[18px] font-semibold text-paper">{column.title}</h3>
              <ul className="mt-3 space-y-1.5 sm:mt-4 sm:space-y-2">{list(column.links)}</ul>
            </nav>
            {i === columns.length - 1 && email}
          </div>
        ))}
        {columns.length === 0 && email && <div className="col-span-2 md:col-span-3">{email}</div>}
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col justify-between gap-2 border-t border-white/20 pt-5 text-[12.5px] text-white/70 sm:mt-12 sm:flex-row sm:gap-3 sm:pt-6 sm:text-[13px]">
        <p>{footer.copyright.replaceAll('{year}', new Date().getFullYear())}</p>
        <p>{footer.legal.map(({ title, link: to }, i) => <span key={i}>{i > 0 && ' | '}<a href={linkTo(to)} className="hover:text-white">{title}</a></span>)}</p>
      </div>
    </footer>
  )
}
