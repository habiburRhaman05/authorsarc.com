import ClientOnly from '@/components/layout/ClientOnly'
import View from '@/features/dashboard/DashboardPage'

export const metadata = { title: 'Dashboard', robots: { index: false } }

export default function Page() {
  return <ClientOnly><View /></ClientOnly>
}
