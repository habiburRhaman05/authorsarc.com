import { MENU_LINK } from '@/content/settings'
import ContentField from '../content/ContentField'
import { ItemDrawer, useItemForm } from '../components/ItemDrawer'

export default function MenuLinkDrawer({ item, isNew, onDone, onClose }) {
  const editor = useItemForm({ item, fields: MENU_LINK, onDone, onClose })
  return (
    <ItemDrawer title={isNew ? 'Add a link' : 'Edit link'} isNew={isNew} editor={editor}>
      {['title', 'link'].map((name) => <ContentField key={name} field={MENU_LINK[name]} value={editor.form[name]} where={name} problems={editor.problems} onChange={(value) => editor.set({ [name]: value })} />)}
    </ItemDrawer>
  )
}
