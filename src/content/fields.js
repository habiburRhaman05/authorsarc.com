/*
 * How an editable page is described. One definition gives both the texts built into the website (used when nothing
 * was changed, or when the backend cannot be reached) and the form in the admin area.
 *
 * How saved changes and the order of the sections come on top is in ./page.js.
 *
 *   { title, path, sections: { hero: { title, optional, fields: { heading: heading('Headline', 'You wrote…') } } } }
 */

const field = (kind) => (label, value, options = {}) => ({ kind, label, value, ...options })

/** One line. */
export const text = field('text')
/** Several lines; an empty line starts a new paragraph where the page shows paragraphs. */
export const long = field('long')
/** A headline: *stars* make words coral, a new line breaks the line. */
export const heading = field('heading')
/** A web address: /page, #part, https://…, mailto: or tel: */
export const link = field('link')
export const toggle = field('toggle')
/** { src, alt } */
export const image = field('image')
/** One of a few: { value: 'What it is called' }. */
export const choice = (label, value, choices, options = {}) => ({ kind: 'choice', label, value, choices, ...options })
/** A list of short texts. */
export const lines = field('lines')
/** A list of groups, each with the same fields. value: [[…], […]] in the order of the fields, or [{ name: … }] with only what differs. */
export const rows = (label, fields, value, options = {}) => {
  const names = Object.keys(fields)
  return { kind: 'rows', label, fields, value: value.map((row) => Object.fromEntries(names.map((name, i) => [name, (Array.isArray(row) ? row[i] : row[name]) ?? fields[name].value]))), ...options }
}

const SHOW = toggle('Show this section', true)
export const fieldsOf = (section) => (section.optional ? { show: SHOW, ...section.fields } : section.fields)

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
export const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)

/** The saved value if it has the right shape, otherwise the built-in one. */
export function valueOf(f, saved) {
  switch (f.kind) {
    case 'toggle': return typeof saved === 'boolean' ? saved : f.value
    case 'image': return isObject(saved) && typeof saved.src === 'string' ? { src: saved.src, alt: String(saved.alt ?? '') } : f.value
    case 'choice': return Object.hasOwn(f.choices, saved ?? '') ? saved : f.value
    case 'lines': return Array.isArray(saved) ? saved.filter((v) => typeof v === 'string') : f.value
    case 'rows': return Array.isArray(saved) ? saved.filter(isObject).map((row) => mapFields(f.fields, (sub, name) => valueOf(sub, row[name]))) : f.value
    default: return typeof saved === 'string' ? saved : f.value
  }
}
export const mapFields = (fields, fn) => Object.fromEntries(Object.entries(fields).map(([name, f]) => [name, fn(f, name)]))

export const isLink = (v) => /^(\/(?!\/)|#|https?:\/\/[^\s/]+|mailto:|tel:)\S*$/i.test(v)

/** Collects what is wrong with each field: { 'hero.heading': 'message' }. */
export function checker() {
  const out = {}
  const check = (f, value, where, row) => {
    const v = typeof value === 'string' ? value.trim() : value
    const own = f.problem?.(v, row) // a rule only this field has
    if (f.required && v === '') out[where] = 'Please fill this in.'
    else if (own) out[where] = own
    else if (f.kind === 'link' && v && !isLink(v)) out[where] = 'Start with / for a page here, or https:// for another website.'
    else if (f.kind === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) out[where] = 'This is not a valid email address.'
    else if (typeof v === 'string' && v.length > 5000) out[where] = 'Please keep this under 5,000 characters.'
    else if (f.kind === 'rows') v.forEach((row, i) => Object.entries(f.fields).forEach(([name, sub]) => check(sub, row[name], `${where}.${i}.${name}`, row)))
    else if (f.kind === 'lines' && v.some((line) => !line.trim())) out[where] = 'Fill in or remove the empty line.'
  }
  return { out, check }
}

export const email = field('email')

/** The same for one item of a list: { name: 'message' }. */
export function itemProblems(fields, item) {
  const { out, check } = checker()
  for (const [name, f] of Object.entries(fields)) check(f, item[name], name, item)
  return out
}
