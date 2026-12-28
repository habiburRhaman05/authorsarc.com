import { useState } from 'react'
import { ImagePlus, RotateCcw } from 'lucide-react'
import { Btn, Field, TextInput } from '@/components/dashboard/kit'
import { same } from '@/content/fields'
import { cn } from '@/lib/utils'
import MediaPicker from '../media/MediaPicker'

/** field.decorative: a logo or icon, which needs no description. dark: shown on a dark ground. */
export default function PictureField({ field, value, dark, onChange }) {
  const [choosing, setChoosing] = useState(false)
  return (
    <div className="grid gap-4 rounded-xl border border-[#E3D8C6] p-4 sm:grid-cols-[180px_minmax(0,1fr)]">
      <button type="button" onClick={() => setChoosing(true)} aria-label={`${field.label}: choose another`} className={cn('grid place-items-center overflow-hidden rounded-lg outline-none ring-primary/25 focus-visible:ring-4', field.decorative ? 'h-[104px] p-4' : 'h-[150px]', dark && value.src ? 'bg-ink' : 'bg-[#F6F1E8]')}>
        {value.src ? <img src={value.src} alt="" className={field.decorative ? 'max-h-[72px] max-w-full object-contain' : 'size-full object-contain'} /> : <ImagePlus className="size-6 text-muted-foreground" />}
      </button>
      <div className="min-w-0 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-auto text-[13px] font-semibold text-ink">{field.label}</span>
          {!same(value, field.value) && <Btn size="sm" variant="ghost" icon={RotateCcw} onClick={() => onChange(field.value)}>{field.value.src ? 'Original' : 'Remove'}</Btn>}
          <Btn size="sm" icon={ImagePlus} onClick={() => setChoosing(true)}>{value.src ? 'Change picture' : 'Choose picture'}</Btn>
        </div>
        {!field.decorative && <Field label="What the picture shows" hint="Read aloud to visitors who cannot see it.">
          {(id) => <TextInput id={id} value={value.alt} onChange={(e) => onChange({ ...value, alt: e.target.value })} />}
        </Field>}
        {field.hint && <p className="text-xs text-muted-foreground">{field.hint}</p>}
      </div>
      {choosing && <MediaPicker current={value.src} onClose={() => setChoosing(false)} onPick={(m) => { onChange({ src: m.url, alt: m.alt }); setChoosing(false) }} />}
    </div>
  )
}
