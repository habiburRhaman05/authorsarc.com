import View from '@/features/marketing/pages/Contact'
import { getParts, pageMetadata } from '@/content/server'

export const generateMetadata = () => pageMetadata('contact')

export default async function Page() {
  return <View parts={await getParts('contact')} />
}
