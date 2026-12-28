import { BLOCKS } from './blocks'
import { checker, fieldsOf, mapFields, same, valueOf } from './fields'

/*
 * A page with its saved changes. Besides the texts of its sections, a page can have a layout: which sections it shows,
 * in which order. An item of the layout is
 *   { id, type: 'own' }              a section the page was built with (its texts are in values[id])
 *   { id, type: 'copy', of, data }   a copy of one, with its own texts
 *   { id, type: 'cards', data }      a ready-made section, a key of BLOCKS
 */

export const MAX_SECTIONS = 40
/** Sections made by the team can always be hidden. */
const open = (section) => ({ ...section, optional: true })
const own = (id) => ({ id, type: 'own' })
const isOwn = (page, id) => typeof id === 'string' && Object.hasOwn(page.sections, id) && !page.sections[id].apart

/** What an item of the layout is made of: { title, fields, … }. */
export const sectionOf = (page, item) => (item.type === 'own' ? page.sections[item.id] : open(item.type === 'copy' ? page.sections[item.of] : BLOCKS[item.type]))
export const textsOf = (values, item) => (item.type === 'own' ? values[item.id] : item.data)
export const originalLayout = (page) => Object.keys(page.sections).filter((id) => isOwn(page, id)).map(own)
/** The texts a new ready-made section starts with. */
export const freshBlock = (type) => mapFields(fieldsOf(open(BLOCKS[type])), (f) => f.value)

function layoutOf(page, saved) {
  if (!Array.isArray(saved)) return originalLayout(page)
  const seen = new Set()
  return saved.flatMap((item) => {
    if (!item || typeof item.id !== 'string' || seen.has(item.id)) return []
    const clean = item.type === 'own' ? isOwn(page, item.id) && own(item.id)
      : item.type === 'copy' ? isOwn(page, item.of) && { id: item.id, type: 'copy', of: item.of }
        : typeof item.type === 'string' && Object.hasOwn(BLOCKS, item.type) && { id: item.id, type: item.type }
    if (!clean) return []
    seen.add(item.id)
    return [clean.type === 'own' ? clean : { ...clean, data: mapFields(fieldsOf(sectionOf(page, clean)), (f, name) => valueOf(f, item.data?.[name])) }]
  })
}

/** Built-in texts with the saved changes on top. */
export const withSaved = (page, saved) => ({
  ...Object.fromEntries(Object.entries(page.sections).map(([id, section]) => [id, mapFields(fieldsOf(section), (f, name) => valueOf(f, saved?.[id]?.[name]))])),
  ...(page.layout ? { layout: layoutOf(page, saved?.layout) } : {}),
})

/** Only what differs from the built-in texts: that is what gets stored, so later improvements to the rest still arrive. */
export function changesOf(page, values) {
  const out = {}
  for (const [id, section] of Object.entries(page.sections)) {
    const changed = Object.entries(fieldsOf(section)).filter(([name, f]) => !same(values[id][name], f.value))
    if (changed.length) out[id] = Object.fromEntries(changed.map(([name]) => [name, values[id][name]]))
  }
  if (page.layout && !same(values.layout, originalLayout(page))) out.layout = values.layout
  return out
}

/** What stops a save of a whole page: { 'hero.heading': 'message' }. A section that was taken off the page is not checked. */
export function problemsOf(page, values) {
  const { out, check } = checker()
  const parts = page.layout
    ? [...Object.keys(page.sections).filter((id) => page.sections[id].apart).map(own), ...values.layout]
    : Object.keys(page.sections).map(own)
  for (const item of parts) {
    const texts = textsOf(values, item)
    for (const [name, f] of Object.entries(fieldsOf(sectionOf(page, item)))) check(f, texts[name], `${item.id}.${name}`)
  }
  return out
}

/** What a page shows, in order. Runs on the server, so what is hidden never reaches a visitor's browser. */
export const visibleParts = (page, values) => values.layout
  .map((item) => ({ id: item.id, type: item.type === 'own' ? item.id : item.type === 'copy' ? item.of : item.type, own: item.type === 'own' || item.type === 'copy', copy: item.type === 'copy', texts: textsOf(values, item) }))
  .filter((part) => part.texts.show !== false)
