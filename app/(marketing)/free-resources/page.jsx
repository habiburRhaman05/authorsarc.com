import View from '@/features/marketing/pages/FreeResources'
import { getParts, pageMetadata } from '@/content/server'

export const generateMetadata = () => pageMetadata('freeResources')

export default async function Page() {
  return <View parts={await getParts('freeResources')} />
}
