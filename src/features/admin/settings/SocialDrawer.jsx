import { Field, Select, TextInput } from '@/components/dashboard/kit'
import { leadsNowhere } from '@/content/links'
import { SOCIAL } from '@/content/settings'
import { networkOf, NETWORKS, withHttps } from '@/content/social'
import { SocialIcon } from '@/components/layout/SocialLinks'
import PictureField from '../content/PictureField'
import { ItemDrawer, Marked, useItemForm } from '../components/ItemDrawer'

const ICON = { ...SOCIAL.icon, decorative: true, hint: 'A small square picture. Left empty, a globe is shown.' }

/** A social media icon. The network is recognised from the pasted address. */
export default function SocialDrawer({ item, isNew, onDone, onClose }) {
  const editor = useItemForm({
    item: { ...item, link: leadsNowhere(item.link) ? '' : item.link }, fields: SOCIAL, onClose,
    extra: (form) => (form.link.trim() ? {} : { link: 'Please paste the address of your profile.' }),
    onDone: (form) => onDone({ ...form, link: withHttps(form.link) }),
  })
  const { form, set, problems } = editor
  const isOther = form.network === 'other'
  return (
    <ItemDrawer title={isNew ? 'Add a network' : 'Edit network'} isNew={isNew} editor={editor}>
      <Marked error={problems.link}>
        <Field label="Address of your profile" required error={problems.link} hint="Open your profile, copy the address from the top of the browser and paste it here.">
          {(id) => <TextInput id={id} type="text" inputMode="url" maxLength={500} placeholder="https://instagram.com/yourname" error={problems.link} value={form.link} onChange={(e) => { const found = networkOf(e.target.value); set({ link: e.target.value, ...(found ? { network: found } : {}) }) }} />}
        </Field>
      </Marked>
      <Field label="Network" hint="Recognised from the address by itself. You can also choose it.">
        {(id) => (
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-white"><SocialIcon item={form} className="size-[18px]" /></span>
            <Select id={id} value={form.network} onChange={(e) => set({ network: e.target.value })}>{Object.entries(NETWORKS).map(([network, [name]]) => <option key={network} value={network}>{name}</option>)}</Select>
          </div>
        )}
      </Field>
      {isOther && (
        <>
          <Marked error={problems.name}><Field label="Name" required error={problems.name} hint="Shown when someone points at the icon.">{(id) => <TextInput id={id} maxLength={40} error={problems.name} value={form.name} onChange={(e) => set({ name: e.target.value })} />}</Field></Marked>
          <PictureField field={ICON} value={form.icon} dark onChange={(icon) => set({ icon })} />
        </>
      )}
    </ItemDrawer>
  )
}
