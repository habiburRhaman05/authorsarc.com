import { request, upload } from '@/lib/http'
import { getAuth } from '@/lib/session'

const get = (path) => request(`/api/admin${path}`, { auth: true })
const send = (method, path, body = {}) => request(`/api/admin${path}`, { method, auth: true, body })
const author = (email) => `/authors/${encodeURIComponent(email)}`

export const fetchStats = () => get('/stats')
export const fetchAttention = () => get('/attention')

// Authors
export const fetchAuthors = ({ q = '', status = '', page = 1 } = {}) =>
  get(`/authors?${new URLSearchParams({ page, ...(q ? { q } : {}), ...(status ? { status } : {}) })}`)
export const fetchAuthor = (email) => get(author(email))
export const createLoginLink = (email) => send('POST', `${author(email)}/login-link`)
export const retryBuild = (email) => send('POST', `${author(email)}/retry-build`)
/** Connects a payment made with another email to a waiting author and starts the build. */
export const linkPayment = (email, paidEmail) => send('POST', `${author(email)}/link-payment`, { paidEmail })
export const resyncAuthor = (email, what) => send('POST', `${author(email)}/resync`, { what })
export const setAuthorAccess = (email, patch) => send('POST', `${author(email)}/access`, patch)
export const reactivateAuthor = (email, interval) => send('POST', `${author(email)}/reactivate`, { interval, managed: true })
export const deactivateAuthor = (email) => send('POST', `${author(email)}/deactivate`)
export const setAuthorLogin = (email, disabled) => send('POST', `${author(email)}/login`, { disabled })

// Plans
export const fetchAdminPlans = () => get('/plans')
export const savePlanLink = (planId, interval, paymentUrl) => send('PUT', `/plan-links/${planId}`, { interval, paymentUrl })
export const deletePlanLink = (planId, interval) => request(`/api/admin/plan-links/${planId}/${interval}`, { method: 'DELETE', auth: true })

// Website content. Every change carries the revision it was made on, so nobody overwrites a colleague.
const content = (key) => `/content/${key}`
export const fetchContent = (key) => get(content(key))
export const saveContent = (key, revision, data) => send('PUT', content(key), { revision, data })
export const publishContent = (key, revision) => send('POST', `${content(key)}/publish`, { revision })
export const discardContent = (key, revision) => send('POST', `${content(key)}/discard`, { revision })
export const restoreContent = (key, revision, versionId) => send('POST', `${content(key)}/restore`, { revision, versionId })
export const createPreview = () => send('POST', '/content-preview')
/** Asks this website (not the backend) to show the published texts now instead of within five minutes. */
export const refreshWebsite = () =>
  fetch('/preview/refresh', { method: 'POST', headers: { authorization: `Bearer ${getAuth()?.token}` } }).then((res) => res.ok, () => false)

// Pages: the state of everything that can be edited, the pages the team made, and the trash
export const fetchSite = () => get('/site')
export const createPage = (data) => send('POST', '/pages', { data })
export const takePageOffline = (id) => send('POST', `/pages/${id}/offline`)
export const trashPage = (id) => request(`/api/admin/pages/${id}`, { method: 'DELETE', auth: true })
export const restorePage = (id) => send('POST', `/pages/${id}/restore`)

export const fetchActivity = ({ area = '', before = '' } = {}) => get(`/activity?${new URLSearchParams({ area, before })}`)

// Media library
export const fetchMedia = ({ q = '', kind = '', page = 1 } = {}) => get(`/media?${new URLSearchParams({ q, kind, page })}`)
export const uploadMedia = (file, { width, height }, onProgress) => upload(`/api/admin/media?${new URLSearchParams({ width: width ?? '', height: height ?? '' })}`, file, onProgress)
export const saveMedia = (id, details) => send('PUT', `/media/${id}`, details)
export const removeMedia = (id) => request(`/api/admin/media/${id}`, { method: 'DELETE', auth: true })
export const fetchMediaTrash = () => get('/media/trash')
export const restoreMedia = (id) => send('POST', `/media/${id}/restore`)

// My profile
export const fetchProfile = () => get('/profile')
export const saveProfile = (details) => send('PUT', '/profile', details)
export const uploadProfilePhoto = (file, onProgress) => upload('/api/admin/profile/photo', file, onProgress)
export const removeProfilePhoto = () => request('/api/admin/profile/photo', { method: 'DELETE', auth: true })
export const changeProfileEmail = (email, currentPassword) => send('PUT', '/profile/email', { email, currentPassword })
export const signOutOthers = () => send('POST', '/profile/sign-out-others')

// Team
export const fetchTeam = () => get('/team')
export const inviteMember = (member) => send('POST', '/team', member)
export const updateMember = (id, patch) => send('PUT', `/team/${id}`, patch)
export const createMemberLink = (id) => send('POST', `/team/${id}/link`)
export const cancelInvite = (id) => request(`/api/admin/team/${id}`, { method: 'DELETE', auth: true })
