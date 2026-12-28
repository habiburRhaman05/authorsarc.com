import { useEffect, useState } from 'react'
import { PAGES } from '@/content/pages'
import { fetchSite } from './api'
import { useLoad } from './useLoad'

// Many fields ask for the same list, so one answer is shared for a moment.
let shared = null
/** After a page was added, renamed or removed. */
export const forgetSite = () => { shared = null }
const load = () => {
  if (!shared || Date.now() - shared.at > 20_000) shared = { at: Date.now(), answer: fetchSite() }
  return shared.answer
}

/** What something editable is called: "home" -> "Home page"; a page the team made has its own name. */
export const nameIn = (site) => (key) => PAGES[key]?.title ?? [...site.pages, ...site.trash].find((page) => page.id === key)?.title ?? 'A page that was removed'

/** The pages the team made, for lists to choose from: { pages, nameOf(key) }. Empty until loaded. */
export function useSite() {
  const [site, setSite] = useState({ pages: [], trash: [] })
  useEffect(() => {
    let here = true
    load().then((next) => here && setSite(next), () => { shared = null })
    return () => { here = false }
  }, [])
  return { pages: site.pages, nameOf: nameIn(site) }
}

/** The same, always fresh: { data: { states, pages, trash }, error, reload }. */
export const useSiteList = () => useLoad(() => { forgetSite(); return load() })
