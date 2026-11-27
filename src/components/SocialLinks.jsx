import { Mail } from 'lucide-react'
import { Facebook, Instagram, LinkedIn, Twitter, YouTube } from '@/components/getstarted/BrandIcons'
import { cn } from '@/lib/utils'

// TODO: replace '#' with your real profile links. Entries with an empty href are hidden.
export const SOCIAL_LINKS = [
  { name: 'Instagram', href: '#', Icon: Instagram },
  { name: 'Facebook', href: '#', Icon: Facebook },
  { name: 'X (Twitter)', href: '#', Icon: Twitter },
  { name: 'LinkedIn', href: '#', Icon: LinkedIn },
  { name: 'YouTube', href: '#', Icon: YouTube },
  { name: 'Email', href: 'mailto:plottwist@authorsarc.com', Icon: Mail },
]

export default function SocialLinks({ className }) {
  return (
    <ul className={cn('flex flex-wrap items-center gap-2.5', className)} aria-label="AuthorsARC on social media">
      {SOCIAL_LINKS.filter((s) => s.href).map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            aria-label={name}
            title={name}
            {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-white hover:shadow-lg hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
          >
            <Icon className="size-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  )
}
