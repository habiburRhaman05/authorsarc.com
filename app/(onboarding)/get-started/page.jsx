import ClientOnly from '@/components/layout/ClientOnly'
import View from '@/features/onboarding/pages/GetStarted'

export const metadata = { title: 'Get Started', robots: { index: false } }

export default function Page() {
  return <ClientOnly><View /></ClientOnly>
}
