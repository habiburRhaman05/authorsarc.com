import { Field, TextArea, TextInput, Toggle } from '@/components/dashboard/kit'
import { ADD_ON } from '@/content/pricing'
import { ItemDrawer, Marked, useItemForm } from '../components/ItemDrawer'

export default function AddOnDrawer({ item, isNew, onDone, onClose }) {
  const editor = useItemForm({ item, fields: ADD_ON, onDone, onClose })
  const { form, set, problems } = editor
  return (
    <ItemDrawer title={isNew ? 'Add an add-on' : 'Edit add-on'} isNew={isNew} editor={editor}>
      <Marked error={problems.title}><Field label="Name" required error={problems.title}>{(id) => <TextInput id={id} maxLength={60} error={problems.title} value={form.title} onChange={(e) => set({ title: e.target.value })} />}</Field></Marked>
      <Field label="Description" hint="Shown on the Pricing page.">{(id) => <TextArea id={id} rows={2} maxLength={200} value={form.text} onChange={(e) => set({ text: e.target.value })} />}</Field>
      <div className="flex items-center justify-between gap-4"><span className="text-[13px] font-semibold text-ink">{ADD_ON.soon.label}</span><Toggle checked={form.soon} onChange={(soon) => set({ soon })} label={ADD_ON.soon.label} /></div>
    </ItemDrawer>
  )
}
