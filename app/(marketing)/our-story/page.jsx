import View from '@/features/marketing/pages/OurStory'
import { getParts, pageMetadata } from '@/content/server'

export const generateMetadata = () => pageMetadata('ourStory')

export default async function Page() {
  return <View parts={await getParts('ourStory')} />
}
