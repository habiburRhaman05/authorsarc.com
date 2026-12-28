import ClientOnly from '@/components/layout/ClientOnly'
import AdminShell from '@/features/admin/AdminShell'

export const metadata = { title: 'Admin', robots: { index: false } }

export default function Layout({ children }) {
  return <ClientOnly><AdminShell>{children}</AdminShell></ClientOnly>
}
