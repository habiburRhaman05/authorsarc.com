import { API_URL } from '@/lib/api-url'
import { request } from '@/lib/http'

export const joinNewsletter = (name, email, page) => request('/api/newsletter', { method: 'POST', body: { name, email, page } })
/** The free tools open after a name and email: gives { pass }. */
export const openResource = (resource, { name, email, ...answers }) => request(`/api/resources/${resource}/open`, { method: 'POST', body: { name, email, ...answers } })
export const templateUrl = (pass) => `${API_URL}/api/resources/6x9-template?pass=${encodeURIComponent(pass)}`
/** Before every download of a barcode or mockup: checks the pass and counts it. */
export const countDownload = (resource, pass, answers) => request(`/api/resources/${resource}/use`, { method: 'POST', body: { ...answers, pass } })
export const sendContactMessage = (data) => request('/api/contact', { method: 'POST', body: data })
