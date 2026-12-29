import { request } from '@/lib/http'

export const fetchPlans = (email) => request(`/api/plans${email ? `?email=${encodeURIComponent(email)}` : ''}`)
export const lookupIsbn = (isbn) => request(`/api/isbn/${encodeURIComponent(isbn.replace(/[\s-]/g, ''))}`)
export const buildStatus = ({ email, token }) => request(`/api/build-status?email=${encodeURIComponent(email)}${token ? `&t=${encodeURIComponent(token)}` : ''}`)
/** The demo saved with this email, as the parameters of its link. */
export const findDemo = (email) => request('/api/demo', { method: 'POST', body: { email } })
/** "I paid with another email": our team then connects that payment to this sign-up. */
export const reportPaidEmail = ({ email, token, paidEmail }) => request('/api/build-status/paid-email', { method: 'POST', body: { email, t: token, paidEmail } })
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
