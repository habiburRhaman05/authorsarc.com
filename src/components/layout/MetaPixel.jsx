'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { useSettings } from '@/content/ContentProvider'

// The Pixel sends the full address of the page to Meta. Sign-up, login and dashboard addresses can hold an email
// or a login token, so it never reports those pages, nor any address with details in it.
const PRIVATE = /^\/(admin|dashboard|building|builder|choose-plan|login|set-password|preview)(\/|$)/
const HARMLESS = /^(utm_\w+|fbclid|gclid|demo)$/
const isPublic = ({ pathname, searchParams }) => !PRIVATE.test(pathname) && [...searchParams.keys()].every((key) => HARMLESS.test(key))
/** Meta also receives the page the visitor came from. Another website only passes on its name, ours the full address. */
function mayReport() {
  const here = new URL(window.location.href)
  const from = document.referrer ? new URL(document.referrer) : null
  return isPublic(here) && (from?.origin !== here.origin || isPublic(from))
}

/** Meta's own loader. Automatic events are off: they would report clicks, form fields and every address change. */
function load(id) {
  const fbq = (window.fbq = function (...args) { fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args) })
  window._fbq = fbq
  Object.assign(fbq, { push: fbq, loaded: true, version: '2.0', queue: [], disablePushState: true, allowDuplicatePageViews: true })
  document.head.append(Object.assign(document.createElement('script'), { async: true, src: 'https://connect.facebook.net/en_US/fbevents.js' }))
  fbq('set', 'autoConfig', false, id)
  fbq('init', id)
}

let reported // the last page, so a page is counted once

/** Counts visits of the public pages for Meta ads. Only on the real website, not in tests or on a developer's computer. */
export default function MetaPixel() {
  const { tracking: { metaPixel: id } } = useSettings()
  const pathname = usePathname()
  useEffect(() => {
    if (!id || reported === pathname || !/(^|\.)authorsarc\.com$/.test(window.location.hostname)) return
    if (!mayReport()) { reported = undefined; return }
    reported = pathname
    if (!window.fbq) load(id)
    window.fbq('track', 'PageView')
  }, [id, pathname])
  return null
}
