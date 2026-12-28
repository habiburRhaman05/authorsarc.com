import { useState } from 'react'
import { Clapperboard } from 'lucide-react'
import { Btn, Field, TextInput } from '@/components/dashboard/kit'
import MediaPicker from '../media/MediaPicker'

/** The address of a video: pasted from YouTube or Vimeo, or a file from the media library. */
export default function VideoField({ field, value, error, onChange }) {
  const [choosing, setChoosing] = useState(false)
  return (
    <div className="space-y-2">
      <Field label={field.label} hint={field.hint} error={error} required={field.required}>
        {(id) => <TextInput id={id} type="url" inputMode="url" placeholder="Paste a YouTube or Vimeo link" error={error} value={value} onChange={(e) => onChange(e.target.value)} />}
      </Field>
      <Btn size="sm" icon={Clapperboard} onClick={() => setChoosing(true)}>Upload or choose from media</Btn>
      {choosing && <MediaPicker kind="video" current={value} onClose={() => setChoosing(false)} onPick={(m) => { onChange(m.url); setChoosing(false) }} />}
    </div>
  )
}
