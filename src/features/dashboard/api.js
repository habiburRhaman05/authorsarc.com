import { BASE, request } from '@/lib/http'
import { getAuth, clearAuth } from '@/lib/session'

export const myOverview = () => request('/api/me/overview', { auth: true })
export const mySite = () => request('/api/me/site', { auth: true })
export const saveMySite = (values) => request('/api/me/site', { method: 'PUT', auth: true, body: { values } })
export const myFans = (page = 1, q = '') => request(`/api/me/fans?page=${page}${q ? `&q=${encodeURIComponent(q)}` : ''}`, { auth: true })
export const myConversations = (q = '') => request(`/api/me/conversations${q ? `?q=${encodeURIComponent(q)}` : ''}`, { auth: true })
export const myConversation = (id) => request(`/api/me/conversations/${encodeURIComponent(id)}`, { auth: true })
export const replyConversation = (id, message) => request(`/api/me/conversations/${encodeURIComponent(id)}/reply`, { method: 'POST', auth: true, body: { message } })
export const markConversationRead = (id) => request(`/api/me/conversations/${encodeURIComponent(id)}/read`, { method: 'POST', auth: true, body: {} })
export const cancelMySubscription = () => request('/api/me/cancel', { method: 'POST', auth: true })
/** Re-reads the GHL plan now ("Already upgraded? Refresh"). Returns { tier, plan }. */
export const refreshMyPlan = () => request('/api/me/plan/refresh', { method: 'POST', auth: true })
/** A Momentum area. A Foundation author gets a 402 error with e.data.code === 'premium_required'. */
export const myPremium = (feature) => request(`/api/me/premium/${encodeURIComponent(feature)}`, { auth: true })
/** kind: cover | backCover | photo | logo. Returns { url }. */
export function uploadImage(kind, file) {
  const fd = new FormData()
  fd.append('kind', kind)
  fd.append('file', file, file.name)
  return request('/api/me/upload', { method: 'POST', auth: true, form: fd })
}
export const saveMyDomain = (domain) => request('/api/me/domain', { method: 'PUT', auth: true, body: { domain } })
export const addBook = (book) => request('/api/me/books', { method: 'POST', auth: true, body: book })
export const editBook = (id, book) => request(`/api/me/books/${id}`, { method: 'PUT', auth: true, body: book })
export const featureBook = (id) => request(`/api/me/books/${id}/feature`, { method: 'PUT', auth: true })
export const removeBook = (id) => request(`/api/me/books/${id}`, { method: 'DELETE', auth: true })
export const myEmails = () => request('/api/me/emails', { auth: true })
export const saveMyEmail = (key, email) => request(`/api/me/emails/${key}`, { method: 'PUT', auth: true, body: email })
export const resetMyEmail = (key) => request(`/api/me/emails/${key}/reset`, { method: 'POST', auth: true, body: {} })
export const testMyEmail = (key, email) => request(`/api/me/emails/${key}/test`, { method: 'POST', auth: true, body: email || {} })
export const setMySeries = (seriesEnabled) => request('/api/me/emails/settings', { method: 'PUT', auth: true, body: { seriesEnabled } })
export const myLeadMagnet = () => request('/api/me/lead-magnet', { auth: true })
export const saveMyLeadMagnet = (lm) => request('/api/me/lead-magnet', { method: 'PUT', auth: true, body: lm })
export const sendFreeBook = (contactId) => request(`/api/me/fans/${encodeURIComponent(contactId)}/free-book`, { method: 'POST', auth: true, body: {} })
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
export const myReviews = () => request('/api/me/reviews', { auth: true })
export const addReview = (review) => request('/api/me/reviews', { method: 'POST', auth: true, body: review })
export const editReview = (id, review) => request(`/api/me/reviews/${id}`, { method: 'PUT', auth: true, body: review })
export const removeReview = (id) => request(`/api/me/reviews/${id}`, { method: 'DELETE', auth: true })
