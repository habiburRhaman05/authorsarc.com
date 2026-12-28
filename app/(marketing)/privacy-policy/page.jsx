import View from '@/features/marketing/pages/PrivacyPolicy'
import { getParts, pageMetadata } from '@/content/server'

export const generateMetadata = () => pageMetadata('privacy')

export default async function Page() {
  return <View parts={await getParts('privacy')} />
}
