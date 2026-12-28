import ClientOnly from '@/components/layout/ClientOnly'
import View from '@/features/onboarding/pages/Builder'

export const metadata = { title: 'Builder', robots: { index: false } }

export default function Page() {
  return <ClientOnly><View /></ClientOnly>
}
