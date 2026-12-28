import ClientOnly from '@/components/layout/ClientOnly'
import View from '@/features/onboarding/pages/Building'

export const metadata = { title: 'Building your site', robots: { index: false } }

export default function Page() {
  return <ClientOnly fallback={null}><View /></ClientOnly>
}
