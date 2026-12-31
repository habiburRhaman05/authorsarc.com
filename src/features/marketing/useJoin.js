import { useState } from 'react'
import { joinNewsletter } from './api'

/** The newsletter form: { done, busy, error, submit }. The page it was sent from is saved with the contact. */
export function useJoin() {
  const [state, setState] = useState({})
  const submit = async (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setState({ busy: true })
    try {
      await joinNewsletter(String(form.get('name') || ''), String(form.get('email') || ''), window.location.pathname)
      setState({ done: true })
    } catch (err) { setState({ error: err.message }) }
  }
  return { ...state, submit }
}
