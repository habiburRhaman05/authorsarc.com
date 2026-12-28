import { request } from '@/lib/http'

export const joinNewsletter = (name, email) => request('/api/newsletter', { method: 'POST', body: { name, email } })
export const sendContactMessage = (data) => request('/api/contact', { method: 'POST', body: data })
