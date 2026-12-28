import { useId } from 'react'
import { Field, Select } from '@/components/dashboard/kit'
import { cn } from '@/lib/utils'

/** One of a few. Up to three are shown side by side, more in a list. */
export default function ChoiceField({ field, value, onChange }) {
  const name = useId()
  const choices = Object.entries(field.choices)
  if (choices.length > 3) {
    return <Field label={field.label} hint={field.hint}>{(id) => <Select id={id} value={value} onChange={(e) => onChange(e.target.value)}>{choices.map(([key, label]) => <option key={key} value={key}>{label}</option>)}</Select>}</Field>
  }
  return (
    <fieldset>
      <legend className="mb-1.5 text-[13px] font-semibold text-ink">{field.label}</legend>
      <div className="flex w-fit rounded-full bg-[#F1EBDF] p-1">
        {choices.map(([key, label]) => (
          <label key={key} className={cn('cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-primary/20', value === key ? 'bg-white text-ink shadow-sm' : 'text-ink/60 hover:text-ink')}>
            <input type="radio" name={name} checked={value === key} onChange={() => onChange(key)} className="sr-only" />{label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
