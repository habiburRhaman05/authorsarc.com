'use client'
import { useSyncExternalStore } from 'react'

const noop = () => () => {}

/** Renders children in the browser only (signed-in screens read localStorage and the URL on first render). */
export default function ClientOnly({ children, fallback = <div className="min-h-screen bg-paper" /> }) {
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  return mounted ? children : fallback
}
