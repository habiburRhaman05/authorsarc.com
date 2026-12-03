import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Loader2 } from 'lucide-react'
import { GsFooter, GsHeader } from '@/components/getstarted/Chrome'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { fetchPlans, getSession } from '@/lib/api'

export default function ChoosePlan() {
  const session = getSession()
  const [plans, setPlans] = useState(null)
  const [error, setError] = useState('')
  const [interval, setInterval] = useState('month')

  useEffect(() => {
    fetchPlans(session?.email).then((d) => setPlans(d.plans ?? d)).catch((e) => setError(e.message))
  }, [session?.email])

  const chosen = session?.style?.toLowerCase()
  const visible = (plans || []).filter((p) => p.prices.some((x) => x.interval === interval))

  return (
    <div className="min-h-screen bg-paper text-foreground">
      <GsHeader />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-32 sm:px-6 md:pt-40">
        <h1 className="text-center font-serif text-4xl md:text-5xl">Choose your plan</h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">Your details are saved. Pick a style plan and pay securely - your website is built right after.</p>
        <div className="mt-8 flex justify-center gap-2">
          {['month', 'year'].map((i) => (
            <button key={i} onClick={() => setInterval(i)} className={cn('rounded-full border px-5 py-2 text-sm font-semibold', interval === i ? 'border-ink bg-ink text-white' : 'border-sand bg-white')}>
              {i === 'month' ? 'Monthly' : 'Yearly'}
            </button>
          ))}
        </div>
        {error && <p className="mt-10 text-center text-red-600">Could not load plans: {error}</p>}
        {!plans && !error && <div className="mt-16 flex justify-center"><Loader2 className="size-6 animate-spin" /></div>}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => {
            const price = p.prices.find((x) => x.interval === interval)
            const mine = chosen && p.style.toLowerCase() === chosen
            return (
              <div key={p.id} className={cn('flex flex-col rounded-3xl border bg-white p-6 shadow-sm', mine ? 'border-primary ring-2 ring-primary/30' : 'border-sand')}>
                {mine && <span className="mb-2 w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">Your chosen style</span>}
                <h2 className="font-serif text-2xl">{p.style}</h2>
                <p className="mt-1 text-3xl font-bold">{price.label}</p>
                {p.trialDays > 0 && <p className="mt-1 text-sm text-muted-foreground"><Check className="mr-1 inline size-4 text-forest" />{p.trialDays}-day free trial</p>}
                {p.description && <p className="mt-3 flex-1 text-sm text-muted-foreground">{p.description}</p>}
                {price.paymentUrl
                  ? <Button asChild className="mt-5"><a href={price.paymentUrl}>Choose {p.style}</a></Button>
                  : <Button disabled className="mt-5">Coming soon</Button>}
              </div>
            )
          })}
        </div>
        <p className="mt-10 text-center text-sm text-muted-foreground">Already paid? <Link className="underline" to="/building">See your build progress</Link></p>
      </main>
      <GsFooter />
    </div>
  )
}
