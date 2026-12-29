/*
 * Starting from a Sneak Peek preview. A saved preview keeps everything in its own address
 * (sneakpeek.authorsarc.com/my-book?title=…&author=…&cover=…), so the link is all we need.
 */
const HOSTS = ['sneakpeek.authorsarc.com']
const TEXTS = { title: ['bookTitle', 160], author: ['fullName', 80], subtitle: ['subtitle', 200], bio: ['bio', 1500], blurb: ['description', 2500], amazon: ['amazonUrl', 500], instagram: ['instagram', 300], x: ['twitter', 300], facebook: ['facebook', 300], tiktok: ['tiktok', 300], youtube: ['youtube', 300], goodreads: ['goodreads', 300] }
const PICTURES = { cover: 'cover', back: 'backCover', photo: 'photo', logo: 'logo' }

/** { values, pictures } for the sign-up form, or null when the parameters hold no preview. styles = ids an author can choose. */
export function readPreview(params, styles) {
  if (!params.get('title')?.trim()) return null
  const values = {}
  for (const [key, [field, max]] of Object.entries(TEXTS)) {
    const value = params.get(key)?.trim().slice(0, max)
    if (value) values[field] = value
  }
  if (values.description && values.description.length <= 400) values.shortDescription = values.description
  if (styles.includes(params.get('style'))) values.style = params.get('style')
  if (['coming-soon', 'still-writing'].includes(params.get('stage'))) values.mode = 'prepublished'
  const pictures = Object.entries(PICTURES).map(([key, field]) => [field, params.get(key)]).filter(([, url]) => /^https:\/\//.test(url || ''))
  return { values, pictures }
}

/** The parameters of a pasted preview link, or null when it is another link. */
export function previewParams(link) {
  try {
    const url = new URL(/^https?:\/\//i.test(link.trim()) ? link.trim() : `https://${link.trim()}`)
    return HOSTS.includes(url.hostname) ? url.searchParams : null
  } catch { return null }
}

/** A picture of the preview as a file for the form. Other formats become a JPG. undefined when it cannot be read. */
export async function pictureFile(url, name) {
  try {
    const res = await fetch(url)
    if (!res.ok) return undefined
    let blob = await res.blob()
    if (!['image/jpeg', 'image/png'].includes(blob.type)) {
      const bitmap = await createImageBitmap(blob)
      const canvas = Object.assign(document.createElement('canvas'), { width: bitmap.width, height: bitmap.height })
      canvas.getContext('2d').drawImage(bitmap, 0, 0)
      blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.92))
    }
    return new File([blob], `${name}.${blob.type === 'image/png' ? 'png' : 'jpg'}`, { type: blob.type })
  } catch { return undefined }
}
