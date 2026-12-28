import { useState } from 'react'
import { toast } from 'sonner'
import { Plus, Trash2 } from 'lucide-react'
import { Btn, Card, EmptyState } from '@/components/dashboard/kit'
import { cn } from '@/lib/utils'
import SortableList from './SortableList'

const newId = () => Math.random().toString(36).slice(2, 12)
/** "Nora" -> "Remove Nora"; an item without a name yet still gets a button people can find. */
const called = (item) => item.name || item.title || 'this item'

/**
 * A list of an editable page: add, edit in a drawer, move, remove with undo.
 *   editor, section   which list: the field `name` of that section
 *   filter(item)      shows only some of them; words.none says so when nothing is left
 *   blank             what a new item starts with, on top of the defaults
 *   tools             shown beside the hint about the order
 *   words             { add, removed, kept?, order, empty, hint }
 *   Form              the drawer: { item, isNew, list, onDone, onClose }
 *   nameOf(item)      what an item is called, if it has no name or title
 *   row(item, put)    how an item looks: { media, badges, lines, dim, actions }
 */
export default function ListEditor({ editor, section, name = 'list', filter, blank, tools, words, icon, Form, formProps, row, nameOf = called }) {
  const [editing, setEditing] = useState(null) // { item, isNew }
  const list = editor.values[section][name]
  const shown = filter ? list.filter(filter) : list
  const field = editor.page.sections[section].fields[name]
  const change = (fn) => editor.setField(section, name, fn)
  const put = (item, id = item.id) => change((now) => now.map((old) => (old.id === id ? item : old)))
  // Positions of the shown items; the ones a filter hides keep their place.
  const move = (from, to) => change((now) => {
    const item = now.find((old) => old.id === shown[from].id)
    const rest = now.filter((old) => old !== item)
    return rest.toSpliced(rest.findIndex((old) => old.id === shown[to].id) + (to > from ? 1 : 0), 0, item)
  })
  const remove = (item) => {
    const i = list.indexOf(item)
    change((now) => now.filter((old) => old.id !== item.id))
    toast.success(words.removed, { description: words.kept ?? nameOf(item), duration: 8000, action: { label: 'Undo', onClick: () => change((now) => (now.some((old) => old.id === item.id) ? now : now.toSpliced(i, 0, item))) } })
  }
  const addNew = () => setEditing({ isNew: true, item: { ...Object.fromEntries(Object.entries(field.fields).map(([key, f]) => [key, f.value])), ...blank, id: newId() } })
  const addButton = <Btn variant="primary" icon={Plus} disabled={list.length >= field.max} onClick={addNew}>{words.add}</Btn>

  return (
    <>
      {list.length === 0
        ? <Card><EmptyState icon={icon} title={words.empty} action={addButton}>{words.hint}</EmptyState></Card>
        : (
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">{tools ?? <p className="text-[13px] text-muted-foreground">{words.order}</p>}{addButton}</div>
            <Card>
              {shown.length === 0 ? <EmptyState icon={icon} title={words.none} /> : <SortableList items={shown} onMove={move} nameOf={nameOf} render={(item) => (
                <Row name={nameOf(item)} {...row(item, put)} onEdit={() => setEditing({ item, isNew: false })} onRemove={() => remove(item)} />
              )} />}
            </Card>
          </div>
        )}
      {editing && <Form key={editing.item.id} {...formProps} item={editing.item} isNew={editing.isNew} list={list} onClose={() => setEditing(null)}
        onDone={(item) => { if (editing.isNew) change((now) => [...now, item]); else put(item, editing.item.id); setEditing(null) }} />}
    </>
  )
}

function Row({ name, media, badges, lines, dim, actions, onEdit, onRemove }) {
  return (
    <>
      <button type="button" onClick={onEdit} aria-label={`Edit ${name}`} className="group flex min-w-0 flex-1 items-center gap-3 rounded-xl py-3.5 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 sm:gap-4">
        {media && <span className={cn('shrink-0', dim && 'opacity-50')}>{media}</span>}
        <span className={cn('min-w-0 flex-1', dim && 'opacity-60')}>
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1"><b className="min-w-0 truncate text-sm font-semibold text-ink group-hover:underline">{name}</b>{badges}</span>
          {lines}
        </span>
      </button>
      <span className="flex shrink-0 pr-2 sm:pr-3">
        {actions}
        <Btn variant="danger-ghost" size="icon" onClick={onRemove} aria-label={`Remove ${name}`} title="Remove"><Trash2 className="size-4" /></Btn>
      </span>
    </>
  )
}

/** The lines under a name. */
export const Line = ({ children, className }) => <span className={cn('block truncate text-[13px] text-muted-foreground', className)}>{children}</span>
