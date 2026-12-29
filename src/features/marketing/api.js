import { API_URL } from '@/lib/api-url'
import { request } from '@/lib/http'

export const joinNewsletter = (name, email) => request('/api/newsletter', { method: 'POST', body: { name, email } })
export const TEMPLATE_URL = `${API_URL}/api/resources/6x9-template`
export const sendContactMessage = (data) => request('/api/contact', { method: 'POST', body: data })
