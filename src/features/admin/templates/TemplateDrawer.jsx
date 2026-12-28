import { useState } from 'react'
import { ExternalLink, ImagePlus, Plus, X } from 'lucide-react'
import { Btn, Field, TextArea, TextInput } from '@/components/dashboard/kit'
import { TEMPLATE, templateId } from '@/content/templates'
import { ItemDrawer, Marked, useItemForm } from '../components/ItemDrawer'
import { StatusField } from '../components/StatusField'
import MediaPicker from '../media/MediaPicker'
import { whyNotSold } from '../pricing/onSale'

const STATUS_HINTS = { live: 'Shown, and authors can choose it.', soon: 'Shown, but authors cannot choose it yet.', hidden: 'Not shown, and authors cannot choose it.' }

export default function TemplateDrawer({ item, isNew, list, plans, onDone, onClose }) {
  // A new template gets its id from its name, once; an existing one keeps it.
  const idOf = (form) => (isNew ? templateId(form.name) : item.id)
  const isTaken = (form) => (list.some((t) => t.id !== item.id && (t.id === idOf(form) || t.name.trim().toLowerCase() === form.name.trim().toLowerCase())) ? { name: 'There is already a template with this name.' } : {})
  const editor = useItemForm({ item, fields: TEMPLATE, extra: isTaken, onDone: (form) => onDone({ ...form, id: idOf(form), touches: form.touches.map((line) => line.trim()).filter(Boolean) }), onClose })
  const { form, set, problems } = editor
  const [picking, setPicking] = useState(false)
  const id = idOf(form)
  const why = plans && id && form.status === 'live' ? whyNotSold(plans, id) : ''
  const input = (name, label, props = {}) => (
    <Marked error={problems[name]}>
      <Field label={label} required={TEMPLATE[name].required} error={problems[name]} hint={props.hint}>{(fid) => <TextInput id={fid} error={problems[name]} maxLength={props.max ?? 120} placeholder={props.placeholder} value={form[name]} onChange={(e) => set({ [name]: e.target.value })} />}</Field>
    </Marked>
  )
  return (
    <ItemDrawer title={isNew ? 'Add a template' : 'Edit template'} isNew={isNew} editor={editor}>
      <StatusField value={form.status} onChange={(status) => set({ status })} hints={STATUS_HINTS} />
      {why && <p className="rounded-xl bg-amber-50 px-4 py-3 text-[13px] leading-relaxed text-amber-900">{why} Its GoHighLevel plan needs <b>({isNew ? form.name.trim() : list.find((t) => t.id === id)?.name ?? form.name})</b> in the title.</p>}
      <Marked error={problems.image}>
        <p className="mb-1.5 text-[13px] font-semibold text-ink">Picture</p>
        <button type="button" onClick={() => setPicking(true)} aria-label="Choose a picture" className="group relative grid aspect-[3/2] w-full place-items-center overflow-hidden rounded-xl bg-[#F1EBDF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20">
          {form.image.src && <img src={form.image.src} alt="" className="absolute inset-0 size-full object-cover object-top" />}
          <span className="relative inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-ink shadow-sm"><ImagePlus className="size-4" />{form.image.src ? 'Change picture' : 'Choose a picture'}</span>
        </button>
        {problems.image && <p className="mt-1.5 text-xs font-medium text-red-600">{problems.image}</p>}
      </Marked>
      <div className="grid gap-5 sm:grid-cols-2">
        {input('name', 'Name', { max: 40 })}
        {input('blurb', 'In a few words', { max: 40, placeholder: 'Clean & friendly' })}
      </div>
      <div>
        {input('demo', 'Live demo', { max: 500, placeholder: 'https://…', hint: 'The GoHighLevel preview link of the template.' })}
        {form.demo && !problems.demo && <a href={/^https:\/\//i.test(form.demo) ? form.demo : undefined} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">Open the demo <ExternalLink className="size-3" /></a>}
      </div>
      {input('best', 'Best for', { placeholder: 'Memoir, poetry & literary work' })}
      <Field label="Description">{(fid) => <TextArea id={fid} rows={2} maxLength={300} value={form.text} onChange={(e) => set({ text: e.target.value })} />}</Field>
      <Colors value={form.colors} onChange={(colors) => set({ colors })} />
      {input('colorsText', 'The colours in words', { placeholder: 'Parchment, oxblood and ink.' })}
      <Field label="Signature touches" hint="One on each line. Three look best.">{(fid) => <TextArea id={fid} rows={3} maxLength={400} value={form.touches.join('\n')} onChange={(e) => set({ touches: e.target.value.split('\n').slice(0, 6) })} />}</Field>
      {picking && <MediaPicker current={form.image.src} onClose={() => setPicking(false)} onPick={(m) => { set({ image: { src: m.url, alt: m.alt } }); setPicking(false) }} />}
    </ItemDrawer>
  )
}

function Colors({ value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-[13px] font-semibold text-ink">Colours</legend>
      <div className="flex flex-wrap items-center gap-3">
        {value.map((color, i) => (
          <span key={i} className="relative">
            <input type="color" aria-label={`Colour ${i + 1}`} value={color} onChange={(e) => onChange(value.map((c, k) => (k === i ? e.target.value.toUpperCase() : c)))} className="size-11 cursor-pointer appearance-none rounded-full border border-black/15 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 [&::-moz-color-swatch]:rounded-full [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-0" />
            {value.length > 1 && <button type="button" onClick={() => onChange(value.toSpliced(i, 1))} aria-label={`Remove colour ${i + 1}`} className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full border border-sand bg-white text-ink/60 hover:text-red-600"><X className="size-3" /></button>}
          </span>
        ))}
        {value.length < 4 && <Btn size="sm" variant="ghost" icon={Plus} onClick={() => onChange([...value, '#FFFFFF'])}>Add a colour</Btn>}
      </div>
    </fieldset>
  )
}
