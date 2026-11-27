import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Link, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import {
  ArrowLeft, ArrowRight, BadgeCheck, BookOpen, Calendar, Check, CheckCircle2, Clock, Globe, Hash, Layers,
  Loader2, Lock, Mail, PartyPopper, Phone, PenLine, Rocket, ShoppingCart, Sparkles, Tag, User, Wand2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { Facebook, Instagram, Twitter } from '@/components/getstarted/BrandIcons'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FileField, SelectField, StylePicker, TextAreaField, TextField } from '@/components/getstarted/Fields'
import { GsFooter, GsHeader } from '@/components/getstarted/Chrome'
import { GENRES, STEP_FIELDS, defaultValues, requiredFields, resolver } from '@/lib/schema'
import { styleOptions } from '@/data'

const DRAFT_KEY = 'authorsarc-get-started-draft-v1'
const FILE_KEYS = ['photo', 'cover']

const STEPS = [
  { id: 'author', title: 'About you', desc: 'Your author profile', icon: User },
  { id: 'book', title: 'Your book', desc: 'Title, links & cover', icon: BookOpen },
  { id: 'site', title: 'Your website', desc: 'Style & finishing touches', icon: Layers },
]

function SectionHead({ icon: Icon, title, desc }) {
  return (
    <div className="mb-7 flex items-start gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-ink text-white shadow-lg shadow-ink/20"><Icon className="size-5" /></span>
      <div>
        <h2 className="font-serif text-[28px] leading-tight md:text-[32px]">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
      </div>
    </div>
  )
}

/* ---------------- Left rail: stepper + progress ---------------- */
function Rail({ step, setStep, maxStep, percent, saved }) {
  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <div className="rounded-3xl border border-sand bg-white/80 p-5 shadow-[0_20px_60px_-30px_rgba(11,20,38,.25)] backdrop-blur">
        <div className="mb-5 flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[.2em] text-muted-foreground">Your progress</p>
          <span className="text-sm font-bold tabular-nums text-ink">{percent}%</span>
        </div>
        <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-sand"><div className="h-full rounded-full bg-gradient-to-r from-rust to-gold transition-all duration-700 ease-out" style={{ width: `${percent}%` }} /></div>
        <ol className="space-y-1">
          {STEPS.map((s, i) => {
            const done = i < step
            const current = i === step
            const reachable = i <= maxStep
            return (
              <li key={s.id}>
                <button
                  type="button"
                  disabled={!reachable}
                  onClick={() => setStep(i)}
                  className={cn('group flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition-all duration-300 disabled:cursor-not-allowed', current ? 'bg-accent' : 'hover:bg-secondary disabled:hover:bg-transparent')}
                >
                  <span className={cn('grid size-9 shrink-0 place-items-center rounded-full border-2 text-sm font-bold transition-all duration-300', done ? 'border-emerald-500 bg-emerald-500 text-white' : current ? 'border-primary bg-primary text-white shadow-lg shadow-primary/30' : 'border-input bg-white text-muted-foreground')}>
                    {done ? <Check className="size-4" strokeWidth={3} /> : i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className={cn('block text-sm font-semibold', current ? 'text-ink' : done ? 'text-ink' : 'text-muted-foreground')}>{s.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">{s.desc}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
        <p className="mt-5 flex items-center gap-2 border-t border-sand pt-4 text-xs text-muted-foreground">
          {saved ? <><CheckCircle2 className="size-4 text-emerald-500" />Draft saved on this device</> : <><Clock className="size-4" />Takes about 5 minutes</>}
        </p>
      </div>

      <div className="mt-4 hidden rounded-3xl bg-gradient-to-br from-forest to-ink p-6 text-white lg:block">
        <p className="flex items-center gap-2 text-sm font-semibold"><Sparkles className="size-4 text-gold" />What happens next</p>
        <ul className="mt-4 space-y-3.5 text-[13px] leading-relaxed text-white/75">
          <li className="flex gap-3"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-white/10 text-[11px] font-bold text-white">1</span>We build your site from your details - usually within one business day.</li>
          <li className="flex gap-3"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-white/10 text-[11px] font-bold text-white">2</span>You get a private preview link to review and request changes.</li>
          <li className="flex gap-3"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-white/10 text-[11px] font-bold text-white">3</span>Approve it and we publish, with hosting and SSL included.</li>
        </ul>
        <p className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-white/60"><Lock className="size-3.5" />Your details are private and never shared.</p>
      </div>
    </aside>
  )
}

/* ---------------- Success ---------------- */
function Success({ values, onReset }) {
  const style = styleOptions.find((s) => s.id === values.style)
  const first = values.fullName.trim().split(' ')[0]
  const rows = [
    ['Author', values.fullName],
    ['Email', values.email],
    ['Book', values.bookTitle || 'To be added'],
    ['Status', values.mode === 'published' ? 'Published' : 'Pre-published'],
    ['Website style', style?.name],
  ]
  return (
    <div className="mx-auto max-w-2xl animate-in fade-in zoom-in-95 duration-700">
      <div className="relative overflow-hidden rounded-[2rem] border border-sand bg-white p-8 text-center shadow-[0_40px_100px_-40px_rgba(11,20,38,.4)] md:p-12">
        <div className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-rust/15 blur-3xl" />
        <div className="relative mx-auto grid size-20 place-items-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-500/30 animate-in zoom-in-50 duration-700"><PartyPopper className="size-9" /></div>
        <h2 className="relative mt-6 font-serif text-4xl leading-tight">Thank you, {first}!</h2>
        <p className="relative mx-auto mt-3 max-w-md text-muted-foreground">We’ve got everything we need. Your author website is on its way - we’ll email <b className="text-foreground">{values.email}</b> with your private preview link.</p>

        <dl className="relative mx-auto mt-8 divide-y divide-sand rounded-2xl border border-sand bg-paper/60 text-left text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-4 px-5 py-3"><dt className="text-muted-foreground">{k}</dt><dd className="truncate font-semibold">{v}</dd></div>
          ))}
        </dl>

        <ol className="relative mx-auto mt-8 grid gap-3 text-left sm:grid-cols-3">
          {[[Rocket, 'We build', 'Within 1 business day'], [Mail, 'You review', 'Private preview link'], [BadgeCheck, 'We publish', 'Hosting & SSL included']].map(([Icon, t, d]) => (
            <li key={t} className="rounded-2xl border border-sand bg-white p-4"><Icon className="size-5 text-primary" /><p className="mt-2 text-sm font-bold">{t}</p><p className="text-xs text-muted-foreground">{d}</p></li>
          ))}
        </ol>

        <div className="relative mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg"><Link to="/">Back to AuthorsARC <ArrowRight /></Link></Button>
          <Button variant="outline" size="lg" onClick={onReset}>Submit another book</Button>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Page ---------------- */
export default function GetStarted() {
  const [params] = useSearchParams()
  const [step, setStep] = useState(0)
  const [maxStep, setMaxStep] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(null)
  const [saved, setSaved] = useState(false)
  const topRef = useRef(null)

  const initial = useMemo(() => {
    let draft = {}
    try { draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}') } catch { /* ignore */ }
    const q = {}
    if (params.get('isbn')) q.isbn = params.get('isbn')
    if (params.get('instagram')) q.instagram = params.get('instagram').replace(/^@/, '')
    return { ...defaultValues, ...draft, ...q, photo: undefined, cover: undefined }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const form = useForm({ resolver, defaultValues: initial, mode: 'onTouched', reValidateMode: 'onChange', shouldFocusError: true })
  const { control, handleSubmit, trigger, setValue, clearErrors, reset, getValues } = form
  const values = useWatch({ control })
  const mode = values.mode

  // progress = required fields filled
  const percent = useMemo(() => {
    const req = requiredFields(mode)
    const filled = req.filter((k) => String(values[k] ?? '').trim() !== '').length
    return Math.round((filled / req.length) * 100)
  }, [values, mode])

  // autosave draft (text fields only)
  useEffect(() => {
    const id = setTimeout(() => {
      const v = { ...getValues() }
      FILE_KEYS.forEach((k) => delete v[k])
      const hasContent = Object.entries(v).some(([k, val]) => k !== 'mode' && String(val ?? '').trim() !== '')
      if (hasContent) { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(v)); setSaved(true) } catch { /* ignore */ } }
    }, 700)
    return () => clearTimeout(id)
  }, [values, getValues])

  const goTo = useCallback((n) => {
    setStep(n)
    setMaxStep((m) => Math.max(m, n))
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, [])

  const next = async () => {
    const ok = await trigger(STEP_FIELDS[step], { shouldFocus: true })
    if (ok) return goTo(step + 1)
    const n = STEP_FIELDS[step].filter((k) => form.getFieldState(k).invalid).length
    toast.error(`Please fix ${n} ${n === 1 ? 'field' : 'fields'} to continue`, { description: 'The highlighted fields need your attention.' })
  }

  const onInvalid = (errors) => {
    const bad = STEP_FIELDS.findIndex((fields) => fields.some((k) => errors[k]))
    if (bad >= 0 && bad !== step) goTo(bad)
    toast.error('A few details still need fixing', { description: 'We’ve taken you to the first field that needs attention.' })
  }

  const onSubmit = async (data) => {
    setSubmitting(true)
    try {
      // TODO: replace with your real endpoint, e.g. await fetch('/api/get-started', { method: 'POST', body })
      const body = new FormData()
      Object.entries(data).forEach(([k, v]) => { if (v !== undefined && v !== '') body.append(k, v) })
      await new Promise((r) => setTimeout(r, 1400))
      console.info('AuthorsARC get-started submission', Object.fromEntries(body.entries()))
      localStorage.removeItem(DRAFT_KEY)
      setDone(data)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch {
      toast.error('Something went wrong', { description: 'Please try again, or email plottwist@authorsarc.com.' })
    } finally {
      setSubmitting(false)
    }
  }

  const resetAll = () => {
    reset({ ...defaultValues })
    setDone(null); setStep(0); setMaxStep(0); setSaved(false)
    window.scrollTo({ top: 0 })
  }

  const published = mode === 'published'

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-foreground">
      <GsHeader />

      <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[520px] overflow-hidden">
        <div className="absolute -left-32 -top-40 size-[520px] rounded-full bg-rust/15 blur-[120px]" />
        <div className="absolute -right-24 top-10 size-[420px] rounded-full bg-forest/10 blur-[120px]" />
        <div className="absolute inset-0 dotbg opacity-60" style={{ maskImage: 'linear-gradient(to bottom, #000, transparent 85%)', WebkitMaskImage: 'linear-gradient(to bottom, #000, transparent 85%)' }} />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-8 pt-32 sm:px-6 md:pt-40">
        {done ? (
          <Success values={done} onReset={resetAll} />
        ) : (
          <>
            <div ref={topRef} className="scroll-mt-28">
              <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-3 duration-700">
                <span className="inline-flex items-center gap-2 rounded-full border border-sand bg-white px-3.5 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm"><Wand2 className="size-3.5 text-primary" />Get started · free preview in minutes</span>
                <h1 className="mt-5 font-serif text-[40px] leading-[1.08] tracking-tight sm:text-5xl md:text-[60px]">You wrote the book.<br /><span className="text-primary">We help with what comes next.</span></h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Tell us about you and your book, pick a style you love, and we’ll build your author website - no code, no plugins.</p>
              </div>

              <div className="mt-9 flex flex-col items-center text-center">
                <Tabs value={mode} onValueChange={(m) => { setValue('mode', m); clearErrors() }}>
                  <TabsList aria-label="Publishing status" className="h-auto">
                    <TabsTrigger value="prepublished"><PenLine className="size-4" />Pre-published</TabsTrigger>
                    <TabsTrigger value="published"><BadgeCheck className="size-4" />Published</TabsTrigger>
                  </TabsList>
                </Tabs>
                <p className="mt-3 text-sm text-muted-foreground">{published ? 'Your book is out. We’ll add your Amazon link and a Buy button.' : 'Still writing or publishing soon? Share what you have - everything can be added later.'}</p>
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate className="mt-10 grid gap-6 lg:grid-cols-[300px_1fr] lg:gap-8">
                <Rail step={step} setStep={goTo} maxStep={maxStep} percent={percent} saved={saved} />

                <div className="min-w-0">
                  <div className="overflow-hidden rounded-[2rem] border border-sand bg-white shadow-[0_30px_90px_-40px_rgba(11,20,38,.35)]">
                    <div key={step} className="p-6 animate-in fade-in slide-in-from-right-4 duration-500 sm:p-9">
                      {step === 0 && (
                        <div className="space-y-6">
                          <SectionHead icon={User} title="Author information" desc="This is what readers see on your About the Author page." />
                          <div className="grid gap-5 sm:grid-cols-2">
                            <TextField name="fullName" label="Full name" required icon={User} placeholder="Sarah Thorne" autoComplete="name" />
                            <TextField name="email" label="Email" required icon={Mail} type="email" placeholder="you@example.com" autoComplete="email" inputMode="email" />
                          </div>
                          <TextField name="phone" label="Phone" icon={Phone} type="tel" placeholder="+1 555 123 4567" autoComplete="tel" inputMode="tel" hint="Only used if we need to reach you about your site." />
                          <TextAreaField name="bio" label="Author biography" required min={40} max={1500} rows={6} placeholder="Write a few sentences about you, your writing and what inspires it…" hint="A few sentences in your own voice work best." />
                          <FileField name="photo" label="Author photo" shape="avatar" title="Click to upload or drag & drop" hint="JPG or PNG, up to 10 MB." />
                          <div className="grid gap-5 sm:grid-cols-2">
                            <TextField name="website" label="Author website" icon={Globe} placeholder="yourname.com" autoComplete="url" />
                            <TextField name="facebook" label="Facebook" icon={Facebook} placeholder="facebook.com/yourname" />
                            <TextField name="instagram" label="Instagram" icon={Instagram} placeholder="@yourhandle" />
                            <TextField name="twitter" label="X / Twitter" icon={Twitter} placeholder="@yourhandle" />
                          </div>
                        </div>
                      )}

                      {step === 1 && (
                        <div className="space-y-6">
                          <SectionHead icon={BookOpen} title="Book information" desc={published ? 'We use this for your book page and your Buy on Amazon button.' : 'Share what you have today. Anything you skip can be added when it is ready.'} />
                          <TextField name="bookTitle" label="Book title" required={published} icon={BookOpen} placeholder="Carry On" />
                          <TextField name="subtitle" label="Book subtitle" icon={Tag} placeholder="A novel of wartime London" />
                          <div className="grid gap-5 sm:grid-cols-2">
                            <SelectField name="genre" label="Book genre / category" required={published} placeholder="Choose a genre" options={GENRES} />
                            {published ? (
                              <TextField name="publisher" label="Publisher name" required icon={Layers} placeholder="Self-published" hint="“Self-published” is fine." />
                            ) : (
                              <TextField name="expectedDate" label="Expected release date" icon={Calendar} type="date" />
                            )}
                          </div>
                          {published && (
                            <div className="grid gap-5 sm:grid-cols-2">
                              <TextField name="publicationDate" label="Publication date" icon={Calendar} type="date" max={new Date().toISOString().slice(0, 10)} />
                              <TextField name="isbn" label="ISBN" icon={Hash} placeholder="978-0-00-000000-0" inputMode="text" hint="10 or 13 digits - we check it for you." />
                            </div>
                          )}
                          <TextField
                            name="amazonUrl"
                            label={published ? 'Amazon book URL' : 'Pre-order link'}
                            required={published}
                            icon={ShoppingCart}
                            placeholder="amazon.com/dp/…"
                            autoComplete="off"
                            hint={published ? 'Open your book on Amazon and copy the address from the browser bar.' : 'If you add a live Amazon link, your site switches to the published version.'}
                          />
                          <TextAreaField name="description" label="Book description" required={published} min={published ? 50 : 0} max={2500} rows={6} placeholder="Paste the text from your back cover or Amazon page…" hint="The text from the back cover is a good start." />
                          <FileField name="cover" label="Book cover" title="Click to upload or drag & drop" hint="Optional. If you upload one, we turn it into a 3D book for your site. Leave it empty and we’ll fetch your cover from your Amazon link." />
                        </div>
                      )}

                      {step === 2 && (
                        <div className="space-y-7">
                          <SectionHead icon={Layers} title="Website preferences" desc="Pick the look for your site - you can switch styles any time." />
                          <StylePicker />
                          <TextField name="tagline" label="Tagline / motto" icon={Sparkles} placeholder="One line that sums up you or your book" hint="Shown under your name on your homepage." maxLength={140} />
                          <TextAreaField name="extra" label="Additional information" max={1500} rows={4} placeholder="Anything else we should know? Colours you love, sites you admire, links to share…" />
                        </div>
                      )}
                    </div>

                    {/* action bar */}
                    <div className="sticky bottom-0 z-20 flex flex-col-reverse items-stretch gap-3 border-t border-sand bg-white/90 px-6 py-4 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:px-9">
                      <Button type="button" variant="ghost" onClick={() => goTo(step - 1)} className={cn(step === 0 && 'invisible')}><ArrowLeft />Back</Button>
                      <div className="flex items-center justify-end gap-4 [&>button]:w-full sm:[&>button]:w-auto">
                        <span className="hidden text-xs text-muted-foreground sm:block">Step {step + 1} of {STEPS.length}</span>
                        {step < STEPS.length - 1 ? (
                          <Button type="button" size="lg" onClick={next}>Continue <ArrowRight /></Button>
                        ) : (
                          <Button type="submit" size="lg" disabled={submitting} className="min-w-[180px]">
                            {submitting ? <><Loader2 className="animate-spin" />Sending…</> : <>Submit <Check /></>}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="mt-5 text-center text-xs text-muted-foreground">By submitting you agree to the <a href="#" className="font-medium text-foreground underline underline-offset-2">Terms of Service</a> and <a href="#" className="font-medium text-foreground underline underline-offset-2">Privacy Policy</a>.</p>
                </div>
              </form>
            </Form>
          </>
        )}
      </main>

      <GsFooter />
    </div>
  )
}
