// What the browser keeps between visits: the sign-up in progress and the login.
const SESSION_KEY = 'authorsarc-session-v1' // sign-up in progress: { email, token (one-time setup), style }
const AUTH_KEY = 'authorsarc-auth-v1' // signed in: { token, user: { email, role, name } }

const read = (key) => { try { return JSON.parse(localStorage.getItem(key) || 'null') } catch { return null } }

export const getSession = () => read(SESSION_KEY)
export const setSession = (s) => localStorage.setItem(SESSION_KEY, JSON.stringify(s))
export const clearSession = () => localStorage.removeItem(SESSION_KEY)
export const getAuth = () => read(AUTH_KEY)
export const setAuth = (a) => { localStorage.setItem(AUTH_KEY, JSON.stringify(a)); window.dispatchEvent(new Event('authorsarc-auth')) }
export const clearAuth = () => { localStorage.removeItem(AUTH_KEY); window.dispatchEvent(new Event('authorsarc-auth')) }
