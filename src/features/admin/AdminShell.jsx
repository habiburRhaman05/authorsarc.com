'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { ExternalLink, LockKeyhole, LogOut } from 'lucide-react'
import DashboardShell, { ShellAction, ShellNav, ShellSidebar } from '@/components/dashboard/DashboardShell'
import { Card, ConfirmProvider, EmptyState } from '@/components/dashboard/kit'
import { logout } from '@/features/auth/api'
import { RequireStaff } from '@/features/auth/auth'
import { useLocation, useNavigate } from '@/lib/router'
import { getAuth, setAuth } from '@/lib/session'
import { ADMIN_HOME, ADMIN_NAV, ROLES } from './nav'

const StaffContext = createContext(null)
/** The signed-in team member: { user, can(permission), updateUser(user) after a profile change }. */
export const useStaff = () => useContext(StaffContext)

/** Every page under /admin/dashboard: sign-in check, menu for this role, page frame. */
export default function AdminShell({ children }) {
  return <RequireStaff>{(user) => <Frame user={user}>{children}</Frame>}</RequireStaff>
}

function Frame({ user: signedIn, children }) {
  const [user, setUser] = useState(signedIn)
  const updateUser = (next) => { setUser(next); setAuth({ ...getAuth(), user: next }) }
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const can = (permission) => !permission || (user.permissions ?? []).includes(permission)
  const section = pathname.slice(ADMIN_HOME.length).replace(/\/$/, '')
  const isOn = (item) => (item.path === '' ? section === '' : section === item.path || section.startsWith(`${item.path}/`) || Boolean(item.also?.(section)))
  const page = ADMIN_NAV.flatMap((g) => g.items).find(isOn)
  const groups = (onNavigate) => ADMIN_NAV
    .map((g) => ({ label: g.label, items: g.items.filter((item) => can(item.permission)).map((item) => ({ id: item.id, icon: item.icon, label: item.label, on: isOn(item), to: ADMIN_HOME + item.path, onClick: onNavigate })) }))
    .filter((g) => g.items.length > 0)
  const signOut = async () => { await logout(); navigate('/login', { replace: true }) }
  useEffect(() => { document.title = `${page?.label ?? 'Admin'} · AuthorsARC` }, [page?.label])

  return (
    <StaffContext.Provider value={{ user, can, updateUser }}>
      <ConfirmProvider>
        <DashboardShell
          crumb="Admin" title={page?.label ?? 'Not found'}
          sidebar={(onNavigate) => (
            <ShellSidebar photo={user.photoUrl} to={`${ADMIN_HOME}/account`} onNavigate={onNavigate} name={user.name || user.email} note={ROLES[user.role]?.label ?? user.role} nav={<ShellNav groups={groups(onNavigate)} />}>
              <ShellAction to="/" icon={ExternalLink}>Open website</ShellAction>
              <ShellAction onClick={signOut} icon={LogOut}>Sign out</ShellAction>
            </ShellSidebar>
          )}
        >
          {page && can(page.permission)
            ? <div key={pathname} className="animate-in fade-in slide-in-from-bottom-1 duration-300">{children}</div>
            : <Card><EmptyState icon={LockKeyhole} title={page ? 'Your role does not include this page' : 'This page does not exist'}>{page ? 'Please ask the owner if you need it.' : 'Choose a page from the menu.'}</EmptyState></Card>}
        </DashboardShell>
      </ConfirmProvider>
    </StaffContext.Provider>
  )
}
