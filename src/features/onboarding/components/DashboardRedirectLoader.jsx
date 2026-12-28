'use client'

import { useEffect } from 'react'
import { useNavigate } from '@/lib/router'
import { BookOpen, LoaderCircle } from 'lucide-react'

export default function DashboardRedirectLoader({ message }) {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => navigate('/dashboard', { replace: true }), 1800)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-ink px-6 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(210,80,69,.22),transparent_48%)]" />
      <section className="relative w-full max-w-md text-center" role="status" aria-live="polite">
        <span className="mx-auto grid size-16 place-items-center rounded-2xl border border-white/15 bg-white/10 shadow-xl">
          <BookOpen className="size-7 text-gold" />
        </span>
        <p className="mt-7 text-[11px] font-semibold uppercase tracking-[.22em] text-white/55">AuthorsARC demo</p>
        <h1 className="mt-3 font-serif text-4xl">Preparing your dashboard</h1>
        <p className="mt-3 text-sm text-white/65">{message}</p>
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-white/45">
          <LoaderCircle className="size-4 animate-spin text-gold" />
          This preview does not authenticate or save account details.
        </div>
      </section>
    </main>
  )
}
