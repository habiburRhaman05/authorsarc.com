import { Badge } from '@/components/dashboard/kit'
import { STATUSES } from '@/content/pricing'
import { cn } from '@/lib/utils'

const TONES = { live: 'green', soon: 'gold', hidden: 'neutral' }
export const StatusTag = ({ status }) => <Badge tone={TONES[status]}>{STATUSES[status]}</Badge>

/** One of a few choices, all in sight. options: [[value, label]] */
export function Choice({ label, value, options, onChange, hint }) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-[13px] font-semibold text-ink">{label}</legend>
      <div className="flex w-fit max-w-full flex-wrap gap-1 rounded-2xl bg-[#F1EBDF] p-1">
        {options.map(([id, name]) => (
          <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}
            className={cn('rounded-xl px-4 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20', value === id ? 'bg-white text-ink shadow-sm' : 'text-ink/60 hover:text-ink')}>{name}</button>
        ))}
      </div>
      {hint && <p className="mt-1.5 text-xs text-muted-foreground">{hint}</p>}
    </fieldset>
  )
}

/** Live, coming soon or hidden. hints: what each of them means here. */
export const StatusField = ({ value, onChange, hints }) => <Choice label="On the website" value={value} options={Object.entries(STATUSES)} onChange={onChange} hint={hints[value]} />
