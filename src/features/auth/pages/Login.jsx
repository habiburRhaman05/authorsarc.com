'use client'

import { InkFill } from '@/components/brand/ButtonEffects'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from '@/lib/router'
import { Eye, EyeOff, Loader2, LockKeyhole, Mail, Sparkles } from 'lucide-react'
import { homeOf } from '@/features/auth/auth'
import { login } from '@/features/auth/api'
import { SiteHeader } from '@/components/layout/Chrome'
import { AriaFrame } from '@/components/brand/Brand'
import { useSettings } from '@/content/ContentProvider'

function NoticeDialog({ notice, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-sand bg-paper p-0 text-ink shadow-[0_35px_100px_-30px_rgba(11,20,38,.55)] backdrop:bg-ink/50 backdrop:backdrop-blur-sm"
    >
      <div className="p-7 sm:p-8">
        <span className="grid size-12 place-items-center rounded-2xl bg-rust/10 text-rust"><Sparkles className="size-6" /></span>
        <h2 className="mt-5 font-serif text-3xl">{notice.title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{notice.message}</p>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="btn-gold mt-7 w-full rounded-xl px-5 py-3 text-sm font-semibold"
        >
          Got it
        </button>
      </div>
    </dialog>
  )
}

export default function Login() {
  const { contact: { email: supportEmail } } = useSettings()
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const [params] = useSearchParams()

  const showPasswordResetNotice = () => setNotice({
    title: 'Reset your password',
    message: `Email ${supportEmail} from the address you signed up with and we will send you a secure link to choose a new password.`,
  })

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setBusy(true); setError('')
    try {
      const user = await login(String(form.get('email') || ''), String(form.get('password') || ''))
      const next = params.get('next') || ''
      const safeNext = next.startsWith('/') && !next.startsWith('//') ? next : ''
      const home = homeOf(user)
      navigate(safeNext && safeNext.startsWith(home) ? safeNext : home, { replace: true })
    } catch (e) {
      setError(e.message)
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-foreground">
      <SiteHeader />

      <main className="relative mx-auto flex min-h-[calc(100dvh-53px)] max-w-6xl items-center justify-center px-4 pb-6 pt-24 sm:px-6 lg:pt-28">
        <div className="grid w-full items-center gap-10 lg:grid-cols-2">
        <div className="hidden lg:block">
          <AriaFrame src="/aria/desk.webp" alt="Aria at her writing desk" caption="Welcome back. Your readers missed you." className="!opacity-100 !transform-none mx-auto max-w-[360px]" imgClass="aspect-[4/5] max-h-[58vh]" />
        </div>
        <section className="relative mx-auto w-full max-w-md">

          <div className="rounded-[28px] border-2 border-black bg-white p-5 shadow-[8px_9px_14px_0_rgba(112,112,112,.45)] sm:rounded-[32px] sm:p-7">
            <div className="mb-5">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-full bg-rust text-white">
                  <LockKeyhole className="size-4" />
                </span>
                <p className="text-[12px] font-bold uppercase tracking-[2.5px] text-rust">AuthorsARC account</p>
              </div>
              <h1 className="mt-3 font-serif text-[30px] font-semibold leading-tight text-ink sm:text-[34px]">Welcome <span className="text-rust">back.</span></h1>
              <p className="mt-1 text-sm text-muted-foreground">Sign in to continue to your author dashboard.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="login-email" className="mb-1.5 block text-sm font-semibold text-ink">Email address</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-input bg-paper/50 py-3 pl-11 pr-4 text-sm text-ink outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-3">
                  <label htmlFor="login-password" className="block text-sm font-semibold text-ink">Password</label>
                  <button type="button" onClick={showPasswordResetNotice} className="text-xs font-semibold text-rust hover:text-rustdeep hover:underline">
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                    className="w-full rounded-xl border border-input bg-paper/50 py-3 pl-11 pr-12 text-sm text-ink outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground transition hover:bg-sand/70 hover:text-ink"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              {params.get('cancelled') === '1' && !error && <p role="status" className="rounded-xl border border-sand bg-paper px-4 py-3 text-sm text-ink">Your AuthorsARC subscription has been cancelled, so your dashboard is closed. Want to come back? Email <a className="font-semibold text-rust underline" href={`mailto:${supportEmail}`}>{supportEmail}</a>.</p>}
              {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

              <button type="submit" disabled={busy} className="btn-ink w-full font-serif text-[16px] font-semibold disabled:opacity-70">
                {busy ? <Loader2 className="mx-auto size-5 animate-spin" /> : <InkFill>Sign in</InkFill>}
              </button>
            </form>

            <p className="mt-5 border-t border-sand pt-4 text-center text-sm text-muted-foreground">
              New to AuthorsARC? <Link to="/get-started" className="font-semibold text-rust hover:text-rustdeep hover:underline">Get started</Link>
            </p>
          </div>

        </section>
        </div>
      </main>

      <footer className="border-t border-sand/80 bg-white/50 px-6 py-4 text-center text-xs text-muted-foreground">
        © 2026 AuthorsARC · <Link to="/contact" className="font-medium hover:text-rust">Need help?</Link>
      </footer>

      {notice && <NoticeDialog notice={notice} onClose={() => setNotice(null)} />}
    </div>
  )
}
