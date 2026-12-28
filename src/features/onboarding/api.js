import { request } from '@/lib/http'

export const fetchPlans = (email) => request(`/api/plans${email ? `?email=${encodeURIComponent(email)}` : ''}`)
export const lookupIsbn = (isbn) => request(`/api/isbn/${encodeURIComponent(isbn.replace(/[\s-]/g, ''))}`)
export const buildStatus = ({ email, token }) => request(`/api/build-status?email=${encodeURIComponent(email)}${token ? `&t=${encodeURIComponent(token)}` : ''}`)
/** values = form values; photo/cover are File objects (optional). */
export function submitGetStarted(values) {
  const fd = new FormData()
  Object.entries(values).forEach(([k, v]) => {
    if (v === undefined || v === null || v === '') return
    if (v instanceof File) fd.append(k, v, v.name)
    else fd.append(k, String(v))
  })
  return request('/api/get-started', { method: 'POST', form: fd })
}
