import { useEffect, useRef, useState } from 'react'
import { ZoomIn } from 'lucide-react'
import { Btn, Dialog, ErrorNote } from '@/components/dashboard/kit'
import { toBlob } from '../media/files'

const VIEW = 260 // the round window on screen
const SAVED = 512 // the saved photo

/** Move and zoom a photo inside a circle, then save the square around it. */
export default function PhotoDialog({ file, onSave, onClose }) {
  const [url, setUrl] = useState('')
  const [size, setSize] = useState(null)
  const [zoom, setZoom] = useState(1)
  const [at, setAt] = useState({ x: 0, y: 0 }) // how far the photo is moved from the middle
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const img = useRef(null)
  const drag = useRef(null)
  useEffect(() => { const next = URL.createObjectURL(file); setUrl(next); return () => URL.revokeObjectURL(next) }, [file])

  const base = size ? VIEW / Math.min(size.w, size.h) : 1 // at zoom 1 the short side fills the circle
  const scale = base * zoom
  /** The circle is always covered: the photo cannot be moved past its own edge. */
  const inside = (next, z = zoom) => {
    if (!size) return next
    const limit = (side) => Math.max(0, (side * base * z - VIEW) / 2)
    const clamp = (v, max) => Math.min(max, Math.max(-max, v))
    return { x: clamp(next.x, limit(size.w)), y: clamp(next.y, limit(size.h)) }
  }
  const onZoom = (z) => { setZoom(z); setAt((p) => inside({ x: p.x * (z / zoom), y: p.y * (z / zoom) }, z)) }
  const onKeyDown = (e) => {
    const step = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key]
    if (step) { e.preventDefault(); setAt((p) => inside({ x: p.x + step[0], y: p.y + step[1] })) }
  }
  const save = async () => {
    setBusy(true); setError('')
    try {
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = SAVED
      const side = VIEW / scale
      canvas.getContext('2d').drawImage(img.current, size.w / 2 - at.x / scale - side / 2, size.h / 2 - at.y / scale - side / 2, side, side, 0, 0, SAVED, SAVED)
      const blob = await toBlob(canvas, 'image/webp', 0.9)
      await onSave(new File([blob], 'profile-photo', { type: blob.type }))
    } catch (e) { setError(e.message); setBusy(false) }
  }
  return (
    <Dialog open onClose={onClose} title="Your photo" desc="Drag to move it."
      footer={<><Btn onClick={onClose}>Cancel</Btn><Btn variant="primary" loading={busy} disabled={!size} onClick={save}>Save photo</Btn></>}>
      <div tabIndex={0} role="group" aria-label="Photo position. Use the arrow keys to move it." onKeyDown={onKeyDown}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX - at.x, y: e.clientY - at.y } }}
        onPointerMove={(e) => drag.current && setAt(inside({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y }))}
        onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }}
        style={{ width: VIEW, height: VIEW }} className="relative mx-auto cursor-grab touch-none overflow-hidden rounded-full bg-[#F1EBDF] outline-none ring-4 ring-sand active:cursor-grabbing focus-visible:ring-primary/40">
        {url && <img ref={img} src={url} alt="" draggable={false} onLoad={(e) => setSize({ w: e.target.naturalWidth, h: e.target.naturalHeight })} onError={() => setError('This photo cannot be opened. Please try another one.')}
          style={size ? { width: size.w * scale, height: size.h * scale, transform: `translate(calc(-50% + ${at.x}px), calc(-50% + ${at.y}px))` } : { opacity: 0 }} className="absolute left-1/2 top-1/2 max-w-none select-none" />}
      </div>
      <label className="mx-auto mt-6 flex max-w-[260px] items-center gap-3 text-muted-foreground">
        <ZoomIn className="size-4 shrink-0" /><span className="sr-only">Zoom</span>
        <input type="range" min="1" max="3" step="0.01" value={zoom} onChange={(e) => onZoom(Number(e.target.value))} className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-sand outline-none focus-visible:ring-4 focus-visible:ring-primary/20 [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-primary [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary" />
      </label>
      {error && <div className="mt-4"><ErrorNote>{error}</ErrorNote></div>}
    </Dialog>
  )
}
