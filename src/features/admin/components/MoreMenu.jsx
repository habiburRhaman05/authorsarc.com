import { useEffect, useRef, useState } from 'react'
import { MoreHorizontal } from 'lucide-react'
import { Btn } from '@/components/dashboard/kit'
import { cn } from '@/lib/utils'

/** The "…" button with less common actions. items: [{ label, icon, onSelect, danger, disabled }], empty ones are left out. */
export default function MoreMenu({ label, items }) {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const button = useRef(null)
  const shown = items.filter(Boolean)
  const close = () => { setOpen(false); button.current?.focus() }

  useEffect(() => {
    if (!open) return undefined
    root.current.querySelector('[role=menuitem]:not(:disabled)')?.focus()
    const outside = (e) => { if (!root.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])
  const onKeyDown = (e) => {
    if (!open) return
    if (e.key === 'Escape') { e.stopPropagation(); close() }
    if (e.key === 'Tab') setOpen(false)
    const by = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (!by) return
    e.preventDefault()
    const all = [...root.current.querySelectorAll('[role=menuitem]:not(:disabled)')]
    all[(all.indexOf(document.activeElement) + by + all.length) % all.length]?.focus()
  }
  if (shown.length === 0) return null
  return (
    <div ref={root} className="relative shrink-0" onKeyDown={onKeyDown}>
      <Btn ref={button} variant="ghost" size="icon" aria-haspopup="menu" aria-expanded={open} aria-label={label} onClick={() => setOpen(!open)}><MoreHorizontal className="size-4" /></Btn>
      {open && (
        <div role="menu" aria-label={label} className="absolute right-0 top-10 z-30 w-56 rounded-2xl border border-sand bg-white p-1.5 shadow-[0_18px_40px_-14px_rgba(25,26,34,.35)] animate-in fade-in zoom-in-95 duration-150">
          {shown.map(({ label: name, icon: Icon, onSelect, danger, disabled }) => (
            <button key={name} type="button" role="menuitem" disabled={disabled} onClick={() => { close(); onSelect() }}
              className={cn('flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium focus-visible:outline-none disabled:opacity-45', danger ? 'text-red-600 hover:bg-red-50 focus-visible:bg-red-50' : 'text-ink hover:bg-paper focus-visible:bg-paper')}>
              <Icon className="size-4 shrink-0" />{name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
