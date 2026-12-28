import View from '@/features/marketing/pages/Pricing'
import { getParts, pageMetadata } from '@/content/server'

export const generateMetadata = () => pageMetadata('pricing')

export default async function Page() {
  return <View parts={await getParts('pricingPage')} />
}
