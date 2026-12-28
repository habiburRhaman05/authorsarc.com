import ClientOnly from '@/components/layout/ClientOnly'
import View from '@/features/auth/pages/SetPassword'

export const metadata = { title: 'Set your password', robots: { index: false } }

export default function Page() {
  return <ClientOnly fallback={null}><View /></ClientOnly>
}
