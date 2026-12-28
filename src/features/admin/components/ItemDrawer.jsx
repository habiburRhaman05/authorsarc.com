import { useRef, useState } from 'react'
import { Btn, Drawer, useConfirm } from '@/components/dashboard/kit'
import { itemProblems, same } from '@/content/fields'

/** Keeps what is typed until "Done", checks it, and asks before anything typed is lost. extra(form): more problems, { field: 'message' }. */
export function useItemForm({ item, fields, extra, onDone, onClose }) {
  const [form, setForm] = useState(item)
  const [tried, setTried] = useState(false)
  const confirm = useConfirm()
  const asking = useRef(false)
  const found = { ...itemProblems(fields, form), ...extra?.(form) }
  return {
    form,
    problems: tried ? found : {},
    set: (patch) => setForm((f) => ({ ...f, ...patch })),
    submit: (e) => {
      e.preventDefault()
      setTried(true)
      if (Object.keys(found).length === 0) onDone(Object.fromEntries(Object.entries(form).map(([name, v]) => [name, typeof v === 'string' ? v.trim() : v])))
      else setTimeout(() => document.querySelector('#item [data-problem]')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 50)
    },
    close: async () => {
      if (same(form, item)) return onClose()
      if (asking.current) return undefined
      asking.current = true
      const leave = await confirm({ title: 'Close without keeping your changes?', desc: 'What you changed here will be lost.', confirmLabel: 'Close', cancelLabel: 'Keep editing', tone: 'danger' })
      asking.current = false
      return leave ? onClose() : undefined
    },
  }
}

export function ItemDrawer({ title, isNew, editor, width, children }) {
  return (
    <Drawer open onClose={editor.close} title={title} width={width} footer={<><Btn onClick={editor.close}>Cancel</Btn><Btn variant="primary" type="submit" form="item">{isNew ? 'Add' : 'Done'}</Btn></>}>
      <form id="item" noValidate onSubmit={editor.submit} className="space-y-6">{children}</form>
    </Drawer>
  )
}

/** A field that is marked, and scrolled to, when something is wrong with it. */
export const Marked = ({ error, className, children }) => <div data-problem={error ? '' : undefined} className={className}>{children}</div>
