import { useState } from 'react'
import { ImagePlus, Star } from 'lucide-react'
import { Avatar, Btn, Field, TextArea, TextInput } from '@/components/dashboard/kit'
import { ReviewCard } from '@/features/marketing/components/ReviewsMarquee'
import { REVIEW_PAGES, WRITTEN } from '@/content/reviews'
import { cn } from '@/lib/utils'
import MediaPicker from '../media/MediaPicker'
import { ItemDrawer, Marked, useItemForm } from '../components/ItemDrawer'
import Places from '../components/Places'

export default function WrittenDrawer({ item, isNew, onDone, onClose }) {
  const editor = useItemForm({ item, fields: WRITTEN, onDone, onClose })
  const { form, set, problems } = editor
  const [picking, setPicking] = useState(false)
  return (
    <ItemDrawer title={isNew ? 'Add a review' : 'Edit review'} isNew={isNew} editor={editor}>
      <Marked error={problems.quote}><Field label="What they say" required error={problems.quote} count={form.quote.length} recommended={220}>{(id) => <TextArea id={id} rows={5} maxLength={1000} error={problems.quote} value={form.quote} onChange={(e) => set({ quote: e.target.value })} />}</Field></Marked>
      <div className="grid gap-5 sm:grid-cols-2">
        <Marked error={problems.name}><Field label="Name" required error={problems.name}>{(id) => <TextInput id={id} maxLength={80} error={problems.name} value={form.name} onChange={(e) => set({ name: e.target.value })} />}</Field></Marked>
        <Field label="Who they are">{(id) => <TextInput id={id} maxLength={100} placeholder="Romance author" value={form.role} onChange={(e) => set({ role: e.target.value })} />}</Field>
      </div>
      <div className="flex flex-wrap items-center gap-x-10 gap-y-5">
        <div>
          <p className="mb-1.5 text-[13px] font-semibold text-ink">Photo</p>
          <div className="flex items-center gap-2">
            <Avatar name={form.name} photo={form.photo.src} size="size-12" />
            <Btn size="sm" icon={ImagePlus} onClick={() => setPicking(true)}>{form.photo.src ? 'Change' : 'Choose'}</Btn>
            {form.photo.src && <Btn size="sm" variant="ghost" onClick={() => set({ photo: WRITTEN.photo.value })}>Remove</Btn>}
          </div>
        </div>
        <Stars value={form.stars} onChange={(stars) => set({ stars })} />
      </div>
      <Places pages={REVIEW_PAGES} form={form} set={set} />
      {form.quote.trim() && form.name.trim() && <div><p className="mb-2 text-[13px] font-semibold text-ink">On your website</p><ReviewCard r={form} i={0} fluid /></div>}
      {picking && <MediaPicker current={form.photo.src} onClose={() => setPicking(false)} onPick={(m) => { set({ photo: { src: m.url, alt: '' } }); setPicking(false) }} />}
    </ItemDrawer>
  )
}

/** One to five stars; a click on the chosen star takes the stars away. */
function Stars({ value, onChange }) {
  return (
    <div role="group" aria-label="Stars">
      <p className="mb-1.5 text-[13px] font-semibold text-ink">Stars</p>
      <div className="flex h-12 items-center">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" aria-label={`${n} ${n === 1 ? 'star' : 'stars'}`} aria-pressed={value === String(n)} onClick={() => onChange(value === String(n) ? '' : String(n))} className="grid size-9 place-items-center rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20">
            <Star className={cn('size-6 transition-colors', n <= Number(value) ? 'fill-[#E7A91B] text-[#E7A91B]' : 'text-ink/25')} />
          </button>
        ))}
        {!value && <span className="ml-2 text-xs text-muted-foreground">No stars shown</span>}
      </div>
    </div>
  )
}
