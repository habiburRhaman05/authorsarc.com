import PublicContent from '@/content/PublicContent'
import { getParts } from '@/content/server'
import Landing from '@/features/marketing/pages/Landing'

/** Unknown addresses show the home page. */
export default async function NotFound() {
  return <PublicContent><Landing parts={await getParts('home')} /></PublicContent>
}
