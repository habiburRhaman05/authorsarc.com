import { useState } from 'react'
import { toast } from 'sonner'
import { CreditCard } from 'lucide-react'
import { Badge, Btn, Card, EmptyState, ErrorNote, Field, Section, Skeleton, TextInput, useConfirm } from '@/components/dashboard/kit'
import { PLAN_LEVELS } from '@/content/pricing'
import { deletePlanLink, refreshWebsite, savePlanLink } from '../api'

/** Where an author pays, for each plan in GHL. Saved at once: these are not part of the draft. */
export default function PaymentLinks({ plans, error, reload }) {
  if (error) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  if (!plans) return <div className="space-y-4">{[1, 2].map((n) => <Skeleton key={n} className="h-52 rounded-2xl" />)}</div>
  if (plans.length === 0) return <Card><EmptyState icon={CreditCard} title="No plans found">GoHighLevel has no active plans to show.</EmptyState></Card>
  return Object.entries(PLAN_LEVELS).map(([level, name]) => {
    const mine = plans.filter((p) => p.tier === level)
    return mine.length > 0 && (
      <section key={level}>
        <h2 className="mb-3 font-serif text-xl text-ink">{name}</h2>
        <div className="space-y-4">
          {mine.map((plan) => (
            <Section key={plan.id} title={plan.name} action={<Badge tone={plan.onSale ? 'green' : 'neutral'}>{plan.onSale ? 'On sale' : plan.paymentUrl ? 'Switched off on the server' : 'No payment link'}</Badge>}>
              <div className="space-y-5">
                {['month', 'year'].map((interval) => <PaymentLink key={interval} plan={plan} interval={interval} onSaved={reload} />)}
              </div>
            </Section>
          ))}
        </div>
      </section>
    )
  })
}

function PaymentLink({ plan, interval, onSaved }) {
  const confirm = useConfirm()
  const price = plan.prices.find((p) => p.interval === interval)
  const current = price?.paymentUrl?.split('?')[0] || ''
  const [draft, setDraft] = useState(null)
  const [busy, setBusy] = useState(false)
  const value = draft ?? current
  const run = async (action, done) => {
    setBusy(true)
    try { await action(); refreshWebsite(); toast.success(done); await onSaved(); setDraft(null) } catch (e) { toast.error(e.message) } finally { setBusy(false) }
  }
  const remove = async () => {
    if (await confirm({ title: 'Remove this payment link?', desc: 'Authors cannot buy this price until a new link is set.', confirmLabel: 'Remove', tone: 'danger' })) run(() => deletePlanLink(plan.id, interval), 'Payment link removed')
  }
  return (
    <Field label={`${interval === 'month' ? 'Monthly' : 'Yearly'}, ${price ? price.label : 'no price in GoHighLevel'}`}>
      {(id) => (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <TextInput id={id} value={value} changed={value !== current} onChange={(e) => setDraft(e.target.value)} placeholder="https://link.fastpaydirect.com/payment-link/…" />
          <div className="flex gap-2">
            <Btn variant="primary" loading={busy} disabled={!value.trim() || value === current} onClick={() => run(() => savePlanLink(plan.id, interval, value.trim()), 'Payment link saved')}>Save</Btn>
            {current && <Btn variant="danger-ghost" disabled={busy} onClick={remove}>Remove</Btn>}
          </div>
        </div>
      )}
    </Field>
  )
}
