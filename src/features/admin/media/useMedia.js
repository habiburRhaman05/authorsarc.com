import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchMedia, uploadMedia } from '../api'
import { fileProblem, prepareFile } from './files'

/** The library for one search: { items, total, error, more(), reload(), change(fn) }. Late answers of an older search are ignored. */
export function useLibrary({ q, kind }) {
  const [state, setState] = useState({ items: null, total: 0, page: 1, pages: 1, error: '', loading: true })
  const run = useRef(0)
  const load = useCallback(async (page) => {
    const id = ++run.current
    setState((s) => ({ ...s, loading: true, error: '' }))
    try {
      const d = await fetchMedia({ q, kind, page })
      if (id !== run.current) return
      setState((s) => {
        const known = new Set(page === 1 ? [] : s.items.map((m) => m.id))
        return { items: page === 1 ? d.media : [...s.items, ...d.media.filter((m) => !known.has(m.id))], total: d.total, page, pages: d.pages, error: '', loading: false }
      })
    } catch (e) { if (id === run.current) setState((s) => ({ ...s, error: e.message, loading: false })) }
  }, [q, kind])
  useEffect(() => { load(1) }, [load])
  return {
    ...state,
    hasMore: state.page < state.pages,
    more: () => load(state.page + 1),
    reload: () => load(1),
    change: (fn, by = 0) => setState((s) => ({ ...s, items: fn(s.items ?? []), total: s.total + by })),
  }
}

let nextId = 1

/** Uploads files one after another and shows each one's progress. onDone(media) after each success. */
export function useUploads(onDone, kinds) {
  const [queue, setQueue] = useState([])
  const line = useRef(Promise.resolve())
  const done = useRef(onDone)
  useEffect(() => { done.current = onDone })
  const set = (id, patch) => setQueue((q) => q.map((u) => (u.id === id ? { ...u, ...patch } : u)))
  const dismiss = (id) => setQueue((q) => q.filter((u) => u.id !== id))

  const send = async ({ id, file }) => {
    set(id, { state: 'sending', error: '', progress: 0 })
    try {
      const ready = await prepareFile(file)
      const { media } = await uploadMedia(ready.file, ready, (progress) => set(id, { progress }))
      dismiss(id)
      done.current?.(media)
    } catch (e) { set(id, { state: 'failed', error: e.message }) }
  }
  const enqueue = (item) => { line.current = line.current.then(() => send(item)) }
  const add = (files) => {
    const items = [...files].map((file) => { const error = fileProblem(file, kinds); return { id: nextId++, file, name: file.name, progress: 0, state: error ? 'refused' : 'waiting', error } })
    setQueue((q) => [...q.filter((u) => u.state !== 'refused'), ...items])
    items.filter((item) => !item.error).forEach(enqueue)
  }
  const busy = queue.some((u) => u.state === 'waiting' || u.state === 'sending')

  // Leaving the page would stop the upload.
  useEffect(() => {
    if (!busy) return undefined
    const warn = (e) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [busy])
  return { queue, add, dismiss, busy, retry: (id) => { const item = queue.find((u) => u.id === id); set(id, { state: 'waiting', error: '' }); enqueue(item) } }
}
