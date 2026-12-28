import { API_URL } from '@/lib/api-url'
import { clearAuth, getAuth } from '@/lib/session'

export { API_URL as BASE }

/** One call to the backend. Every feature has its own api.js that uses this. Throws an Error with .status and .data. */
export async function request(path, { method = 'GET', body, auth = false, form } = {}) {
  const headers = {}
  if (body !== undefined) headers['content-type'] = 'application/json'
  if (auth) {
    const token = getAuth()?.token
    if (token) headers.authorization = `Bearer ${token}`
  }
  const res = await fetch(`${API_URL}${path}`, { method, headers, body: form ?? (body !== undefined ? JSON.stringify(body) : undefined) })
  let data = null
  try { data = await res.json() } catch { /* no body */ }
  if (!res.ok) throw failure(res.status, data, auth)
  return data
}

/** The error for a refused call; also tells the app when the login ended or a plan does not cover the page. */
function failure(status, data, auth) {
  if (auth && status === 401) clearAuth()
  // Plan cancelled or trial over: the server refuses everything but the plan screen. Tell the dashboard to show the lock.
  if (auth && status === 403 && data?.locked) window.dispatchEvent(new Event('authorsarc-locked'))
  // A Momentum feature on a Foundation plan: the server refused it (402). The dashboard shows the upgrade screen.
  if (auth && status === 402 && data?.code === 'premium_required') window.dispatchEvent(new CustomEvent('authorsarc-premium', { detail: data.feature }))
  return Object.assign(new Error(data?.error || `Request failed (${status})`), { data, status })
}

/** Sends one file as a signed-in user and reports how far it is: onProgress(0…1). fetch cannot do that, so this uses XHR. */
export function upload(path, file, onProgress) {
  return new Promise((resolve, reject) => {
    const form = new FormData()
    form.append('file', file, file.name)
    const xhr = new XMLHttpRequest()
    xhr.open('POST', `${API_URL}${path}`)
    xhr.setRequestHeader('authorization', `Bearer ${getAuth()?.token}`)
    xhr.responseType = 'json'
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress?.(e.loaded / e.total)
    xhr.onload = () => (xhr.status < 300 ? resolve(xhr.response) : reject(failure(xhr.status, xhr.response, true)))
    xhr.onerror = () => reject(new Error('The upload was interrupted. Please check your connection and try again.'))
    xhr.send(form)
  })
}
