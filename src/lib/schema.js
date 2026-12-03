import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

/* ------------------------------------------------------------------ */
/* Helpers                                                              */
/* ------------------------------------------------------------------ */
const MAX_IMG = 10 * 1024 * 1024

const parseUrl = (v) => {
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`)
    return u.hostname.includes('.') ? u : null
  } catch {
    return null
  }
}
const hostIs = (v, domains) => {
  const u = parseUrl(v)
  if (!u) return false
  const h = u.hostname.replace(/^www\./, '').replace(/^m\./, '')
  return domains.some((d) => h === d || h.endsWith(`.${d}`))
}

const isHandle = (v) => /^@?[A-Za-z0-9._]{1,30}$/.test(v)

const AMAZON = ['amazon.com', 'amazon.co.uk', 'amazon.ca', 'amazon.de', 'amazon.fr', 'amazon.es', 'amazon.it', 'amazon.in', 'amazon.com.au', 'amazon.co.jp', 'amazon.com.br', 'amazon.com.mx', 'amazon.nl', 'amazon.se', 'amazon.pl', 'amazon.ae', 'amazon.sg', 'amzn.to', 'amzn.com', 'amzn.eu', 'amzn.in', 'a.co']

export const isValidIsbn = (raw) => {
  const v = raw.replace(/[\s-]/g, '').toUpperCase()
  if (/^\d{9}[\dX]$/.test(v)) {
    const sum = [...v].reduce((a, c, i) => a + (c === 'X' ? 10 : +c) * (10 - i), 0)
    return sum % 11 === 0
  }
  if (/^\d{13}$/.test(v)) {
    const sum = [...v].reduce((a, c, i) => a + +c * (i % 2 ? 3 : 1), 0)
    return sum % 10 === 0
  }
  return false
}

const optionalText = (max, label) => z.string().trim().max(max, `${label} is too long (max ${max} characters)`)
const optionalCheck = (test, message) => z.string().trim().refine((v) => v === '' || test(v), message)
const imageFile = z
  .any()
  .refine((f) => !f || ['image/jpeg', 'image/png'].includes(f.type), 'Please use a JPG or PNG image')
  .refine((f) => !f || f.size <= MAX_IMG, 'Image must be 10 MB or smaller')

const todayStr = () => new Date().toISOString().slice(0, 10)

export const STYLES = ['classic', 'creative', 'minimalist', 'modern', 'bold', 'literary', 'minimal']
export const GENRES = [
  'Literary fiction', 'Historical fiction', 'Mystery & thriller', 'Romance', 'Science fiction & fantasy', 'Young adult',
  "Children's", 'Memoir & biography', 'Self-help & personal growth', 'Business & finance', 'Health & wellness',
  'Religion & spirituality', 'Poetry', 'Other nonfiction', 'Other',
]

/* ------------------------------------------------------------------ */
/* Schema (differs for Published vs Pre-published)                      */
/* ------------------------------------------------------------------ */
export const makeSchema = (mode) => {
  const published = mode === 'published'
  return z.object({
    mode: z.enum(['published', 'prepublished']),

    // Step 1 · About you
    fullName: z.string().trim().min(2, 'Please enter your full name').max(80, 'That name is a little long'),
    email: z.string().trim().min(1, 'Your email is required').email('That email address doesn’t look right'),
    phone: optionalCheck((v) => /^[+()\d\s.-]{7,20}$/.test(v), 'Enter a valid phone number, e.g. +1 555 123 4567'),
    bio: z.string().trim().min(40, 'Tell us a little more - at least 40 characters').max(1500, 'Please keep your bio under 1,500 characters'),
    photo: imageFile,
    website: optionalCheck((v) => !!parseUrl(v), 'Enter a valid website, e.g. yourname.com'),
    facebook: optionalCheck((v) => hostIs(v, ['facebook.com', 'fb.com', 'fb.me']), 'Use your Facebook page link, e.g. facebook.com/yourname'),
    instagram: optionalCheck((v) => hostIs(v, ['instagram.com']) || isHandle(v), 'Use your Instagram link or @handle'),
    twitter: optionalCheck((v) => hostIs(v, ['x.com', 'twitter.com']) || isHandle(v), 'Use your X link or @handle'),

    // Step 2 · Your book
    bookTitle: published ? z.string().trim().min(1, 'Your book title is required').max(160) : optionalText(160, 'Title'),
    subtitle: optionalText(200, 'Subtitle'),
    genre: published ? z.string().min(1, 'Choose the genre that fits best') : z.string(),
    publisher: published ? z.string().trim().min(2, 'Publisher is required - “Self-published” is fine') : optionalText(120, 'Publisher'),
    publicationDate: optionalCheck(
      (v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && (published ? v <= todayStr() : true),
      published ? 'A published book can’t have a future publication date' : 'Enter a valid date',
    ),
    expectedDate: optionalCheck((v) => /^\d{4}-\d{2}-\d{2}$/.test(v), 'Enter a valid date'),
    isbn: optionalCheck(isValidIsbn, 'That ISBN doesn’t look right - check the digits (10 or 13)'),
    amazonUrl: published
      ? z.string().trim().min(1, 'Your Amazon book link is required').refine((v) => hostIs(v, AMAZON), 'Paste the link from your Amazon book page (amazon.com/dp/…)')
      : optionalCheck((v) => hostIs(v, AMAZON), 'Paste the link from your Amazon page (amazon.com/dp/…)'),
    description: published
      ? z.string().trim().min(50, 'Add a short description - at least 50 characters').max(2500, 'Please keep it under 2,500 characters')
      : optionalText(2500, 'Description'),
    cover: imageFile,

    // Step 3 · Your website
    style: z.enum(STYLES, { error: 'Pick a website style to continue' }),
    tagline: optionalText(120, 'Tagline'),
    extra: optionalText(1500, 'This note'),
  })
}

export const resolver = (values, context, options) => zodResolver(makeSchema(values.mode))(values, context, options)

/* ------------------------------------------------------------------ */
/* Steps                                                                */
/* ------------------------------------------------------------------ */
export const STEP_FIELDS = [
  ['fullName', 'email', 'phone', 'bio', 'photo', 'website', 'facebook', 'instagram', 'twitter'],
  ['bookTitle', 'subtitle', 'genre', 'publisher', 'publicationDate', 'expectedDate', 'isbn', 'amazonUrl', 'description', 'cover'],
  ['style', 'tagline', 'extra'],
]

export const requiredFields = (mode) => [
  'fullName', 'email', 'bio',
  ...(mode === 'published' ? ['bookTitle', 'genre', 'publisher', 'amazonUrl', 'description'] : []),
  'style',
]

export const defaultValues = {
  mode: 'published',
  fullName: '', email: '', phone: '', bio: '', photo: undefined, website: '', facebook: '', instagram: '', twitter: '',
  bookTitle: '', subtitle: '', genre: '', publisher: '', publicationDate: '', expectedDate: '', isbn: '', amazonUrl: '', description: '', cover: undefined,
  style: undefined, tagline: '', extra: '',
}
