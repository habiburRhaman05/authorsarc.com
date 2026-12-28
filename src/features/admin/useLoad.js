import { useCallback, useEffect, useRef, useState } from 'react'

/** Loads data for a page: { data, error, reload }. Answers that arrive late (an older search) are ignored. */
export function useLoad(fetcher, deps = [], delay = 0) {
  const [state, setState] = useState({ data: null, error: '' })
  const run = useRef(0)
  const reload = useCallback(async () => {
    const id = ++run.current
    try {
      const data = await fetcher()
      if (id === run.current) setState({ data, error: '' })
    } catch (e) {
      if (id === run.current) setState((s) => ({ ...s, error: e.message }))
    }
  }, deps) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const timer = setTimeout(reload, delay)
    return () => { clearTimeout(timer); run.current += 1 }
  }, [reload, delay])
  return { ...state, reload }
}
