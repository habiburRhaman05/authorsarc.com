'use client'

import { useEffect, useState } from 'react'
import { Link, useSearchParams } from '@/lib/router'
import { CheckCircle2, Circle, LoaderCircle } from 'lucide-react'
import { buildStatus } from '@/features/onboarding/api'
import { getSession, setSession } from '@/lib/session'
import { useSettings } from '@/content/ContentProvider'
import { AriaFrame, AriaSays, Eyebrow, CtaButton, GhostButton } from '@/components/brand/Brand'

export default function Building({ onReady }) {
  const { contact: { email: supportEmail } } = useSettings()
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
    <main className="grid min-h-screen place-items-center bg-paper px-6 text-center text-ink">
      <div><p className="font-serif text-[24px] font-semibold">We could not find your sign-up.</p><Link className="mt-4 inline-block font-serif font-semibold text-rust underline" to="/get-started">Start here</Link></div>
    </main>
  )

  const ready = s?.stage === 'ready'
  const title = ready ? 'Your website is ready' : s?.stage === 'waiting_payment' ? 'Waiting for your payment' : s?.stage === 'error' ? 'We hit a snag' : 'Building your author home'
  const busy = !ready && s?.stage !== 'error'
  const current = busy ? (s?.steps || []).findIndex((x) => !x.done) : -1
  const pill = 'rounded-full px-6 py-3.5 text-center font-serif text-[16px] font-semibold transition hover:-translate-y-0.5'
  return (
    <main className="min-h-screen bg-paper px-5 py-16 text-ink md:py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
        <AriaFrame src={ready ? '/aria/hiw-4.webp' : '/aria/hiw-3.webp'} alt="Aria building your author website" className="!opacity-100 !transform-none mx-auto w-full max-w-[420px]" bare />
        <section className="w-full" role="status" aria-live="polite">
          <Eyebrow>{ready ? 'Chapter four · Go live' : 'Chapter three · We build'}</Eyebrow>
          <h1 className="mt-2 flex items-center gap-4 font-serif text-[36px] font-semibold leading-tight md:text-[46px]">{busy && <LoaderCircle aria-hidden className="size-9 shrink-0 animate-spin text-rust md:size-11" strokeWidth={2.5} />}<span>{title}</span></h1>
          <AriaSays className="mt-3">{ready ? 'One last proofread. Authors love those, right?' : 'You write books. I’ll wrestle with the website.'}</AriaSays>
          <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-[#EDE6DA]"><div className="h-full rounded-full bg-rust transition-all duration-700" style={{ width: `${s?.percent ?? 0}%` }} /></div>
          <ul className="mt-6 space-y-3">
            {(s?.steps || []).map((x, i) => (
              <li key={x.label} className="flex items-center gap-3 text-[17px]">
                {x.done ? <CheckCircle2 className="size-5 text-rust" /> : i === current ? <LoaderCircle aria-hidden className="size-5 animate-spin text-rust" /> : <Circle className="size-5 text-ink/25" />}
                <span className={x.done ? 'text-ink' : i === current ? 'font-semibold text-ink' : 'text-[#6D7078]'}>{x.label}</span>
              </li>
            ))}
          </ul>
          {s?.stage === 'waiting_payment' && <p className="mt-6 text-[16px] text-[#6D7078]">Haven't paid yet? <Link className="font-semibold text-rust underline" to="/choose-plan">Choose a plan</Link></p>}
          {s?.stage === 'building' && <p className="mt-6 flex items-center gap-2 text-[15px] text-[#6D7078]"><LoaderCircle className="size-4 animate-spin text-rust" />This usually takes a few minutes. You can keep this page open.</p>}
          {s?.stage === 'error' && <p className="mt-6 text-[16px] text-[#6D7078]">Our team has been notified. Email {supportEmail} if this persists.</p>}
          {err && <p className="mt-4 text-[14px] text-[#6D7078]">Reconnecting…</p>}
          {ready && (
            <div className="mt-8 flex flex-col gap-3">
              {s.previewUrl && <CtaButton href={s.previewUrl}>View my website</CtaButton>}
              <GhostButton to="/set-password">Create my login &amp; edit my website</GhostButton>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
