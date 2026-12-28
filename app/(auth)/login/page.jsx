import ClientOnly from '@/components/layout/ClientOnly'
import View from '@/features/auth/pages/Login'

export const metadata = { title: 'Log in', robots: { index: false } }

export default function Page() {
  return <ClientOnly><View /></ClientOnly>
}
