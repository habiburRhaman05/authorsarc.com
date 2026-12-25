const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:3141').replace(/\/$/, '')
const SESSION_KEY = 'authorsarc-session-v1' // sign-up in progress: { email, token (one-time setup), style }
const AUTH_KEY = 'authorsarc-auth-v1' // signed in: { token, user: { email, role, name } }

const read = (key) => { try { return JSON.parse(localStorage.getItem(key) || 'null') } catch { return null } }

export const getSession = () => read(SESSION_KEY)
export const setSession = (s) => localStorage.setItem(SESSION_KEY, JSON.stringify(s))
export const clearSession = () => localStorage.removeItem(SESSION_KEY)

export const getAuth = () => read(AUTH_KEY)
export const setAuth = (a) => { localStorage.setItem(AUTH_KEY, JSON.stringify(a)); window.dispatchEvent(new Event('authorsarc-auth')) }
export const clearAuth = () => { localStorage.removeItem(AUTH_KEY); window.dispatchEvent(new Event('authorsarc-auth')) }

async function req(path, { method = 'GET', body, auth = false, form } = {}) {
  const headers = {}
  if (body !== undefined) headers['content-type'] = 'application/json'
  if (auth) {
    const token = getAuth()?.token
    if (token) headers.authorization = `Bearer ${token}`
  }
  const res = await fetch(`${BASE}${path}`, { method, headers, body: form ?? (body !== undefined ? JSON.stringify(body) : undefined) })
  let data = null
  try { data = await res.json() } catch { /* no body */ }
  if (!res.ok) {
    if (auth && res.status === 401) clearAuth()
    // Plan cancelled or trial over: the server refuses everything but the plan screen. Tell the dashboard to show the lock.
    if (auth && res.status === 403 && data?.locked) window.dispatchEvent(new Event('authorsarc-locked'))
    // A Momentum feature on a Foundation plan: the server refused it (402). The dashboard shows the upgrade screen.
    if (auth && res.status === 402 && data?.code === 'premium_required') window.dispatchEvent(new CustomEvent('authorsarc-premium', { detail: data.feature }))
    const e = new Error(data?.error || `Request failed (${res.status})`)
    e.data = data
    e.status = res.status
    throw e
  }
  return data
}

// ---- Public ----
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
  return req('/api/get-started', { method: 'POST', form: fd })
}

// ---- Login ----
export async function login(email, password) {
  const d = await req('/api/auth/login', { method: 'POST', body: { email, password } })
  setAuth(d)
  return d.user
}
export async function setPassword(email, token, password) {
  const d = await req('/api/auth/set-password', { method: 'POST', body: { email, token, password } })
  setAuth(d)
  clearSession()
  return d.user
}
export async function logout() {
  try { await req('/api/auth/logout', { method: 'POST', auth: true }) } finally { clearAuth() }
}
export const me = () => req('/api/auth/me', { auth: true })
export const changePassword = (currentPassword, newPassword) =>
  req('/api/auth/change-password', { method: 'POST', auth: true, body: { currentPassword, newPassword } })

// ---- Author dashboard ----
export const myOverview = () => req('/api/me/overview', { auth: true })
export const mySite = () => req('/api/me/site', { auth: true })
export const saveMySite = (values) => req('/api/me/site', { method: 'PUT', auth: true, body: { values } })
export const myFans = (page = 1, q = '') => req(`/api/me/fans?page=${page}${q ? `&q=${encodeURIComponent(q)}` : ''}`, { auth: true })
export const myConversations = (q = '') => req(`/api/me/conversations${q ? `?q=${encodeURIComponent(q)}` : ''}`, { auth: true })
export const myConversation = (id) => req(`/api/me/conversations/${encodeURIComponent(id)}`, { auth: true })
export const replyConversation = (id, message) => req(`/api/me/conversations/${encodeURIComponent(id)}/reply`, { method: 'POST', auth: true, body: { message } })
export const markConversationRead = (id) => req(`/api/me/conversations/${encodeURIComponent(id)}/read`, { method: 'POST', auth: true, body: {} })
export const joinNewsletter = (name, email) => req('/api/newsletter', { method: 'POST', body: { name, email } })
export const sendContactMessage = (data) => req('/api/contact', { method: 'POST', body: data })
export const cancelMySubscription = () => req('/api/me/cancel', { method: 'POST', auth: true })
/** Re-reads the GHL plan now ("Already upgraded? Refresh"). Returns { tier, plan }. */
export const refreshMyPlan = () => req('/api/me/plan/refresh', { method: 'POST', auth: true })
/** A Momentum area. A Foundation author gets a 402 error with e.data.code === 'premium_required'. */
export const myPremium = (feature) => req(`/api/me/premium/${encodeURIComponent(feature)}`, { auth: true })
/** kind: cover | backCover | photo | logo. Returns { url }. */
export function uploadImage(kind, file) {
  const fd = new FormData()
  fd.append('kind', kind)
  fd.append('file', file, file.name)
  return req('/api/me/upload', { method: 'POST', auth: true, form: fd })
}
export const saveMyDomain = (domain) => req('/api/me/domain', { method: 'PUT', auth: true, body: { domain } })
export const addBook = (book) => req('/api/me/books', { method: 'POST', auth: true, body: book })
export const editBook = (id, book) => req(`/api/me/books/${id}`, { method: 'PUT', auth: true, body: book })
export const featureBook = (id) => req(`/api/me/books/${id}/feature`, { method: 'PUT', auth: true })
export const removeBook = (id) => req(`/api/me/books/${id}`, { method: 'DELETE', auth: true })
export const myEmails = () => req('/api/me/emails', { auth: true })
export const saveMyEmail = (key, email) => req(`/api/me/emails/${key}`, { method: 'PUT', auth: true, body: email })
export const resetMyEmail = (key) => req(`/api/me/emails/${key}/reset`, { method: 'POST', auth: true, body: {} })
export const testMyEmail = (key, email) => req(`/api/me/emails/${key}/test`, { method: 'POST', auth: true, body: email || {} })
export const setMySeries = (seriesEnabled) => req('/api/me/emails/settings', { method: 'PUT', auth: true, body: { seriesEnabled } })
export const myLeadMagnet = () => req('/api/me/lead-magnet', { auth: true })
export const saveMyLeadMagnet = (lm) => req('/api/me/lead-magnet', { method: 'PUT', auth: true, body: lm })
export const sendFreeBook = (contactId) => req(`/api/me/fans/${encodeURIComponent(contactId)}/free-book`, { method: 'POST', auth: true, body: {} })
/** The free book file, with upload progress (0–1). */
export function uploadLeadMagnetFile(file, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('POST', `${BASE}/api/me/lead-magnet/file`)
    const token = getAuth()?.token
    if (token) xhr.setRequestHeader('authorization', `Bearer ${token}`)
    xhr.upload.onprogress = (e) => { if (e.lengthComputable) onProgress?.(e.loaded / e.total) }
    xhr.onload = () => {
      let data = null
      try { data = JSON.parse(xhr.responseText) } catch { /* no body */ }
      if (xhr.status >= 200 && xhr.status < 300) return resolve(data)
      if (xhr.status === 401) clearAuth()
      if (xhr.status === 402 && data?.code === 'premium_required') window.dispatchEvent(new CustomEvent('authorsarc-premium', { detail: data.feature }))
      const e = new Error(data?.error || (xhr.status === 413 ? 'That file is too large (50 MB at most).' : `Upload failed (${xhr.status})`))
      e.status = xhr.status
      reject(e)
    }
    xhr.onerror = () => reject(new Error('The upload was interrupted. Check your connection and try again.'))
    const fd = new FormData()
    fd.append('file', file, file.name)
    xhr.send(fd)
  })
}
export const myReviews = () => req('/api/me/reviews', { auth: true })
export const addReview = (review) => req('/api/me/reviews', { method: 'POST', auth: true, body: review })
export const editReview = (id, review) => req(`/api/me/reviews/${id}`, { method: 'PUT', auth: true, body: review })
export const removeReview = (id) => req(`/api/me/reviews/${id}`, { method: 'DELETE', auth: true })

// ---- Owner panel ----
export const ownerStats = () => req('/api/owner/stats', { auth: true })
export const ownerAuthors = ({ q = '', status = '', page = 1 } = {}) =>
  req(`/api/owner/authors?page=${page}${q ? `&q=${encodeURIComponent(q)}` : ''}${status ? `&status=${encodeURIComponent(status)}` : ''}`, { auth: true })
export const ownerAuthor = (email) => req(`/api/owner/authors/${encodeURIComponent(email)}`, { auth: true })
export const ownerLoginLink = (email) => req(`/api/owner/authors/${encodeURIComponent(email)}/login-link`, { method: 'POST', auth: true, body: {} })
export const ownerSetLogin = (email, disabled) => req(`/api/owner/authors/${encodeURIComponent(email)}/login`, { method: 'POST', auth: true, body: { disabled } })
const ownerPost = (email, action, body = {}) => req(`/api/owner/authors/${encodeURIComponent(email)}/${action}`, { method: 'POST', auth: true, body })
export const ownerAttention = () => req('/api/owner/attention', { auth: true })
export const ownerReactivate = (email, interval, managed) => ownerPost(email, 'reactivate', { interval, managed })
export const ownerAccess = (email, patch) => ownerPost(email, 'access', patch)
export const ownerDeactivate = (email) => ownerPost(email, 'deactivate')
export const ownerRetryBuild = (email) => ownerPost(email, 'retry-build')
export const ownerResync = (email, what) => ownerPost(email, 'resync', { what })
export const adminPlans = () => req('/admin/plans', { auth: true })
export const adminSetLink = (planId, interval, paymentUrl) => req(`/admin/plan-links/${planId}`, { method: 'PUT', auth: true, body: { interval, paymentUrl } })
export const adminDeleteLink = (planId, interval) => req(`/admin/plan-links/${planId}/${interval}`, { method: 'DELETE', auth: true })
