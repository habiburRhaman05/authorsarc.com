'use client'
import { usePathname } from 'next/navigation'
import { Toaster } from 'sonner'

// Dashboard toasts sit top-right under the top bar; the public site keeps them centred under its header.
export default function AppToaster() {
  const pathname = usePathname() || '/'
  const dash = pathname.startsWith('/dashboard') || pathname.startsWith('/admin')
  return <Toaster position={dash ? 'top-right' : 'top-center'} offset={dash ? 76 : 92} richColors closeButton toastOptions={{ className: 'font-sans' }} />
}
