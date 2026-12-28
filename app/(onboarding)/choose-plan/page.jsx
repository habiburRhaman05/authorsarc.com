import ClientOnly from '@/components/layout/ClientOnly'
import View from '@/features/onboarding/pages/ChoosePlan'

export const metadata = { title: 'Choose a plan', robots: { index: false } }

export default function Page() {
  return <ClientOnly fallback={null}><View /></ClientOnly>
}
