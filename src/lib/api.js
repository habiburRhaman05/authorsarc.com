const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:3141').replace(/\/$/, '')
const SESSION_KEY = 'authorsarc-session-v1'

export const getSession = () => { try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null') } catch { return null } }
export const setSession = (s) => localStorage.setItem(SESSION_KEY, JSON.stringify(s))

async function req(path, opts = {}) {
  const res = await fetch(`${BASE}${path}`, opts)
  let data = null
  try { data = await res.json() } catch { /* no body */ }
  if (!res.ok) { const e = new Error(data?.error || `Request failed (${res.status})`); e.status = res.status; throw e }
  return data
}

export const fetchPlans = (email) => req(`/api/plans${email ? `?email=${encodeURIComponent(email)}` : ''}`)
export const lookupIsbn = (isbn) => req(`/api/isbn/${encodeURIComponent(isbn.replace(/[\s-]/g, ''))}`)
export const buildStatus = ({ email, token }) => req(`/api/build-status?email=${encodeURIComponent(email)}${token ? `&t=${encodeURIComponent(token)}` : ''}`)

/** values = form values; photo/cover are File objects (optional). */
export function submitGetStarted(values) {
  const fd = new FormData()
  Object.entries(values).forEach(([k, v]) => {
    if (v === undefined || v === null || v === '') return
    if (v instanceof File) fd.append(k, v, v.name)
    else fd.append(k, String(v))
  })
  return req('/api/get-started', { method: 'POST', body: fd })
}

export const getSite = ({ email, token }) => req(`/api/site?email=${encodeURIComponent(email)}&t=${encodeURIComponent(token || '')}`)
export const saveSite = ({ email, token }, values) =>
  req('/api/site', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, t: token, values }) })

const adminHeaders =(key) => ({ 'x-admin-key': key, 'content-type': 'application/json' })
export const adminPlans = (key) => req('/admin/plans', { headers: adminHeaders(key) })
export const adminSetLink = (key, planId, interval, paymentUrl) =>
  req(`/admin/plan-links/${planId}`, { method: 'PUT', headers: adminHeaders(key), body: JSON.stringify({ interval, paymentUrl }) })
export const adminDeleteLink = (key, planId, interval) =>
  req(`/admin/plan-links/${planId}/${interval}`, { method: 'DELETE', headers: adminHeaders(key) })
