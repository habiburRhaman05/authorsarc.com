import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { ImagePlus, Link2, Loader2, X } from 'lucide-react'
import { uploadImage } from '@/lib/api'

const SHAPES = { cover: 'h-16 w-12', square: 'size-14', wide: 'h-14 w-24' }

/**
 * Upload button + preview for one image. kind: cover | backCover | photo | logo | favicon | ogImage.
 * While uploading, the chosen file shows dimmed under a spinner and the button is locked. allowUrl adds "paste a link".
 * Calls onChange(url) when done ('' when removed).
 */
export default function ImageUpload({ kind, label, hint, value, onChange, allowUrl = false, removable = false, shape = 'cover' }) {
  const ref = useRef(null)
  const [busy, setBusy] = useState(false)
  const [local, setLocal] = useState('')
  const [pasting, setPasting] = useState(false)
  const [draft, setDraft] = useState('')
  const [broken, setBroken] = useState(false)

  useEffect(() => () => { if (local) URL.revokeObjectURL(local) }, [local])
  useEffect(() => { setBroken(false) }, [value])

  const pick = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (file.size > 8 * 1024 * 1024) return toast.error('Image must be 8 MB or smaller')
    const preview = URL.createObjectURL(file)
    setLocal(preview)
    setBusy(true)
    try {
      const { url } = await uploadImage(kind, file)
      if (typeof url !== 'string' || !url) throw new Error('The image was not saved, please try again')
      onChange(url)
      toast.success('Image uploaded')
    } catch (err) {
      toast.error('Upload failed', { description: err.message })
    } finally {
      setBusy(false)
      setLocal('')
    }
  }

  const usePasted = () => {
    const url = draft.trim()
    if (!/^https:\/\/\S+$/i.test(url)) return toast.error('Paste a full image link that starts with https://')
    onChange(url)
    setPasting(false)
    setDraft('')
  }

  const shown = local || (broken ? '' : value)
  const box = SHAPES[shape] ?? SHAPES.cover
  return (
    <div className="flex items-start gap-3">
      <div className={`relative grid shrink-0 place-items-center overflow-hidden rounded-lg border ${shown ? 'border-sand bg-white' : 'border-dashed border-sand text-muted-foreground'} ${box}`}>
        {shown
          ? <img src={shown} alt="" onError={() => !local && setBroken(true)} className={`size-full ${shape === 'cover' ? 'object-cover' : 'object-contain p-1'} ${busy ? 'opacity-40 blur-[1px]' : ''}`} />
          : <ImagePlus className="size-4" />}
        {busy && <span className="absolute inset-0 grid place-items-center bg-white/40"><Loader2 className="size-5 animate-spin text-primary" /></span>}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{label}</p>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
        {broken && value && <p className="text-xs text-red-600">This image link does not load. Upload or paste another one.</p>}
        <input ref={ref} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={pick} />
        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <button type="button" disabled={busy} onClick={() => ref.current?.click()} className="inline-flex h-8 items-center gap-1.5 rounded-full border border-sand px-3 text-xs font-semibold disabled:cursor-wait disabled:opacity-60">
            {busy ? <><Loader2 className="size-3.5 animate-spin" />Uploading…</> : value ? 'Replace image' : 'Upload image'}
          </button>
          {allowUrl && !busy && <button type="button" onClick={() => setPasting((p) => !p)} className="inline-flex h-8 items-center gap-1 rounded-full px-2 text-xs font-semibold text-primary hover:underline"><Link2 className="size-3.5" />Paste link</button>}
          {removable && value && !busy && <button type="button" onClick={() => onChange('')} className="inline-flex h-8 items-center gap-1 rounded-full px-2 text-xs font-semibold text-muted-foreground hover:text-foreground"><X className="size-3.5" />Remove</button>}
        </div>
        {pasting && (
          <div className="mt-2 flex gap-2">
            <input autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); usePasted() } }} placeholder="https://…/image.png" className="min-w-0 flex-1 rounded-xl border border-input px-3 py-1.5 text-sm outline-none focus:border-primary" />
            <button type="button" onClick={usePasted} className="h-8 rounded-full bg-primary px-3 text-xs font-semibold text-white">Use</button>
          </div>
        )}
      </div>
    </div>
  )
}
