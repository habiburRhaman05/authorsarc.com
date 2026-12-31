import View from '@/features/marketing/pages/BookMockup'
import { pageMetadata } from '@/content/server'

export const generateMetadata = () => pageMetadata('mockup')

export default function Page() {
  return <View />
}
