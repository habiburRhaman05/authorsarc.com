import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { BookOpen, CheckCircle2, Circle, LoaderCircle } from 'lucide-react'
import { buildStatus, getSession, setSession } from '@/lib/api'

export default function Building({ onReady }) {
  const [params] = useSearchParams()
  const saved = getSession()
  const email = params.get('email') || saved?.email
  const token = params.get('t') || saved?.token
  const [s, setS] = useState(null)
  const [err, setErr] = useState(false)

  useEffect(() => {
    if (!email) return
    if (params.get('email') && token) setSession({ ...saved, email, token })
    let stop = false
    let timer
    const tick = async () => {
      try {
        const d = await buildStatus({ email, token })
        if (stop) return
        setS(d); setErr(false)
        if (d.stage === 'ready') { if (onReady) setTimeout(() => !stop && onReady(d), 1500); return }
        if (d.stage === 'error') return
      } catch { if (!stop) setErr(true) }
      timer = setTimeout(tick, 4000)
    }
    tick()
    return () => { stop = true; clearTimeout(timer) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [email])

  if (!email) return (
    <main className="grid min-h-screen place-items-center bg-ink px-6 text-center text-white">
      <div><p>We could not find your sign-up.</p><Link className="mt-4 inline-block underline" to="/get-started">Start here</Link></div>
    </main>
  )

  const ready = s?.stage === 'ready'
  const title = ready ? 'Your website is ready' : s?.stage === 'waiting_payment' ? 'Waiting for your payment' : s?.stage === 'error' ? 'We hit a snag' : 'Building your author website'
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-ink px-6 py-16 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(210,80,69,.22),transparent_48%)]" />
      <section className="relative w-full max-w-md" role="status" aria-live="polite">
        <span className="mx-auto grid size-16 place-items-center rounded-2xl border border-white/15 bg-white/10"><BookOpen className="size-7 text-gold" /></span>
        <h1 className="mt-6 text-center font-serif text-4xl">{title}</h1>
        <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-rust to-gold transition-all duration-700" style={{ width: `${s?.percent ?? 0}%` }} /></div>
        <ul className="mt-6 space-y-3">
          {(s?.steps || []).map((x) => (
            <li key={x.label} className="flex items-center gap-3 text-sm">
              {x.done ? <CheckCircle2 className="size-5 text-gold" /> : <Circle className="size-5 text-white/30" />}
              <span className={x.done ? 'text-white' : 'text-white/55'}>{x.label}</span>
            </li>
          ))}
        </ul>
        {s?.stage === 'waiting_payment' && <p className="mt-6 text-center text-sm text-white/65">Haven't paid yet? <Link className="underline" to="/choose-plan">Choose a plan</Link></p>}
        {s?.stage === 'building' && <p className="mt-6 flex items-center justify-center gap-2 text-xs text-white/50"><LoaderCircle className="size-4 animate-spin text-gold" />This usually takes a few minutes. You can keep this page open.</p>}
        {s?.stage === 'error' && <p className="mt-6 text-center text-sm text-white/65">Our team has been notified. Email plottwist@authorsarc.com if this persists.</p>}
        {err && <p className="mt-4 text-center text-xs text-white/50">Reconnecting…</p>}
        {ready && (
          <div className="mt-8 flex flex-col gap-3">
            {s.previewUrl && <a href={s.previewUrl} className="rounded-xl bg-white px-5 py-3 text-center font-semibold text-ink">View my website</a>}
            <Link to="/set-password" className="rounded-xl border border-white/25 px-5 py-3 text-center">Create my login &amp; edit my website</Link>
          </div>
        )}
      </section>
    </main>
  )
}
