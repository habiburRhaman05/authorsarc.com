import { useRef } from 'react'
import { ArrowDown, ArrowUp, Plus, X } from 'lucide-react'
import { Btn, Field, TextInput, Toggle } from '@/components/dashboard/kit'
import { priceOf } from '@/content/offers'
import { CARD, PLAN_LEVELS } from '@/content/pricing'
import { PlanCard } from '@/features/marketing/components/PlanCards'
import { cn } from '@/lib/utils'
import { Choice, StatusField } from '../components/StatusField'
import { ItemDrawer, Marked, useItemForm } from '../components/ItemDrawer'
import { priceText, whyNotOnSale } from './onSale'

const STATUS_HINTS = { live: 'Shown with its price and button.', soon: 'Shown without a price or button.', hidden: 'Not shown, and authors cannot choose it.' }

export default function CardDrawer({ item, isNew, plans, onDone, onClose }) {
  const editor = useItemForm({ item, fields: CARD, onDone, onClose })
  const { form, set, problems } = editor
  const price = form.plan && plans ? priceOf(plans.filter((p) => p.onSale), form.plan) : null
  const priceHint = !form.plan ? 'For something that is not sold through GoHighLevel.' : !plans ? undefined : price ? priceText(price) : whyNotOnSale(plans, form.plan)
  const input = (name, label, props = {}) => (
    <Marked error={problems[name]} className={props.wide ? 'sm:col-span-2' : undefined}>
      <Field label={label} required={CARD[name].required} error={problems[name]} hint={props.hint}>{(id) => <TextInput id={id} error={problems[name]} maxLength={props.max ?? 120} placeholder={props.placeholder} value={form[name]} onChange={(e) => set({ [name]: e.target.value })} />}</Field>
    </Marked>
  )
  return (
    <ItemDrawer title={isNew ? 'Add a plan card' : 'Edit plan card'} isNew={isNew} editor={editor} width="max-w-[620px]">
      <StatusField value={form.status} onChange={(status) => set({ status })} hints={STATUS_HINTS} />
      <Choice label="Price from" value={form.plan} options={[...Object.entries(PLAN_LEVELS), ['', 'No plan']]} onChange={(plan) => set({ plan })} hint={priceHint} />
      <div className="grid gap-5 sm:grid-cols-2">
        {input('name', 'Name', { max: 40 })}
        {input('badge', 'Label', { max: 30, placeholder: 'Most popular' })}
        {!form.plan && input('priceText', 'Price', { max: 40, placeholder: 'From $500', hint: 'Leave it empty to show no price.' })}
        {!form.plan && input('link', 'Button link', { max: 500, placeholder: '/contact' })}
        {input('button', 'Button', { max: 40 })}
        {input('terms', 'Small line under the price', { max: 80 })}
        {input('text', 'In one sentence', { max: 200, wide: true, hint: 'Shown where authors choose their plan, and on a “Coming soon” card.' })}
      </div>
      {input('pointsTitle', 'Title of the list', { max: 60 })}
      <Points value={form.points} problems={problems} onChange={(points) => set({ points })} />
      {input('note', 'Closing line', { max: 160 })}
      <div className="flex items-center justify-between gap-4"><span className="text-[13px] font-semibold text-ink">{CARD.dark.label}</span><Toggle checked={form.dark} onChange={(dark) => set({ dark })} label={CARD.dark.label} /></div>
      {form.name.trim() && <div><p className="mb-3 text-[13px] font-semibold text-ink">On your website</p><div className="pointer-events-none" inert><PlanCard card={{ ...form, price }} narrow /></div></div>}
    </ItemDrawer>
  )
}

/** What the plan includes: one line each, Enter adds the next one. */
function Points({ value, problems, onChange }) {
  const box = useRef(null)
  const set = (i, patch) => onChange(value.map((p, k) => (k === i ? { ...p, ...patch } : p)))
  const swap = (i, k) => { const next = [...value]; [next[i], next[k]] = [next[k], next[i]]; onChange(next) }
  const add = (at) => {
    if (value.length >= CARD.points.max) return
    onChange(value.toSpliced(at, 0, { title: '', soon: false }))
    setTimeout(() => box.current?.querySelectorAll('input')[at]?.focus())
  }
  return (
    <fieldset ref={box} className="min-w-0">
      <legend className="mb-1.5 text-[13px] font-semibold text-ink">{CARD.points.label}</legend>
      <ol className="space-y-2">
        {value.map((point, i) => {
          const error = problems[`points.${i}.title`]
          return (
            <li key={i} data-problem={error ? '' : undefined}>
              <div className="flex items-center gap-1">
                <TextInput aria-label={`Line ${i + 1}`} error={error} maxLength={120} value={point.title} onChange={(e) => set(i, { title: e.target.value })} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add(i + 1) } }} />
                <button type="button" aria-pressed={point.soon} title="Rolling out soon" aria-label={`Line ${i + 1}: rolling out soon`} onClick={() => set(i, { soon: !point.soon })}
                  className={cn('ml-1 shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20', point.soon ? 'border-gold bg-gold/20 text-[#7A5A12]' : 'border-sand text-muted-foreground hover:text-ink')}>Soon</button>
                <span className="hidden shrink-0 sm:flex">
                  <Btn variant="ghost" size="icon-sm" disabled={i === 0} onClick={() => swap(i, i - 1)} aria-label={`Move line ${i + 1} up`}><ArrowUp className="size-3.5" /></Btn>
                  <Btn variant="ghost" size="icon-sm" disabled={i === value.length - 1} onClick={() => swap(i, i + 1)} aria-label={`Move line ${i + 1} down`}><ArrowDown className="size-3.5" /></Btn>
                </span>
                <Btn variant="ghost" size="icon-sm" onClick={() => onChange(value.toSpliced(i, 1))} aria-label={`Remove line ${i + 1}`}><X className="size-3.5" /></Btn>
              </div>
              {error && <p className="mt-1 text-xs font-medium text-red-600">{error}</p>}
            </li>
          )
        })}
      </ol>
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1"><Btn size="sm" icon={Plus} disabled={value.length >= CARD.points.max} onClick={() => add(value.length)}>Add a line</Btn><span className="text-xs text-muted-foreground">“Soon” marks what is still being built.</span></div>
    </fieldset>
  )
}
