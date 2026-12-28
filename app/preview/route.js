import { cookies, draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { fetchPreview, PREVIEW_COOKIE } from '@/content/server'

/** Opened from the admin area: shows the unpublished changes in this browser. */
export async function GET(request) {
  const params = new URL(request.url).searchParams
  const token = params.get('token') ?? ''
  const to = params.get('to') ?? '/'
  if (!(await fetchPreview(token).catch(() => null))) return new Response('This preview has ended. Please open a new one from the admin area.', { status: 403 })
  ;(await draftMode()).enable()
  ;(await cookies()).set(PREVIEW_COOKIE, token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 2 * 60 * 60 })
  redirect(/^\/[a-z0-9-]*$/.test(to) ? to : '/')
}
