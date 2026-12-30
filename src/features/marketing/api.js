import { API_URL } from '@/lib/api-url'
import { request } from '@/lib/http'

export const joinNewsletter = (name, email) => request('/api/newsletter', { method: 'POST', body: { name, email } })
/** The free tools open after a name and email: gives { pass }. */
export const openResource = (resource, { name, email }) => request(`/api/resources/${resource}/open`, { method: 'POST', body: { name, email } })
export const templateUrl = (pass) => `${API_URL}/api/resources/6x9-template?pass=${encodeURIComponent(pass)}`
/** Before every barcode download: checks the pass and counts it. */
export const countBarcode = (pass) => request('/api/resources/isbn-barcode/use', { method: 'POST', body: { pass } })
export const sendContactMessage = (data) => request('/api/contact', { method: 'POST', body: data })
