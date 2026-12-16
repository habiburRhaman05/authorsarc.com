import { useRef, useState } from 'react'
import { toast } from 'sonner'
import { ImagePlus, Loader2 } from 'lucide-react'
import { uploadImage } from '@/lib/api'

/** Upload button + preview for one image. kind: cover | backCover | photo | logo. Calls onChange(url) when done. */
export default function ImageUpload({ kind, label, value, onChange }) {
  const ref = useRef(null)
  const [busy, setBusy] = useState(false)
  const pick = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (file.size > 8 * 1024 * 1024) return toast.error('Image must be 8 MB or smaller')
    setBusy(true)
    try { const { url } = await uploadImage(kind, file); if (typeof url !== 'string' || !url) throw new Error('The image was not saved, please try again'); onChange(url); toast.success('Image uploaded') } catch (err) { toast.error('Upload failed', { description: err.message }) } finally { setBusy(false) }
  }
  return (
    <div className="flex items-center gap-3">
      {value ? <img src={value} alt="" className="h-16 w-12 shrink-0 rounded-lg border border-sand object-cover" /> : <span className="grid h-16 w-12 shrink-0 place-items-center rounded-lg border border-dashed border-sand text-muted-foreground"><ImagePlus className="size-4" /></span>}
      <div className="min-w-0">
        <p className="text-sm font-medium">{label}</p>
        <input ref={ref} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={pick} />
        <button type="button" disabled={busy} onClick={() => ref.current?.click()} className="mt-1 inline-flex h-8 items-center gap-1.5 rounded-full border border-sand px-3 text-xs font-semibold disabled:opacity-60">
          {busy && <Loader2 className="size-3.5 animate-spin" />}{value ? 'Replace image' : 'Upload image'}
        </button>
      </div>
    </div>
  )
}
