import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, Mail, Phone } from 'lucide-react'
import { Form } from '@/components/ui/form'
import { TextAreaField, TextField } from '@/components/getstarted/Fields'
import { GsFooter, SiteHeader } from '@/components/getstarted/Chrome'
import { AriaSays, Body, CtaButton, Eyebrow, Hl, PageHero, Title } from '@/components/home/Brand'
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

function Way({ icon: Icon, label, value, href, children }) {
  return (
    <div className="reveal rounded-[32px] border-2 border-black bg-paper p-7 shadow-[8px_9px_14px_0_rgba(112,112,112,.55)]">
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full bg-rust text-white"><Icon className="size-5" /></span>
        <Eyebrow className="md:text-[16px]">{label}</Eyebrow>
      </div>
      <a href={href} className="mt-4 block break-all font-serif text-[24px] font-semibold text-ink hover:text-rust md:text-[28px]">{value}</a>
      <Body className="mt-2 md:text-[18px]">{children}</Body>
    </div>
  )
}

export default function Contact() {
  useReveal()
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const form = useForm({ resolver: zodResolver(schema), defaultValues: defaults, mode: 'onTouched' })
  const { handleSubmit, reset, formState: { isSubmitting } } = form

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

      <section className="bg-[#F2EADD] px-5 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Title className="reveal text-center">Pick your favorite way to <Hl>reach us.</Hl></Title>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Way icon={Phone} label="Phone" value={PHONE} href="tel:+19198229119">Give us a call and you’ll meet Aria, our AuthorsARC virtual assistant. She can help answer questions, point you in the right direction, and make sure your message gets where it needs to go.</Way>
            <Way icon={Mail} label="Email" value={EMAIL} href={`mailto:${EMAIL}`}>Prefer email? Plot twist: we have one of those too.</Way>
          </div>
          <AriaSays className="reveal mt-10 text-center">Yes, I really answer the phone. No, I don’t get coffee breaks. <span className="not-italic text-ink">— Aria 👓</span></AriaSays>
        </div>
      </section>

      <section className="bg-paper px-5 py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[.8fr_1.2fr]">
          <div className="reveal-l">
            <Title>Send us a <Hl>note.</Hl></Title>
            <Body className="mt-4">Tell us what’s on your mind and we’ll get back to you as soon as we can.</Body>
            <div className="mt-10 rounded-[28px] bg-[#F2EADD] p-7">
              <p className="font-serif text-[24px] font-semibold text-ink">Not sure what to ask?</p>
              <Body className="mt-2 md:text-[18px]">That’s okay. “I published my book. Now what?” is a perfectly good place to start.</Body>
            </div>
          </div>
          <div className="reveal-r rounded-[36px] border-2 border-black bg-white p-6 shadow-[10px_11px_16px_0_rgba(112,112,112,.6)] md:p-10">
            {sent ? (
              <div className="py-10 text-center">
                <p className="font-serif text-[32px] font-semibold text-ink">Message sent. <Hl>Thank you!</Hl></p>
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
                  <button type="submit" disabled={isSubmitting} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-rust px-9 py-3.5 font-serif text-[16px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(240,91,69,.8)] transition hover:-translate-y-0.5 hover:bg-rustdeep disabled:opacity-60 sm:w-auto">
                    {isSubmitting ? <><Loader2 className="size-4 animate-spin" />Sending…</> : 'Send message →'}
                  </button>
                  <p className="text-[13px] text-[#6D7078]">By sending this you agree to our <a href="/privacy-policy" className="underline hover:text-rust">Privacy Policy</a>.</p>
                </form>
              </Form>
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#F2EADD] px-5 py-20 text-center md:py-24">
        <h2 className="reveal font-serif text-[32px] font-bold leading-[1.25] text-black md:text-[43px]">You wrote the book. We’ll help with what comes next.</h2>
        <div className="mt-8 flex justify-center"><CtaButton /></div>
      </section>

      <GsFooter />
    </div>
  )
}
