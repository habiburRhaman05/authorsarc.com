import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, Sparkles } from 'lucide-react'
import { SiteHeader } from '@/components/getstarted/Chrome'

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
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState(null)

  const showDevelopmentNotice = () => setNotice({
    title: 'Your dashboard is on its way',
    message: 'The AuthorsARC dashboard and account sign-in are still in development. This preview does not authenticate you, send your details, or save your password.',
  })

  const showPasswordResetNotice = () => setNotice({
    title: 'Password reset is coming soon',
    message: 'Account recovery will be available when AuthorsARC sign-in launches. No reset email has been sent.',
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    showDevelopmentNotice()
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-foreground">
      <SiteHeader />

      <main className="relative mx-auto flex min-h-[calc(100vh-76px)] max-w-6xl items-center justify-center px-4 pb-14 pt-32 sm:px-6 lg:pt-36">
        <div className="pointer-events-none absolute -left-40 top-20 size-[420px] rounded-full bg-rust/10 blur-[120px]" />
        <div className="pointer-events-none absolute -right-36 bottom-10 size-[380px] rounded-full bg-gold/10 blur-[110px]" />

        <section className="relative mx-auto w-full max-w-md">
          <div className="mb-5 flex items-center gap-3 rounded-2xl border border-rust/15 bg-rust/[0.05] px-4 py-3 text-sm text-rustdeep">
            <Sparkles className="size-4 shrink-0" />
            <p><b>Development preview:</b> sign-in is not enabled yet.</p>
          </div>

          <div className="rounded-[2rem] border border-sand bg-white/90 p-6 shadow-[0_30px_90px_-45px_rgba(11,20,38,.35)] backdrop-blur sm:p-9">
            <div className="mb-8">
              <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-rust to-gold text-white shadow-lg shadow-rust/20">
                <LockKeyhole className="size-5" />
              </span>
              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[.2em] text-rust">AuthorsARC account</p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight">Welcome back</h2>
              <p className="mt-2 text-sm text-muted-foreground">Sign in to continue to your author dashboard.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="login-email" className="mb-2 block text-sm font-semibold text-ink">Email address</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-input bg-paper/50 py-3.5 pl-11 pr-4 text-sm text-ink outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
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
                    className="w-full rounded-xl border border-input bg-paper/50 py-3.5 pl-11 pr-12 text-sm text-ink outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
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

              <label className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <input type="checkbox" className="size-4 rounded border-input text-primary focus:ring-primary/30" />
                Remember me
              </label>

              <button type="submit" className="btn-gold flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold">
                Sign in <ArrowRight className="size-4" />
              </button>
            </form>

            <p className="mt-7 border-t border-sand pt-6 text-center text-sm text-muted-foreground">
              New to AuthorsARC? <Link to="/get-started" className="font-semibold text-rust hover:text-rustdeep hover:underline">Get started</Link>
            </p>
          </div>

          <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
            This is a preview form only. Your entries are not sent or stored.
          </p>
        </section>
      </main>

      <footer className="border-t border-sand/80 bg-white/50 px-6 py-5 text-center text-xs text-muted-foreground">
        © 2026 AuthorsARC · <Link to="/contact" className="font-medium hover:text-rust">Need help?</Link>
      </footer>

      {notice && <NoticeDialog notice={notice} onClose={() => setNotice(null)} />}
    </div>
  )
}
