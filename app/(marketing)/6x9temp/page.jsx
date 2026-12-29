import View from '@/features/marketing/pages/BookTemplate'
import { pageMetadata } from '@/content/server'

export const generateMetadata = () => pageMetadata('template')

export default function Page() {
  return <View />
}
