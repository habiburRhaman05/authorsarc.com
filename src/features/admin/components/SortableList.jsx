import { useRef, useState } from 'react'
import { GripVertical } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * A list whose items are moved by dragging their handle (mouse or finger) or with the arrow keys.
 * render(item, i) draws an item; nameOf(item) is what a screen reader says. cards: every item is a card of its own; onDrag(id) before one moves.
 */
export default function SortableList({ items, onMove, nameOf, render, cards = false, onDrag, className }) {
  const list = useRef(null)
  const latest = useRef(null)
  latest.current = { items, onMove }
  const [dragged, setDragged] = useState(null)
  const [said, setSaid] = useState('')

  const move = (id, to) => {
    const { items: now, onMove: moveItem } = latest.current
    const from = now.findIndex((item) => item.id === id)
    if (to < 0 || to >= now.length || to === from) return
    moveItem(from, to)
    setSaid(`${nameOf(now[from])}: position ${to + 1} of ${now.length}`)
  }

  const startDrag = (e, id) => {
    if (e.button !== 0) return
    e.preventDefault()
    e.currentTarget.focus()
    setDragged(id)
    onDrag?.(id)
    const { pointerId } = e
    // On the window, because the handle itself changes its place in the page while it is dragged.
    const follow = (ev) => {
      if (ev.pointerId !== pointerId) return
      const from = latest.current.items.findIndex((item) => item.id === id)
      const boxes = [...list.current.children].map((li) => li.getBoundingClientRect())
      if (from > 0 && ev.clientY < boxes[from - 1].top + boxes[from - 1].height / 2) move(id, from - 1)
      else if (from < boxes.length - 1 && ev.clientY > boxes[from + 1].top + boxes[from + 1].height / 2) move(id, from + 1)
      if (ev.clientY < 110) window.scrollBy(0, -14)
      else if (ev.clientY > window.innerHeight - 130) window.scrollBy(0, 14)
    }
    const stop = (ev) => {
      if (ev.pointerId !== pointerId) return
      setDragged(null)
      window.removeEventListener('pointermove', follow)
      window.removeEventListener('pointerup', stop)
      window.removeEventListener('pointercancel', stop)
    }
    window.addEventListener('pointermove', follow)
    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)
  }
  const onKeyDown = (e, id, i) => {
    const by = { ArrowUp: -1, ArrowDown: 1 }[e.key]
    if (!by) return
    e.preventDefault()
    const handle = e.currentTarget
    move(id, i + by)
    requestAnimationFrame(() => handle.focus())
  }

  return (
    <>
      <ol ref={list} className={cn(cards ? 'space-y-3' : 'divide-y divide-sand/70')}>
        {items.map((item, i) => (
          <li key={item.id} id={cards ? `item-${item.id}` : undefined} className={cn('relative flex gap-1 bg-white', cards ? 'scroll-mt-24 items-start rounded-2xl border border-sand' : 'items-center first:rounded-t-2xl last:rounded-b-2xl', className?.(item), dragged === item.id && 'z-10 rounded-2xl shadow-[0_14px_34px_-12px_rgba(25,26,34,.4)] ring-1 ring-ink/10')}>
            <button type="button" onPointerDown={(e) => startDrag(e, item.id)} onKeyDown={(e) => onKeyDown(e, item.id, i)}
              aria-label={`Move ${nameOf(item)}, position ${i + 1} of ${items.length}. Use the up and down arrow keys.`} title="Drag to move"
              className={cn('grid h-14 w-9 shrink-0 touch-none place-items-center rounded-lg text-ink/35 transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 sm:w-10', dragged === item.id ? 'cursor-grabbing text-ink' : 'cursor-grab')}>
              <GripVertical className="size-4" />
            </button>
            {render(item, i)}
          </li>
        ))}
      </ol>
      <p aria-live="polite" className="sr-only">{said}</p>
    </>
  )
}
