import View from '@/features/marketing/pages/HowItWorks'
import { getParts, pageMetadata } from '@/content/server'

export const generateMetadata = () => pageMetadata('howItWorks')

export default async function Page() {
  return <View parts={await getParts('howItWorks')} />
}
