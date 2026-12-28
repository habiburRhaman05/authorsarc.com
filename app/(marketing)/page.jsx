import View from '@/features/marketing/pages/Landing'
import { getParts, pageMetadata } from '@/content/server'

export const generateMetadata = () => pageMetadata('home')

export default async function Page() {
  return <View parts={await getParts('home')} />
}
