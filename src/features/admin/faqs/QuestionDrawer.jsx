import { Field, Select, TextArea, TextInput } from '@/components/dashboard/kit'
import { FAQ_PAGES, QUESTION } from '@/content/faqs'
import { ItemDrawer, Marked, useItemForm } from '../components/ItemDrawer'
import Places from '../components/Places'

export default function QuestionDrawer({ item, isNew, groups, list, onDone, onClose }) {
  const isTaken = (title) => list.some((q) => q.id !== item.id && q.title.trim().toLowerCase() === title.trim().toLowerCase())
  const editor = useItemForm({ item, fields: QUESTION, onDone, onClose, extra: (form) => (form.title.trim() && isTaken(form.title) ? { title: 'This question is already in your list. You can show it on more pages instead.' } : {}) })
  const { form, set, problems } = editor
  return (
    <ItemDrawer title={isNew ? 'Add a question' : 'Edit question'} isNew={isNew} editor={editor}>
      <Marked error={problems.title}><Field label="Question" required error={problems.title}>{(id) => <TextInput id={id} maxLength={200} error={problems.title} value={form.title} onChange={(e) => set({ title: e.target.value })} />}</Field></Marked>
      <Marked error={problems.text}><Field label="Answer" required error={problems.text}>{(id) => <TextArea id={id} rows={7} maxLength={3000} error={problems.text} value={form.text} onChange={(e) => set({ text: e.target.value })} />}</Field></Marked>
      {groups.length > 0 && (
        <Field label="Group" hint="A page shows the group names when its questions belong to more than one.">
          {(id) => (
            <Select id={id} value={groups.some((g) => g.id === form.group) ? form.group : ''} onChange={(e) => set({ group: e.target.value })}>
              <option value="">No group</option>
              {groups.map((g) => <option key={g.id} value={g.id}>{g.title}</option>)}
            </Select>
          )}
        </Field>
      )}
      <Places pages={FAQ_PAGES} form={form} set={set} />
    </ItemDrawer>
  )
}
