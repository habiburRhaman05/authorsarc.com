import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { ArrowUpRight, CheckCircle2, Copy, Loader2, Mail, Phone, Send, Sparkles } from 'lucide-react'
import { Form } from '@/components/ui/form'
import { TextAreaField, TextField } from '@/components/getstarted/Fields'
import { GsFooter, SiteHeader } from '@/components/getstarted/Chrome'
import { Body, CtaButton, Eyebrow, GhostButton, Hl, PageHero, Title } from '@/components/home/Brand'
import { sendContactMessage } from '@/lib/api'
import useReveal from '@/hooks/useReveal'

/* Wording from authorsarc.com/contact (the client's own page). */
const EMAIL = 'plottwist@authorsarc.com'
const PHONE = '+1 919-822-9119'

const schema = z.object({
  firstName: z.string().trim().max(60),
  lastName: z.string().trim().max(60),
  phone: z.string().trim().refine((v) => v === '' || /^[+()\d\s.-]{7,20}$/.test(v), 'Enter a valid phone number, e.g. +1 555 123 4567'),
  email: z.string().trim().min(1, 'Your email is required').email('That email address doesn’t look right'),
  message: z.string().trim().min(5, 'Write a short message').max(2000, 'Please keep your message under 2,000 characters'),
})
const defaults = { firstName: '', lastName: '', phone: '', email: '', message: '' }

function Way({ icon: Icon, label, value, href, cta, onCta, children }) {
  return (
    <div className="reveal group relative flex flex-col overflow-hidden rounded-[30px] border border-black/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-rust/40 hover:shadow-[0_30px_70px_-40px_rgba(240,91,69,.6)] md:p-9">
      <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-rust/10 blur-2xl transition duration-500 group-hover:scale-150" />
      <div className="relative flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-rust to-[#F08A4B] text-white shadow-[0_10px_22px_-10px_rgba(240,91,69,.9)]"><Icon className="size-5" /></span>
        <span className="text-[13px] font-bold uppercase tracking-[2.5px] text-rust">{label}</span>
      </div>
      <a href={href} className="relative mt-5 block break-all font-serif text-[26px] font-semibold leading-tight text-ink transition hover:text-rust md:text-[32px]">{value}</a>
      <Body className="relative mt-3 flex-1 md:text-[17px]">{children}</Body>
      <div className="relative mt-6 flex flex-wrap gap-2">
        <a href={href} className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 font-serif text-[15px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-black">{cta}<ArrowUpRight className="size-4" /></a>
        {onCta && <button type="button" onClick={onCta} className="inline-flex h-11 items-center gap-2 rounded-full border border-black/15 bg-white px-5 font-serif text-[15px] font-semibold text-ink transition hover:border-rust/50"><Copy className="size-4" />Copy</button>}
      </div>
    </div>
  )
}

const STARTERS = ['I published my book. Now what?', 'How do I get started?', 'Can I use my own domain?', 'What do I need to build my site?', 'Tell me about adding more books']

export default function Contact() {
  useReveal()
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const form = useForm({ resolver: zodResolver(schema), defaultValues: defaults, mode: 'onTouched' })
  const { handleSubmit, reset, formState: { isSubmitting } } = form

  const copyEmail = () => navigator.clipboard?.writeText(EMAIL).then(() => toast.success('Email copied'), () => toast.error('Could not copy'))
  const fillMessage = (text) => {
    form.setValue('message', text, { shouldDirty: true, shouldValidate: true })
    document.querySelector('textarea[name=message]')?.focus()
  }

  const onSubmit = async (data) => {
    setError('')
    try {
      await sendContactMessage(data)
      setSent(true)
      reset(defaults)
    } catch (e) {
      setError(e?.message || `We couldn’t send your message right now. Please email ${EMAIL}.`)
    }
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <SiteHeader />

      <PageHero eyebrow="Let’s talk" title={<>Questions? We’re here for the <Hl>next chapter.</Hl></>} image="/aria/stage.webp" alt="Aria ready to help" imgClass="aspect-[4/5]">
        <Body className="mt-5">Whether you have a question about AuthorsARC, your website, publishing, marketing, or you’re just trying to figure out what comes next, reach out. We’re happy to help.</Body>
      </PageHero>

      <section className="relative overflow-hidden bg-[#F2EADD] px-5 py-20 md:py-24">
        <div aria-hidden className="pointer-events-none absolute -left-24 top-10 size-[360px] rounded-full bg-rust/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <div className="reveal mx-auto max-w-2xl text-center">
            <Eyebrow>Get in touch</Eyebrow>
            <Title className="mt-2">Pick your favorite way to <Hl>reach us.</Hl></Title>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Way icon={Phone} label="Phone" value={PHONE} href="tel:+19198229119" cta="Call now">Give us a call and you’ll meet Aria, our AuthorsARC virtual assistant. She can help answer questions, point you in the right direction, and make sure your message gets where it needs to go.</Way>
            <Way icon={Mail} label="Email" value={EMAIL} href={`mailto:${EMAIL}`} cta="Write to us" onCta={copyEmail}>Prefer email? Plot twist: we have one of those too.</Way>
          </div>
          <div className="reveal mx-auto mt-10 flex max-w-2xl items-center gap-4 rounded-[28px] border border-black/10 bg-white p-4 pr-6 shadow-[0_20px_50px_-34px_rgba(25,26,34,.5)]">
            <img src="/aria/aria-guide.webp" alt="Aria" loading="lazy" className="size-16 shrink-0 rounded-full border-2 border-black bg-[#FFF3EA] object-cover object-top" />
            <p className="font-serif text-[17px] font-semibold italic leading-snug text-rust md:text-[20px]">“Yes, I really answer the phone. No, I don’t get coffee breaks.” <span className="not-italic text-ink">Aria 👓</span></p>
          </div>
        </div>
      </section>

      <section id="message" className="relative scroll-mt-20 overflow-hidden bg-paper px-5 py-20 md:py-24">
        <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 size-[420px] rounded-full bg-gold/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
          <div className="reveal-l lg:sticky lg:top-28">
            <Eyebrow>Send a message</Eyebrow>
            <Title className="mt-2">Send us a <Hl>note.</Hl></Title>
            <Body className="mt-4">Tell us what’s on your mind and we’ll get back to you as soon as we can.</Body>
            <div className="mt-8 rounded-[28px] border border-black/10 bg-white p-6">
              <p className="flex items-center gap-2 font-serif text-[22px] font-semibold text-ink"><Sparkles className="size-5 text-rust" />Not sure what to ask?</p>
              <Body className="mt-2 md:text-[17px]">That’s okay. Tap one to start your message:</Body>
              <div className="mt-4 flex flex-wrap gap-2">
                {STARTERS.map((t) => (
                  <button key={t} type="button" onClick={() => fillMessage(t)} className="rounded-full border border-black/10 bg-[#FFF3EA] px-3.5 py-1.5 text-left text-[14px] font-medium text-ink transition hover:border-rust/50 hover:bg-white">{t}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="reveal-r relative">
            <div aria-hidden className="absolute -inset-px rounded-[34px] bg-gradient-to-br from-rust/50 via-gold/40 to-rust/10" />
            <div className="relative rounded-[32px] bg-white p-6 shadow-[0_40px_90px_-45px_rgba(240,91,69,.6)] md:p-10">
              {sent ? (
                <div className="py-10 text-center">
                  <span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-100 text-emerald-700"><CheckCircle2 className="size-8" /></span>
                  <p className="mt-5 font-serif text-[32px] font-semibold text-ink">Message sent. <Hl>Thank you!</Hl></p>
                  <Body className="mt-3">We’ll get back to you as soon as we can.</Body>
                  <button type="button" onClick={() => setSent(false)} className="mt-6 font-serif text-[16px] font-semibold text-ink underline underline-offset-4 hover:text-rust">Send another message</button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField name="firstName" label="First name" optional autoComplete="given-name" />
                      <TextField name="lastName" label="Last name" optional autoComplete="family-name" />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField name="phone" label="Phone" optional type="tel" placeholder="+1 555 123 4567" autoComplete="tel" inputMode="tel" />
                      <TextField name="email" label="Email" required type="email" placeholder="you@example.com" autoComplete="email" inputMode="email" />
                    </div>
                    <TextAreaField name="message" label="Your message to AuthorsARC" required max={2000} rows={6} placeholder="I published my book. Now what?" />
                    {error && <p role="alert" className="rounded-xl bg-rust/10 px-4 py-3 text-[15px] text-rustdeep">{error}</p>}
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                      <button type="submit" disabled={isSubmitting} className="inline-flex items-center justify-center gap-2 rounded-full bg-rust px-9 py-3.5 font-serif text-[16px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(240,91,69,.8)] transition hover:-translate-y-0.5 hover:bg-rustdeep disabled:opacity-60">
                        {isSubmitting ? <><Loader2 className="size-4 animate-spin" />Sending…</> : <>Send message<Send className="size-4" /></>}
                      </button>
                      <p className="text-[13px] text-[#6D7078]">By sending this you agree to our <a href="/privacy-policy" className="underline hover:text-rust">Privacy Policy</a>.</p>
                    </div>
                  </form>
                </Form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F2EADD] px-5 py-16 md:py-20">
        <div className="reveal relative mx-auto grid max-w-5xl items-center gap-8 overflow-hidden rounded-[40px] border-2 border-black bg-gradient-to-br from-[#FFE9DF] to-[#FBEFD2] p-8 md:grid-cols-[1fr_210px] md:gap-12 md:p-12">
          <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 size-56 rounded-full bg-rust/20 blur-3xl" />
          <div className="relative text-center md:text-left">
            <h2 className="font-serif text-[30px] font-bold leading-[1.2] text-ink md:text-[42px]">You wrote the book. <span className="story-shine">We’ll help with what comes next.</span></h2>
            <div className="mt-7 flex flex-wrap justify-center gap-4 md:justify-start"><CtaButton className="whitespace-nowrap" /><GhostButton to="/how-it-works" className="whitespace-nowrap">See How It Works →</GhostButton></div>
          </div>
          <img src="/aria/aria-guide.webp" alt="Aria, the AuthorsARC guide" loading="lazy" className="relative mx-auto hidden aspect-[3/4] w-[210px] rotate-3 rounded-3xl border-2 border-black bg-white object-cover object-top shadow-[6px_8px_0_0_rgba(0,0,0,.12)] md:block" />
        </div>
      </section>

      <GsFooter />
    </div>
  )
}
