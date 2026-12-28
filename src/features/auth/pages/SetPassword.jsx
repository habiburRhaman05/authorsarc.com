'use client'

import { InkFill } from '@/components/brand/ButtonEffects'
import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from '@/lib/router'
import { KeyRound, Loader2 } from 'lucide-react'
import { SiteHeader } from '@/components/layout/Chrome'
import { getSession } from '@/lib/session'
import { homeOf } from '@/features/auth/auth'
import { setPassword } from '@/features/auth/api'
import { AriaFrame } from '@/components/brand/Brand'

const problem = (p) => {
  if (p.length < 10) return 'Use at least 10 characters.'
  if (!/[a-zA-Z]/.test(p) || !/\d/.test(p)) return 'Use letters and at least one number.'
  return ''
}

/** Choose a password: first time after sign-up (setup token) or from a reset link. */
export default function SetPassword() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const session = getSession()
  const email = params.get('email') || session?.email || ''
  const token = params.get('t') || session?.token || ''
  const [pw, setPw] = useState('')
  const [pw2, setPw2] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    const p = problem(pw) || (pw !== pw2 ? 'The two passwords do not match.' : '')
    if (p) return setError(p)
    setBusy(true); setError('')
    try {
      const user = await setPassword(email, token, pw)
      navigate(user.role === 'author' ? '/dashboard?tab=website' : homeOf(user), { replace: true })
    } catch (err) {
      setError(err.message); setBusy(false)
    }
  }

  const input = 'w-full rounded-xl border border-input bg-paper/50 px-4 py-3.5 text-sm outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10'
  return (
    <div className="min-h-screen bg-paper">
      <SiteHeader />
      <main className="mx-auto grid max-w-5xl items-center gap-12 px-4 pb-20 pt-32 md:pt-40 lg:grid-cols-2">
        <div className="hidden lg:block">
          <AriaFrame src="/aria/hiw-4.webp" alt="Aria giving the website a final read-through" caption="One last step, then your author home is yours." className="!opacity-100 !transform-none mx-auto max-w-[420px]" bare />
        </div>
        <section className="mx-auto w-full max-w-md rounded-[36px] border-2 border-black bg-white p-7 shadow-[10px_11px_16px_0_rgba(112,112,112,.6)] sm:p-9">
          <span className="grid size-12 place-items-center rounded-full bg-rust text-white"><KeyRound className="size-5" /></span>
          <h1 className="mt-6 font-serif text-[38px] font-semibold leading-tight text-ink">Choose your <span className="text-rust">password.</span></h1>
          {!email || !token ? (
            <p className="mt-4 text-sm text-muted-foreground">This link is incomplete. <Link className="font-semibold text-rust underline" to="/login">Go to sign in</Link></p>
          ) : (
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <p className="text-sm text-muted-foreground">For <b className="text-ink">{email}</b>. You will use it to sign in to your dashboard.</p>
              <input type="password" autoComplete="new-password" placeholder="New password (10+ characters, with a number)" value={pw} onChange={(e) => setPw(e.target.value)} className={input} required />
              <input type="password" autoComplete="new-password" placeholder="Type it again" value={pw2} onChange={(e) => setPw2(e.target.value)} className={input} required />
              {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
              <button type="submit" disabled={busy} className="btn-ink w-full font-serif text-[16px] font-semibold disabled:opacity-70">
                {busy ? <Loader2 className="mx-auto size-5 animate-spin" /> : <InkFill>Save and continue</InkFill>}
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  )
}
