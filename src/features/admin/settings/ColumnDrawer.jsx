import { COLUMN } from '@/content/settings'
import ContentField from '../content/ContentField'
import { ItemDrawer, useItemForm } from '../components/ItemDrawer'

/** One column of the footer: its headline and links. */
export default function ColumnDrawer({ item, isNew, onDone, onClose }) {
  const editor = useItemForm({ item, fields: COLUMN, onDone, onClose })
  return (
    <ItemDrawer title={isNew ? 'Add a column' : 'Edit column'} isNew={isNew} editor={editor}>
      {['title', 'links'].map((name) => <ContentField key={name} field={COLUMN[name]} value={editor.form[name]} where={name} problems={editor.problems} onChange={(value) => editor.set({ [name]: value })} />)}
    </ItemDrawer>
  )
}
