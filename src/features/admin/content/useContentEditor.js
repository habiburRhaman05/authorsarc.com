import { useEffect, useState } from 'react'
import { same } from '@/content/fields'
import { changesOf, problemsOf, withSaved } from '@/content/page'
import { pageOf } from '@/content/pages'
import { discardContent, fetchContent, publishContent, refreshWebsite, restoreContent, saveContent } from '../api'
import { useStaff } from '../AdminShell'
import { forgetSite } from '../useSite'

// Typed but not saved yet. Kept while the admin area is open, so looking at another page loses nothing.
const unsaved = new Map()

/** Loads one editable page and keeps the form, what is saved and what is live apart. */
export function useContentEditor(pageKey) {
  const definition = pageOf(pageKey)
  const { user } = useStaff()
  const slot = `${user.email}:${pageKey}`
  const [doc, setDoc] = useState(null)
  const [values, setValues] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState('')

  const show = (next) => { setDoc(next); setValues(withSaved(definition, next.data)) }
  const load = async () => {
    setError('')
    try {
      const next = await fetchContent(pageKey)
      const kept = unsaved.get(slot)
      show(next)
      if (kept?.revision === next.revision) setValues(kept.values)
    } catch (e) { setError(e.message) }
  }
  useEffect(() => { load() }, [pageKey]) // eslint-disable-line react-hooks/exhaustive-deps

  const changes = values ? changesOf(definition, values) : {}
  const dirty = Boolean(values) && !same(changes, changesOf(definition, withSaved(definition, doc.data)))
  const problems = values ? problemsOf(definition, values) : {}

  useEffect(() => {
    if (!doc) return undefined
    if (!dirty) { unsaved.delete(slot); return undefined }
    unsaved.set(slot, { revision: doc.revision, values })
    const warn = (e) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty, values, doc, slot])

  /** Runs one step (save, publish…) and shows what came back. Errors go to the caller. */
  const run = async (name, step) => {
    setBusy(name)
    try {
      const next = await step()
      show(next)
      forgetSite()
      return next
    } finally { setBusy('') }
  }
  const saved = async () => (dirty ? saveContent(pageKey, doc.revision, changes) : doc)

  // A page the team made is called what they called it.
  const { title, slug } = (definition.own && values?.page) || {}
  const page = definition.own && values ? { ...definition, title: title || 'Page without a name', desc: `Address: /${slug}`, path: `/${slug}` } : definition

  return {
    page, doc, values, error, busy, dirty, problems, changes, load,
    /** Changes the order: fn gets the layout and gives a new one (see content/page.js). */
    setLayout: (fn) => setValues((v) => ({ ...v, layout: fn(v.layout) })),
    /** The same as setField, for a section of a layout. */
    setItem: (item, name, value) => setValues((v) => (item.type === 'own'
      ? { ...v, [item.id]: { ...v[item.id], [name]: value } }
      : { ...v, layout: v.layout.map((old) => (old.id === item.id ? { ...old, data: { ...old.data, [name]: value } } : old)) })),
    /** The texts the section was built with; for a copy those of its original. */
    resetItem: (item) => setValues((v) => {
      const original = withSaved(definition, {})[item.type === 'own' ? item.id : item.of]
      return item.type === 'own' ? { ...v, [item.id]: original } : { ...v, layout: v.layout.map((old) => (old.id === item.id ? { ...old, data: original } : old)) }
    }),
    /** value: the new value, or a function of the current one. */
    setField: (id, name, value) => setValues((v) => ({ ...v, [id]: { ...v[id], [name]: typeof value === 'function' ? value(v[id][name]) : value } })),
    resetSection: (id) => setValues((v) => ({ ...v, [id]: withSaved(definition, {})[id] })),
    undo: () => setValues(withSaved(definition, doc.data)),
    save: (name = 'save') => run(name, saved),
    publish: async () => {
      await run('publish', async () => publishContent(pageKey, (await saved()).revision))
      return refreshWebsite()
    },
    discard: () => run('discard', () => discardContent(pageKey, doc.revision)),
    restore: (versionId) => run('restore', () => restoreContent(pageKey, doc.revision, versionId)),
    /** The texts the website was built with, as a draft. */
    restoreOriginal: () => run('restore', () => saveContent(pageKey, doc.revision, {})),
  }
}
