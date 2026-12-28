'use client'

import { Globe, Mail } from 'lucide-react'
import { SOCIAL_ICONS } from './BrandIcons'
import { cn } from '@/lib/utils'
import { useLinkTo, useSettings } from '@/content/ContentProvider'
import { socialName } from '@/content/social'

/** The icon of one network; "another website" has its own picture or a globe. */
export function SocialIcon({ item, className }) {
  if (item.network === 'other' && item.icon.src) return <img src={item.icon.src} alt="" className={cn('rounded-sm object-contain', className)} />
  const Icon = SOCIAL_ICONS[item.network] ?? Globe
  return <Icon className={className} />
}

/** The networks from the site settings, in their order. */
export default function SocialLinks({ className }) {
  const { social, contact } = useSettings()
  const linkTo = useLinkTo()
  const links = social.list.map((item) => ({ id: item.id, name: socialName(item), href: linkTo(item.link), icon: <SocialIcon item={item} className="size-[18px]" /> }))
  if (social.showEmail) links.push({ id: 'email', name: 'Email', href: `mailto:${contact.email}`, icon: <Mail className="size-[18px]" /> })
  if (links.length === 0) return null
  return (
    <ul className={cn('flex flex-wrap items-center gap-2.5', className)} aria-label="AuthorsARC on social media">
      {links.map(({ id, name, href, icon }) => (
        <li key={id}>
          <a
            href={href}
            aria-label={name}
            title={name}
            {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-white hover:shadow-lg hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
          >
            {icon}
          </a>
        </li>
      ))}
    </ul>
  )
}
