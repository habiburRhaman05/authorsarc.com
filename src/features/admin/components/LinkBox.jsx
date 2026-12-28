'use client'

import { toast } from 'sonner'
import { Copy } from 'lucide-react'
import { Btn } from '@/components/dashboard/kit'

export async function copyLink(url) {
  try { await navigator.clipboard.writeText(url); toast.success('Link copied') } catch { toast.info('Select the link and copy it by hand') }
}

/** A one-time sign-in link with a copy button. */
export default function LinkBox({ link, children }) {
  return (
    <div className="rounded-2xl border border-gold/40 bg-gold/10 p-4">
      <p className="text-sm text-ink">{children} It works once, for {link.expiresInDays} days.</p>
      <p className="mt-3 select-all break-all rounded-xl bg-white p-3 font-mono text-[11px] leading-relaxed">{link.url}</p>
      <Btn className="mt-3" size="sm" icon={Copy} onClick={() => copyLink(link.url)}>Copy link</Btn>
    </div>
  )
}
