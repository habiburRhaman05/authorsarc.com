import { useState } from 'react'
import { ArrowDown, ArrowUp, ChevronDown, Plus, Trash2 } from 'lucide-react'
import { Btn, Field, TextArea, TextInput, Toggle } from '@/components/dashboard/kit'
import { leadsNowhere } from '@/content/links'
import { cn } from '@/lib/utils'
import ChoiceField from './ChoiceField'
import LinkField from './LinkField'
import PictureField from './PictureField'
import VideoField from './VideoField'

/** The form control for one field of a content definition (src/content/fields.js). */
export default function ContentField({ field, value, where, problems, onChange }) {
  const error = problems[where]
  if (field.kind === 'toggle') {
    return <div className="flex items-center justify-between gap-4"><span className="text-[13px] font-semibold text-ink">{field.label}</span><Toggle checked={value} onChange={onChange} label={field.label} /></div>
  }
  if (field.kind === 'choice') return <ChoiceField field={field} value={value} onChange={onChange} />
  if (field.video) return <div data-problem={error ? '' : undefined}><VideoField field={field} value={value} error={error} onChange={onChange} /></div>
  if (field.kind === 'image') return <PictureField field={field} value={value} onChange={onChange} />
  if (field.kind === 'lines' || field.kind === 'rows') return <ListField field={field} value={value} where={where} problems={problems} onChange={onChange} />
  if (field.kind === 'link' && !field.typed) return <div data-problem={error ? '' : undefined}><LinkField field={field} value={value} error={error} onChange={onChange} /></div>
  const several = field.kind === 'long' || field.kind === 'heading'
  const Control = several ? TextArea : TextInput
  return (
    <div data-problem={error ? '' : undefined}>
      <Field label={field.label} hint={field.hint} error={error} required={field.required} recommended={field.recommended} count={field.recommended ? value.length : undefined}>
        {(id) => <Control id={id} error={error} value={value} onChange={(e) => onChange(e.target.value)} {...(several ? { rows: field.rows ?? (field.kind === 'heading' ? 2 : 4) } : { type: field.kind === 'email' ? 'email' : 'text' })} />}
      </Field>
    </div>
  )
}

const move = (list, from, to) => { const next = [...list]; next.splice(to, 0, ...next.splice(from, 1)); return next }

/** A list whose items can be added, removed and moved: short texts in one line each, groups as small cards. */
function ListField({ field, value, where, problems, onChange }) {
  const [openRow, setOpenRow] = useState(-1)
  const isRows = field.kind === 'rows'
  const blank = isRows ? Object.fromEntries(Object.entries(field.fields).map(([name, f]) => [name, f.value])) : ''
  const set = (i, item) => onChange(value.map((old, k) => (k === i ? item : old)))
  const shift = (i, by) => { onChange(move(value, i, i + by)); setOpenRow((open) => (open === i ? i + by : open === i + by ? i : open)) }
  const remove = (i) => { onChange(value.filter((_, k) => k !== i)); setOpenRow(-1) }
  const add = () => { onChange([...value, blank]); setOpenRow(value.length) }
  const error = problems[where]
  const name = (i) => `${field.item} ${i + 1}`
  const buttons = (i) => (
    <span className="flex shrink-0">
      <Btn variant="ghost" size="icon-sm" disabled={i === 0} onClick={() => shift(i, -1)} aria-label={`Move ${name(i)} up`}><ArrowUp className="size-3.5" /></Btn>
      <Btn variant="ghost" size="icon-sm" disabled={i === value.length - 1} onClick={() => shift(i, 1)} aria-label={`Move ${name(i)} down`}><ArrowDown className="size-3.5" /></Btn>
      <Btn variant="danger-ghost" size="icon-sm" onClick={() => remove(i)} aria-label={`Remove ${name(i)}`}><Trash2 className="size-3.5" /></Btn>
    </span>
  )
  return (
    <fieldset className="min-w-0" data-problem={error ? '' : undefined}>
      <legend className="mb-1.5 text-[13px] font-semibold text-ink">{field.label}</legend>
      <ol className="space-y-2">
        {value.map((item, i) => {
          if (!isRows) return <li key={i} className="flex items-center gap-1"><TextInput value={item} error={error && !item.trim()} aria-label={name(i)} onChange={(e) => set(i, e.target.value)} />{buttons(i)}</li>
          const broken = Object.keys(problems).some((key) => key.startsWith(`${where}.${i}.`))
          const isOpen = openRow === i || broken
          return (
            <li key={i} className={cn('rounded-xl border bg-white', broken ? 'border-red-300' : 'border-[#E3D8C6]')}>
              <div className="flex items-center gap-1 pr-1.5">
                <button type="button" aria-expanded={isOpen} onClick={() => setOpenRow(openRow === i ? -1 : i)} className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-xl px-3 text-left text-sm text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20">
                  <ChevronDown className={cn('size-3.5 shrink-0 text-muted-foreground transition-transform', !isOpen && '-rotate-90')} />
                  <span className="truncate">{item.title || <i className="text-muted-foreground">New {field.item}</i>}</span>
                  {item.title && 'link' in item && leadsNowhere(item.link) && <span className="shrink-0 text-xs font-medium text-amber-700">Leads nowhere yet</span>}
                </button>
                {buttons(i)}
              </div>
              {isOpen && (
                <div className="space-y-4 border-t border-sand/70 p-4">
                  {Object.entries(field.fields).map(([sub, f]) => <ContentField key={sub} field={f} value={item[sub]} where={`${where}.${i}.${sub}`} problems={problems} onChange={(v) => set(i, { ...item, [sub]: v })} />)}
                </div>
              )}
            </li>
          )
        })}
      </ol>
      <Btn size="sm" icon={Plus} className="mt-2" disabled={value.length >= field.max} onClick={add}>Add a {field.item}</Btn>
      {error ? <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p> : field.hint && <p className="mt-1.5 text-xs text-muted-foreground">{field.hint}</p>}
    </fieldset>
  )
}
