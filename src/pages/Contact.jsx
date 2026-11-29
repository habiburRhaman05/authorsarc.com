import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowRight, CheckCircle2, Clock, Loader2, Mail, MessageSquare, Send, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { TextAreaField, TextField, SelectField } from '@/components/getstarted/Fields'
import { GsFooter, GsHeader } from '@/components/getstarted/Chrome'
import useReveal from '@/hooks/useReveal'

const TOPICS = [
  'Before I publish (pre-publication)',
  'Website help',
  'Choosing a style',
  'Domain & DNS',
  'Billing or pricing',
  'Technical problem',
  'Partnership or press',
  'Something else',
]

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  email: z.string().trim().min(1, 'Your email is required').email('That email address doesn’t look right'),
  phone: z.string().trim().refine((v) => v === '' || /^[+()\d\s.-]{7,20}$/.test(v), 'Enter a valid phone number, e.g. +1 555 123 4567'),
  topic: z.string().min(1, 'Choose the topic closest to your question'),
  message: z
    .string()
    .trim()
    .min(20, 'Tell us a little more - at least 20 characters')
    .max(2000, 'Please keep your message under 2,000 characters'),
})

const defaults = { name: '', email: '', phone: '', topic: '', message: '' }

function Success({ name, onReset }) {
  return (
    <div className="flex h-full flex-col items-center justify-center rounded-[2rem] border border-sand bg-white p-10 text-center shadow-[0_40px_100px_-40px_rgba(11,20,38,.35)] animate-in fade-in zoom-in-95 duration-700">
      <div className="grid size-20 place-items-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-500/30 animate-in zoom-in-50 duration-700"><CheckCircle2 className="size-10" /></div>
      <h2 className="mt-6 font-serif text-4xl">Thanks for trying our contact preview, {name.split(' ')[0]}!</h2>
      <p className="mx-auto mt-3 max-w-sm text-muted-foreground">This demo did not send or store your message. To reach us, email <a className="font-semibold text-primary hover:underline" href="mailto:plottwist@authorsarc.com">plottwist@authorsarc.com</a>.</p>
      <Button variant="outline" className="mt-8" onClick={onReset}>Send another message</Button>
    </div>
  )
}

export default function Contact() {
  useReveal()
  const [done, setDone] = useState(null)

  const form = useForm({ resolver: zodResolver(schema), defaultValues: defaults, mode: 'onTouched' })
  const { handleSubmit, reset, formState: { isSubmitting } } = form

  const onSubmit = async (data) => {
    // TODO: connect to your email / helpdesk endpoint, e.g. await fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) })
    await new Promise((r) => setTimeout(r, 1200))
    setDone(data)
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-foreground">
      <GsHeader />

      <section className="relative px-6 pb-10 pt-36 md:pt-44">
        <div className="pointer-events-none absolute -right-32 -top-40 size-[520px] rounded-full bg-rust/15 blur-[120px]" />
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="reveal inline-flex items-center gap-2 rounded-full border border-sand bg-white px-3.5 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm"><MessageSquare className="size-3.5 text-primary" />Contact us</span>
          <h1 className="reveal mt-5 font-serif text-[40px] leading-[1.08] tracking-tight md:text-6xl" style={{ '--d': '.05s' }}>We’re here to <span className="text-primary">help.</span></h1>
          <p className="reveal mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground" style={{ '--d': '.1s' }}>Real support from real people who know authors. Tell us what you need and we’ll take it from there.</p>
        </div>
      </section>

      <section className="px-6 pb-24 pt-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-10">
          {/* info column */}
          <aside className="reveal space-y-4">
            {[
              [Mail, 'Email us', 'plottwist@authorsarc.com', 'mailto:plottwist@authorsarc.com'],
              [Clock, 'Response time', 'Within one business day', null],
              [ShieldCheck, 'Your privacy', 'We never share your details with anyone.', null],
            ].map(([Icon, t, v, href]) => (
              <div key={t} className="flex gap-4 rounded-3xl border border-sand bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ink text-white"><Icon className="size-5" /></span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{t}</p>
                  {href ? <a href={href} className="mt-0.5 block break-all text-[15px] font-medium text-primary hover:underline">{v}</a> : <p className="mt-0.5 text-sm text-muted-foreground">{v}</p>}
                </div>
              </div>
            ))}
            <div className="rounded-3xl bg-gradient-to-br from-forest to-ink p-6 text-white">
              <p className="font-semibold">Ready to start instead?</p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">Skip the wait. Submit your book details and get a private preview of your site.</p>
              <a href="/get-started" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-white">Get started now <ArrowRight className="size-4" /></a>
            </div>
          </aside>

          {/* form column */}
          <div className="reveal" style={{ '--d': '.1s' }}>
            {done ? (
              <Success name={done.name} onReset={() => { reset(defaults); setDone(null) }} />
            ) : (
              <div className="rounded-[2rem] border border-sand bg-white p-6 shadow-[0_30px_90px_-40px_rgba(11,20,38,.35)] md:p-9">
                <h2 className="font-serif text-3xl">Send us a message</h2>
                <p className="mt-1 text-sm text-muted-foreground">Fields marked <span className="font-semibold text-primary">Required</span> must be filled in.</p>
                <Form {...form}>
                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-7 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField name="name" label="Full name" required placeholder="Sarah Thorne" autoComplete="name" />
                      <TextField name="email" label="Email" required type="email" placeholder="you@example.com" autoComplete="email" inputMode="email" />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField name="phone" label="Phone" optional type="tel" placeholder="+1 555 123 4567" autoComplete="tel" inputMode="tel" />
                      <SelectField name="topic" label="What is it about?" required placeholder="Choose a topic" options={TOPICS} />
                    </div>
                    <TextAreaField name="message" label="Message" required min={20} max={2000} rows={6} placeholder="Tell us a bit about your book and what you’re looking for…" />
                    <div className="flex flex-col-reverse items-stretch gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-muted-foreground">We reply by email, usually within one business day.</p>
                      <Button type="submit" size="lg" disabled={isSubmitting} className="sm:min-w-[180px]">
                        {isSubmitting ? <><Loader2 className="animate-spin" />Sending…</> : <>Send message <Send /></>}
                      </Button>
                    </div>
                  </form>
                </Form>
              </div>
            )}
          </div>
        </div>
      </section>

      <GsFooter />
    </div>
  )
}
