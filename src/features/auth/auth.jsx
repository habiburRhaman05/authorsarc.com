'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { Navigate, useLocation } from '@/lib/router'
import { getAuth } from '@/lib/session'
import { me } from './api'

// Cached so the snapshot only changes when the stored login changes (useSyncExternalStore needs a stable value).
let lastRaw, lastAuth = null
const snapshot = () => {
  const auth = getAuth()
  const raw = JSON.stringify(auth)
  if (raw !== lastRaw) { lastRaw = raw; lastAuth = auth }
  return lastAuth
}
const subscribe = (cb) => {
  window.addEventListener('authorsarc-auth', cb)
  window.addEventListener('storage', cb)
  return () => { window.removeEventListener('authorsarc-auth', cb); window.removeEventListener('storage', cb) }
}

/**
 * Current login (from storage), kept in sync across tabs and after login/logout.
 * The server render always sees "signed out"; the browser switches to the stored login right after hydration.
 */
export function useAuth() {
  return useSyncExternalStore(subscribe, snapshot, () => null)
}

const Loading = () => <div className="grid min-h-screen place-items-center bg-paper text-sm text-muted-foreground">Loading…</div>

/** Where a signed-in user belongs: authors on their dashboard, the team in the admin area. */
export const homeOf = (user) => (!user || user.role === 'author' ? '/dashboard' : '/admin/dashboard')

/**
 * Renders children only for a signed-in user that allow(user) accepts; everyone else goes to their own home.
 * The user is re-read from the server (the stored copy is never trusted for access; the API enforces it on
 * every request anyway). children may be a function that receives the user.
 */
export function RequireUser({ allow, children }) {
  const auth = useAuth()
  const location = useLocation()
  const [checked, setChecked] = useState(null)

  useEffect(() => {
    if (!auth?.token) return
    let live = true
    me().then((d) => live && setChecked(d.user)).catch(() => live && setChecked(false))
    return () => { live = false }
  }, [auth?.token])

  const next = encodeURIComponent(location.pathname + location.search)
  if (!auth?.token || checked === false) return <Navigate to={`/login?next=${next}`} replace />
  if (checked === null) return <Loading />
  if (!allow(checked)) return <Navigate to={homeOf(checked)} replace />
  return typeof children === 'function' ? children(checked) : children
}

const isAuthor = (user) => user.role === 'author'
const isStaff = (user) => user.role !== 'author'
export const RequireAuthor = ({ children }) => <RequireUser allow={isAuthor}>{children}</RequireUser>
export const RequireStaff = ({ children }) => <RequireUser allow={isStaff}>{children}</RequireUser>
