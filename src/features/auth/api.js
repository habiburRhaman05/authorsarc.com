import { request } from '@/lib/http'
import { setAuth, clearAuth, clearSession } from '@/lib/session'

export async function login(email, password) {
  const d = await request('/api/auth/login', { method: 'POST', body: { email, password } })
  setAuth(d)
  return d.user
}
export async function setPassword(email, token, password) {
  const d = await request('/api/auth/set-password', { method: 'POST', body: { email, token, password } })
  setAuth(d)
  clearSession()
  return d.user
}
export async function logout() {
  try { await request('/api/auth/logout', { method: 'POST', auth: true }) } finally { clearAuth() }
}
export const me = () => request('/api/auth/me', { auth: true })
export const changePassword = (currentPassword, newPassword) =>
  request('/api/auth/change-password', { method: 'POST', auth: true, body: { currentPassword, newPassword } })
