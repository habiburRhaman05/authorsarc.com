import { revalidateTag } from 'next/cache'
import { CONTENT_TAG } from '@/content/server'
import { API_URL } from '@/lib/api-url'

/** Called after publishing, so visitors see the change at once. Only for a login that may edit content (the backend decides). */
export async function POST(request) {
  const authorization = request.headers.get('authorization') ?? ''
  const allowed = await fetch(`${API_URL}/api/admin/content/settings`, { headers: { authorization }, cache: 'no-store' }).then((res) => res.ok, () => false)
  if (!allowed) return Response.json({ error: 'You do not have access to this.' }, { status: 403 })
  revalidateTag(CONTENT_TAG, { expire: 0 })
  return Response.json({ ok: true })
}
