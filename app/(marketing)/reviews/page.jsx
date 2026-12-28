import View from '@/features/marketing/pages/Reviews'
import { getParts, pageMetadata } from '@/content/server'

export const generateMetadata = () => pageMetadata('reviews')

export default async function Page() {
  return <View parts={await getParts('reviewsPage')} />
}
