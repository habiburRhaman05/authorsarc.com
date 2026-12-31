import { cache } from 'react'
import { cookies, draftMode } from 'next/headers'
import { API_URL } from '@/lib/api-url'
import { OWN_PAGE } from './ownPage'
import { visibleParts, withSaved } from './page'
import { PAGES } from './pages'

/** On the server only: what the website shows. A published change arrives at once (see app/preview/refresh), at the latest after 5 minutes. */

export const PREVIEW_COOKIE = 'content_preview'
export const CONTENT_TAG = 'content'
const CONTENT_URL = `${API_URL}/api/public/content`

/** { content, pages }: the unpublished state. null when the preview has ended. */
export async function fetchPreview(token) {
  const res = await fetch(`${CONTENT_URL}?preview=${encodeURIComponent(token)}`, { cache: 'no-store', signal: AbortSignal.timeout(5000) })
  return res.ok ? res.json() : null
}

// While the backend cannot be reached, the last content it gave is kept; before that, the built-in texts are shown.
let lastGood = { content: {}, pages: [] }

const savedSite = cache(async () => {
  if ((await draftMode()).isEnabled) {
    const token = (await cookies()).get(PREVIEW_COOKIE)?.value
    const draft = token && (await fetchPreview(token).catch(() => null))
    if (draft) return draft
  }
  try {
    const res = await fetch(CONTENT_URL, { next: { revalidate: 300, tags: [CONTENT_TAG] }, signal: AbortSignal.timeout(5000) })
    if (res.ok) lastGood = await res.json()
  } catch { /* keep the last one */ }
  return lastGood
})

let lastPlans = null

/** The plans on sale with their GHL prices. null until the backend has answered once. */
export const getPlans = cache(async () => {
  try {
    const res = await fetch(`${API_URL}/api/plans`, { next: { revalidate: 300, tags: [CONTENT_TAG] }, signal: AbortSignal.timeout(8000) })
    if (res.ok) lastPlans = (await res.json()).plans
  } catch { /* keep the last ones */ }
  return lastPlans
})

/** All texts of one page (a key of PAGES). */
export const getContent = async (key) => withSaved(PAGES[key], (await savedSite()).content[key])

/** What a page shows, in order: see visibleParts in ./page. */
export const getParts = async (key) => visibleParts(PAGES[key], await getContent(key))

/** The pages the team made: [{ details, parts }]. */
export const getOwnPages = cache(async () => ((await savedSite()).pages ?? []).map(({ data }) => {
  const values = withSaved(OWN_PAGE, data)
  return { details: values.page, parts: visibleParts(OWN_PAGE, values) }
}))

/** The settings, with own pages added to the menu. */
export async function getSettings() {
  const [settings, pages] = await Promise.all([getContent('settings'), getOwnPages()])
  const { items } = settings.menu
  const added = pages.filter(({ details }) => details.inMenu && !items.some((item) => [item, ...item.links].some(({ link }) => link === `/${details.slug}`)))
  return { ...settings, menu: { ...settings.menu, items: [...items, ...added.map(({ details }) => ({ title: details.title, link: `/${details.slug}`, links: [] }))] } }
}

const metadataOf = (seo, { title, description, image, isHome = false }) => {
  const summary = description || seo.home.description
  const picture = image?.src ? image : seo.share.image
  return {
    title: isHome ? { absolute: title } : title,
    description: summary,
    openGraph: { type: 'website', siteName: 'AuthorsARC', title, description: summary, ...(picture.src ? { images: [{ url: picture.src, alt: picture.alt }] } : {}) },
    twitter: { card: 'summary_large_image' },
  }
}

/** Title and description of a public page, for `generateMetadata`. */
export async function pageMetadata(id) {
  const seo = await getContent('seo')
  return metadataOf(seo, { ...seo[id], isHome: id === 'home' })
}
export const ownPageMetadata = async ({ details }) => metadataOf(await getContent('seo'), details)
