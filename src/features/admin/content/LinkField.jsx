import { useState } from 'react'
import { Field, Select, TextInput } from '@/components/dashboard/kit'
import { LINK_TARGETS } from '@/content/links'
import { useSite } from '../useSite'

/** Where a link leads: chosen from the website's pages, or typed for anything else. */
export default function LinkField({ field, value, error, onChange }) {
  const { pages } = useSite()
  const targets = { ...LINK_TARGETS, ...(pages.length ? { 'Pages you made': pages.map((page) => [page.title, `/${page.slug}`]) } : {}) }
  const isKnown = Object.values(targets).flat().some(([, to]) => to === value)
  const [wantsTyped, setTyped] = useState(false)
  const typed = wantsTyped || (!isKnown && value !== '' && value !== '#')
  const choose = (to) => { setTyped(to === 'typed'); onChange(to === 'typed' ? '' : to) }
  return (
    <Field label={field.label} hint={field.hint} error={error} required={field.required}>
      {(id) => (
        <div className="space-y-2">
          <Select id={id} error={error && !typed} value={typed ? 'typed' : value} onChange={(e) => choose(e.target.value)}>
            {!isKnown && !typed && <option value={value}>{value === '#' ? 'Nowhere yet' : 'Choose a page'}</option>}
            {!field.required && isKnown && <option value="">Nothing</option>}
            {Object.entries(targets).map(([group, items]) => <optgroup key={group} label={group}>{items.map(([name, to]) => <option key={to} value={to}>{name}</option>)}{group === 'Other' && <option value="typed">Another address…</option>}</optgroup>)}
          </Select>
          {typed && <TextInput autoFocus={value === ''} aria-label={`${field.label}: address`} placeholder="https://" error={error} value={value} onChange={(e) => onChange(e.target.value)} />}
        </div>
      )}
    </Field>
  )
}
