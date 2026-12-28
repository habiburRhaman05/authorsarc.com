import { Field, TextInput } from '@/components/dashboard/kit'
import { GROUP } from '@/content/faqs'
import { ItemDrawer, Marked, useItemForm } from '../components/ItemDrawer'

export default function GroupDrawer({ item, isNew, onDone, onClose }) {
  const editor = useItemForm({ item, fields: GROUP, onDone, onClose })
  const { form, set, problems } = editor
  return (
    <ItemDrawer title={isNew ? 'Add a group' : 'Edit group'} isNew={isNew} editor={editor}>
      <Marked error={problems.title}><Field label="Name" required error={problems.title} hint="Shown as a small headline above its questions.">{(id) => <TextInput id={id} maxLength={60} placeholder="Getting started" error={problems.title} value={form.title} onChange={(e) => set({ title: e.target.value })} />}</Field></Marked>
    </ItemDrawer>
  )
}
