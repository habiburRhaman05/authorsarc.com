'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// New page starts at the top (instantly, not with the smooth scroll the html element uses); hash links keep their target.
export default function ScrollToTop() {
  const pathname = usePathname()
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}
