'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Link, useSearchParams } from '@/lib/router'
import { toast } from 'sonner'
import {
  ArrowLeft, ArrowRight, BookOpen, Calendar, Check, CheckCircle2, Clock, Globe, Hash, Layers,
  Loader2, Lock, Mail, Phone, ShoppingCart, Sparkles, Tag, User,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { Facebook, Instagram, Twitter } from '@/components/layout/BrandIcons'
import { FileField, SelectField, StylePicker, TextAreaField, TextField } from '@/features/onboarding/components/Fields'
import { GsFooter, GsHeader } from '@/components/layout/Chrome'
import { AriaFrame, AriaSays, Body, Eyebrow, Hl, Title } from '@/components/brand/Brand'
import DashboardRedirectLoader from '@/features/onboarding/components/DashboardRedirectLoader'
import { submitGetStarted, lookupIsbn } from '@/features/onboarding/api'
import { setSession } from '@/lib/session'
import { useOffers, useSettings } from '@/content/ContentProvider'
import StartFromPreview from '@/features/onboarding/components/StartFromPreview'
import { pictureFile, readPreview } from '@/features/onboarding/sneakPeek'
import { isValidIsbn, GENRES, STEP_FIELDS, defaultValues, requiredFields, hiddenFields, FIELD_LABELS, resolver } from '@/features/onboarding/schema'

const DRAFT_KEY = 'authorsarc-get-started-draft-v1'
const FILE_KEYS = ['photo', 'cover', 'backCover', 'logo']

const STEPS = [
  { id: 'author', title: 'About you', desc: 'Your author profile', icon: User },
  { id: 'book', title: 'Your book', desc: 'Title, links & cover', icon: BookOpen },
  { id: 'site', title: 'Your website', desc: 'Style & finishing touches', icon: Layers },
]

function SectionHead({ icon: Icon, title, desc }) {
  return (
    <div className="mb-7 flex items-start gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-rust text-white"><Icon className="size-5" /></span>
      <div>
        <h2 className="font-serif text-[28px] font-semibold leading-tight text-ink md:text-[34px]">{title}</h2>
        <p className="mt-1 text-[16px] text-[#6D7078]">{desc}</p>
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

      <div className="mt-6 hidden lg:block">
        <AriaFrame src={`/aria/hiw-${Math.min(step, 2) + 1}.webp`} alt="Aria helping you get started" className="!opacity-100 !transform-none" bare />
        <p className="mt-5 font-serif text-[18px] font-semibold text-ink">What happens next</p>
        <ul className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#6D7078]">
          <li className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-rust text-[12px] font-bold text-white">1</span>Choose your plan. Your free trial starts there.</li>
          <li className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-rust text-[12px] font-bold text-white">2</span>We build your author home from your details.</li>
          <li className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-rust text-[12px] font-bold text-white">3</span>Review it, go live, and grow your ARC.</li>
        </ul>
        <p className="mt-4 flex items-center gap-2 text-[13px] text-[#6D7078]"><Lock className="size-3.5" />Your details are private and never shared.</p>
      </div>
    </aside>
  )
}

/* ---------------- Page ---------------- */
export default function GetStarted() {
  const { contact: { email: supportEmail } } = useSettings()
  const [params] = useSearchParams()
  const [step, setStep] = useState(0)
  const [maxStep, setMaxStep] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [redirecting, setRedirecting] = useState(false)
  const [saved, setSaved] = useState(false)
  const topRef = useRef(null)

  const initial = useMemo(() => {
    let draft = {}
    try { draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}') } catch { /* ignore */ }
    const q = {}
    if (params.get('isbn')) q.isbn = params.get('isbn')
    if (params.get('instagram')) q.instagram = params.get('instagram').replace(/^@/, '')
    return { ...defaultValues, ...draft, ...q, mode: draft.mode === 'prepublished' ? 'prepublished' : 'published', photo: undefined, cover: undefined, backCover: undefined, logo: undefined }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const form = useForm({ resolver, defaultValues: initial, mode: 'onTouched', reValidateMode: 'onChange', shouldFocusError: true })
  const { control, handleSubmit, trigger, setValue, setError, clearErrors, getValues } = form
  const values = useWatch({ control })
  const mode = values.mode

  // Switching published / pre-published: drop the old mode's errors, re-check only what the author already touched.
  const firstMode = useRef(true)
  useEffect(() => {
    if (firstMode.current) { firstMode.current = false; return }
    clearErrors(STEP_FIELDS[1])
    const touched = STEP_FIELDS[1].filter((k) => form.getFieldState(k).isTouched && !hiddenFields(mode).includes(k))
    if (touched.length) trigger(touched)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode])

  // A Sneak Peek preview fills the form, from a pasted link or because the preview itself led here with its details.
  const { templates } = useOffers()
  const [filled, setFilled] = useState(false)
  const fillFrom = async (preview, email) => {
    const found = readPreview(preview, templates.filter((t) => t.status === 'live').map((t) => t.id))
    if (!found) return false
    for (const [name, value] of Object.entries(found.values)) setValue(name, value, { shouldDirty: true })
    const files = await Promise.all(found.pictures.map(async ([name, url]) => [name, await pictureFile(url, name)]))
    for (const [name, file] of files) if (file) setValue(name, file, { shouldDirty: true })
    if (email && !getValues('email')) setValue('email', email, { shouldDirty: true })
    setFilled(true)
    return true
  }
  useEffect(() => {
    if (params.get('title')) fillFrom(new URLSearchParams(window.location.search))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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
    const bad = STEP_FIELDS[step].filter((k) => form.getFieldState(k).invalid)
    const first = form.getFieldState(bad[0]).error?.message
    toast.error(`Please check: ${bad.map((k) => FIELD_LABELS[k] || k).join(', ')}`, { description: first, id: 'gs-invalid' })
  }

  const onInvalid = async (errors) => {
    const keys = Object.keys(errors).filter((k) => !hiddenFields(mode).includes(k))
    // Errors only on fields this mode doesn't show: nothing for the author to fix, so send the form.
    if (keys.length === 0) return onSubmit(getValues())
    const bad = STEP_FIELDS.findIndex((fields) => fields.some((k) => keys.includes(k)))
    if (bad >= 0 && bad !== step) goTo(bad)
    const firstKey = (STEP_FIELDS[bad] || []).find((k) => keys.includes(k)) || keys[0]
    setTimeout(() => { try { form.setFocus(firstKey) } catch { /* not focusable */ } }, 350)
    toast.error(`Please check: ${keys.map((k) => FIELD_LABELS[k] || k).join(', ')}`, { description: errors[firstKey]?.message, id: 'gs-invalid' })
  }

  // ISBN lookup: fills empty book fields once a valid ISBN is typed
  const isbnValue = values.isbn
  useEffect(() => {
    const raw = (isbnValue || '').trim()
    if (!raw || !isValidIsbn(raw)) return
    let cancelled = false
    const id = setTimeout(async () => {
      try {
        const d = await lookupIsbn(raw)
        if (cancelled || !d?.found) return
        const fill = (k, v) => { if (v && !String(getValues(k) ?? '').trim()) setValue(k, v, { shouldDirty: true }) }
        fill('bookTitle', d.title); fill('subtitle', d.subtitle); fill('publisher', d.publisher); fill('description', d.description)
        if (/^\d{4}-\d{2}-\d{2}$/.test(d.publishedDate || '')) fill('publicationDate', d.publishedDate)
        const g = GENRES.find((x) => d.genre && String(x.label ?? x).toLowerCase().includes(String(d.genre).toLowerCase()))
        if (g) fill('genre', g.value ?? g)
        toast.success('Book details found', { description: 'We filled in what we could - please check them.' })
      } catch { /* lookup is optional */ }
    }, 600)
    return () => { cancelled = true; clearTimeout(id) }
  }, [isbnValue, getValues, setValue])

  const onSubmit = async (data) => {
    setSubmitting(true)
    try {
      const send = { ...data }
      hiddenFields(data.mode).forEach((k) => delete send[k])
      const res = await submitGetStarted(send)
      // Came from "Start with Momentum": the plan page opens on Momentum.
      const tier = params.get('tier') === 'momentum' ? 'momentum' : undefined
      setSession({ email: res.email, token: res.token, style: res.style, ...(tier ? { tier } : {}) })
      localStorage.removeItem(DRAFT_KEY)
      window.location.assign(tier ? '/choose-plan?tier=momentum' : '/choose-plan')
    } catch (e) {
      const issues = e.data?.issues
      if (Array.isArray(issues) && issues.length) {
        issues.forEach((i) => setError(i.field, { type: 'server', message: i.message }, { shouldFocus: false }))
        const bad = STEP_FIELDS.findIndex((fields) => issues.some((i) => fields.includes(i.field)))
        if (bad >= 0) goTo(bad)
        toast.error('A few details still need fixing', { description: issues[0].message })
        setSubmitting(false)
        return
      }
      toast.error(e.data?.error && e.status !== 503 ? e.message : 'Something went wrong', { description: e.message || `Please try again, or email ${supportEmail}.` })
      setSubmitting(false)
    }
  }

  const published = mode === 'published'

  if (redirecting) {
    return <DashboardRedirectLoader message="Your author details are ready. Opening your sample dashboard…" />
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-foreground">
      <GsHeader />

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-32 sm:px-6 md:pt-44">
        <>
            <div ref={topRef} className="scroll-mt-28">
              <div className="mx-auto max-w-3xl animate-in fade-in slide-in-from-bottom-3 text-center duration-700">
                <Eyebrow>Chapter one · Tell us</Eyebrow>
                <Title as="h1" className="mt-3 md:text-[62px]">You wrote the book. Let’s build <Hl>what comes next.</Hl></Title>
                <Body className="mx-auto mt-5 max-w-2xl">Share the things you already have: your book title, cover, Amazon link or ISBN, author bio, and a little about you and your work. We take care of the website-building part.</Body>
                <AriaSays className="mt-5">See? You already did most of the homework.</AriaSays>
              </div>
            </div>

            <StartFromPreview onFill={fillFrom} filled={filled} open={params.get('demo') === 'saved'} />

            <Form {...form}>
              <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate className="mt-10 grid gap-6 lg:grid-cols-[300px_1fr] lg:gap-8">
                <Rail step={step} setStep={goTo} maxStep={maxStep} percent={percent} saved={saved} />

                <div className="min-w-0">
                  <div className="overflow-hidden rounded-[36px] border-2 border-black bg-white shadow-[10px_11px_16px_0_rgba(112,112,112,.6)]">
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
                            <TextField name="tiktok" label="TikTok" icon={Globe} placeholder="@yourhandle" />
                            <TextField name="youtube" label="YouTube" icon={Globe} placeholder="youtube.com/@yourchannel" />
                            <TextField name="goodreads" label="Goodreads" icon={BookOpen} placeholder="goodreads.com/yourname" />
                          </div>
                          <FileField name="logo" label="Site logo (optional)" title="Click to upload or drag & drop" hint="Shown in your site header. JPG or PNG. Leave empty and we use your name." />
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
                          <TextAreaField name="shortDescription" label="Short book description" min={0} max={400} rows={3} placeholder="One or two lines that make a reader want to open it…" hint="Shown on your book card. Up to 400 characters." />
                          <div className="grid gap-5 sm:grid-cols-2">
                            <FileField name="cover" label="Front cover" title="Click to upload or drag & drop" hint="Optional. If you upload one, we turn it into a 3D book for your site. Leave it empty and we’ll fetch your cover from your Amazon link." />
                            <FileField name="backCover" label="Back cover" title="Click to upload or drag & drop" hint="Optional. Readers see it when they hover over your book." />
                          </div>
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
                          <Button key="continue" type="button" size="lg" onClick={next}>Continue <ArrowRight /></Button>
                        ) : (
                          <Button key="submit" type="submit" size="lg" disabled={submitting} className="min-w-[180px]">
                            {submitting ? <><Loader2 className="animate-spin" />Sending…</> : <>Submit <Check /></>}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="mt-5 text-center text-xs text-muted-foreground">By submitting you agree to the <a href="#" className="font-medium text-foreground underline underline-offset-2">Terms of Service</a> and <Link to="/privacy-policy" className="font-medium text-foreground underline underline-offset-2">Privacy Policy</Link>.</p>
                </div>
              </form>
            </Form>
        </>
      </main>

      <GsFooter />
    </div>
  )
}
