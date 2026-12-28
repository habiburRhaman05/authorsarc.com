'use client'

import { cn } from '@/lib/utils'
import { useSettings } from '@/content/ContentProvider'

/** The logo from the site settings. onDark: its own picture for dark backgrounds, or the normal one in white. */
export default function Logo({ onDark, className }) {
  const { brand } = useSettings()
  const own = onDark && brand.logoDark.src
  return <img src={own || brand.logo.src} alt="AuthorsARC" className={cn('w-auto max-w-[190px] object-contain object-left sm:max-w-[260px]', onDark && !own && '[filter:brightness(0)_invert(1)]', className)} />
}
