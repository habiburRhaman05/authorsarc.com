import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { getAuth, me } from '@/lib/api'

/** Current login (from storage), kept in sync across tabs and after login/logout. */
export function useAuth() {
  const [auth, setAuthState] = useState(getAuth)
  useEffect(() => {
    const sync = () => setAuthState(getAuth())
    window.addEventListener('authorsarc-auth', sync)
    window.addEventListener('storage', sync)
    return () => { window.removeEventListener('authorsarc-auth', sync); window.removeEventListener('storage', sync) }
  }, [])
  return auth
}

const Loading = () => <div className="grid min-h-screen place-items-center bg-paper text-sm text-muted-foreground">Loading…</div>

/**
 * Renders children only for a signed-in user with the given role. The role is re-checked with the
 * server (the stored copy is never trusted for access; the API enforces it on every request anyway).
 */
export function RequireRole({ role, children }) {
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
  if (checked.role !== role) return <Navigate to={checked.role === 'owner' ? '/owner' : '/dashboard'} replace />
  return children
}
