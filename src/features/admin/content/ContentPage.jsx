'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { ArrowRight, BetweenHorizontalStart, ChevronDown, Copy, ExternalLink, Plus, RotateCcw, Trash2 } from 'lucide-react'
import { PageSkeleton } from '@/components/dashboard/DashboardShell'
import { Badge, Btn, Card, ErrorNote, Tip, Toggle, TwoCol } from '@/components/dashboard/kit'
import { fieldsOf } from '@/content/fields'
import { freshBlock, MAX_SECTIONS, sectionOf, textsOf } from '@/content/page'
import { Link } from '@/lib/router'
import { cn } from '@/lib/utils'
import MoreMenu from '../components/MoreMenu'
import SortableList from '../components/SortableList'
import { ADMIN_HOME } from '../nav'
import { useContentEditor } from './useContentEditor'
import ContentField from './ContentField'
import GooglePreview from './GooglePreview'
import { EditorHeader, HowItWorks, PublishBar, usePublishing } from './publishing'
import SectionGallery from './SectionGallery'

const newId = () => Math.random().toString(36).slice(2, 12)
const without = (set, id) => { const next = new Set(set); next.delete(id); return next }

/** One editable page: its sections as a form, then save, look at it, publish. Pages with a layout can also be rearranged. */
export default function ContentPage({ pageKey }) {
  const editor = useContentEditor(pageKey)
  const { page, values, error, problems, changes } = editor
  const [open, setOpen] = useState(() => new Set(page.layout && !page.own ? [] : [Object.keys(page.sections)[0]]))
  const [showProblems, setShowProblems] = useState(false)
  const [adding, setAdding] = useState(null) // the position a new section goes to
  const setSection = (id, on) => setOpen((s) => (on ? new Set(s).add(id) : without(s, id)))
  const publishing = usePublishing(editor, (first) => {
    setShowProblems(Boolean(first))
    if (first) setSection(first.split('.')[0], true)
  })
  if (error) return <ErrorNote onRetry={editor.load}>{error}</ErrorNote>
  if (!values) return <PageSkeleton />

  const card = (item) => {
    const section = sectionOf(page, item)
    return {
      id: item.id, section, title: titleOf(page, values, item), values: textsOf(values, item), isOpen: open.has(item.id), onOpen: (on) => setSection(item.id, on), problems: showProblems ? problems : {},
      note: item.type === 'copy' ? 'Copy' : item.type !== 'own' && section.title, edited: item.type === 'own' && Boolean(changes[item.id]),
      onField: (name, value) => editor.setItem(item, name, value), onReset: item.type === 'own' && page.own ? null : item.type === 'own' || item.type === 'copy' ? () => editor.resetItem(item) : null, canReset: item.type === 'copy' || Boolean(changes[item.id]),
    }
  }
  const apart = Object.keys(page.sections).filter((id) => !page.layout || page.sections[id].apart)

  return (
    <>
      <EditorHeader editor={editor} publishing={publishing} />
      <TwoCol aside={(
        <>
          <HowItWorks />
          {pageKey !== 'seo' && <WritingTip long={page.own} />}
        </>
      )}>
        {apart.length > 0 && (
          <div className="space-y-3">
            {apart.map((id) => (
              <Card key={id} className={cn(showProblems && hasProblem(problems, id) && 'border-red-300')}>
                <SectionForm {...card({ id, type: 'own' })} onPreview={page.sections[id].path ? () => publishing.preview(page.sections[id].path) : null} fallback={page.sections[id].preview === 'google' ? values.home : null} />
              </Card>
            ))}
          </div>
        )}
        {page.layout && <Layout editor={editor} card={card} open={open} setSection={setSection} showProblems={showProblems} onAdd={setAdding} />}
        {adding !== null && <Gallery editor={editor} at={adding} onClose={() => setAdding(null)} onAdded={(id) => { setAdding(null); setSection(id, true); scrollTo(id) }} />}

        <PublishBar editor={editor} publishing={publishing} />
      </TwoCol>
    </>
  )
}

const hasProblem = (problems, id) => Object.keys(problems).some((key) => key.startsWith(`${id}.`))
const scrollTo = (id) => setTimeout(() => document.getElementById(`item-${id}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 60)

/** An own section has its fixed name; one that was added is called like its headline. */
function titleOf(page, values, item) {
  const { title } = sectionOf(page, item)
  if (item.type === 'own') return title
  return textsOf(values, item).heading?.replace(/[*\n]+/g, ' ').replace(/\s+/g, ' ').trim() || title
}

/** The sections in their order: drag, copy, hide, take off, add. */
function Layout({ editor, card, open, setSection, showProblems, onAdd }) {
  const { page, values, problems, setLayout } = editor
  const { layout } = values
  const isFull = layout.length >= MAX_SECTIONS

  const copy = (item, i) => {
    const id = newId()
    const data = structuredClone(textsOf(values, item))
    const of = item.type === 'own' ? item.id : item.of
    setLayout((now) => now.toSpliced(i + 1, 0, item.type === 'own' || item.type === 'copy' ? { id, type: 'copy', of, data } : { id, type: item.type, data }))
    setSection(id, true)
    scrollTo(id)
  }
  const remove = (item, i) => {
    setLayout((now) => now.filter((old) => old.id !== item.id))
    toast.success('Section taken off', {
      description: item.type === 'own' ? 'Its texts are kept. You find it under “Add a section”.' : undefined, duration: 8000,
      action: { label: 'Undo', onClick: () => setLayout((now) => (now.some((old) => old.id === item.id) ? now : now.toSpliced(Math.min(i, now.length), 0, item))) },
    })
  }

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] text-muted-foreground">{layout.length > 1 ? 'Drag a section to move it. Click it to change its texts.' : 'Click a section to change its texts.'}</p>
        <Btn icon={Plus} disabled={isFull} onClick={() => onAdd(layout.length)}>Add a section</Btn>
      </div>
      {layout.length === 0
        ? <Card className="px-6 py-12 text-center"><p className="font-serif text-xl text-ink">This page is still empty</p><p className="mt-1.5 text-sm text-muted-foreground">Add the first section and fill in your own words.</p><Btn variant="primary" icon={Plus} className="mt-5" onClick={() => onAdd(0)}>Add a section</Btn></Card>
        : (
          <SortableList cards items={layout} nameOf={(item) => titleOf(page, values, item)} onDrag={(id) => setSection(id, false)}
            onMove={(from, to) => setLayout((now) => { const next = [...now]; next.splice(to, 0, ...next.splice(from, 1)); return next })}
            className={(item) => showProblems && hasProblem(problems, item.id) && 'border-red-300'}
            render={(item, i) => {
              const { single, optional } = sectionOf(page, item)
              const isAdded = item.type !== 'own'
              return (
                <SectionForm key={item.id} {...card(item)} inList menu={(
                  <MoreMenu label={`More for “${titleOf(page, values, item)}”`} items={[
                    { label: 'Add a section below', icon: BetweenHorizontalStart, disabled: isFull, onSelect: () => onAdd(i + 1) },
                    !single && { label: 'Make a copy', icon: Copy, disabled: isFull, onSelect: () => copy(item, i) },
                    (isAdded || optional) && { label: isAdded ? 'Remove' : 'Take off this page', icon: Trash2, danger: true, onSelect: () => remove(item, i) },
                  ]} />
                )} />
              )
            }} />
        )}
      {open.size > 0 && layout.length > 3 && <Btn icon={Plus} className="mt-3 w-full justify-center border-dashed" disabled={isFull} onClick={() => onAdd(layout.length)}>Add a section</Btn>}
    </div>
  )
}

function Gallery({ editor, at, onAdded, onClose }) {
  const { page, values, setLayout } = editor
  const removed = Object.entries(page.sections).filter(([id, section]) => !section.apart && !values.layout.some((item) => item.id === id))
  const add = (item) => { setLayout((now) => now.toSpliced(at, 0, item)); onAdded(item.id) }
  return <SectionGallery removed={removed} onClose={onClose} onBack={(id) => add({ id, type: 'own' })} onPick={(type) => add({ id: newId(), type, data: freshBlock(type) })} />
}

function SectionForm({ id, section, title, values, isOpen, onOpen, edited, note, problems, onField, onReset, canReset, onPreview, fallback, menu, inList }) {
  const canHide = 'show' in fieldsOf(section)
  const hidden = canHide && !values.show
  const fields = Object.entries(section.fields)
  return (
    <div className="min-w-0 flex-1">
      <div className={cn('flex min-h-14 items-center gap-1.5 pr-2 sm:gap-2 sm:pr-3', !menu && 'pr-4 sm:pr-5')}>
        <button type="button" aria-expanded={isOpen} aria-controls={`section-${id}`} onClick={() => onOpen(!isOpen)}
          className={cn('flex min-w-0 flex-1 items-center gap-3 rounded-2xl py-4 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20', inList ? 'pr-2' : 'px-4 sm:px-5')}>
          <ChevronDown className={cn('size-4 shrink-0 text-muted-foreground transition-transform', !isOpen && '-rotate-90')} />
          <span className={cn('min-w-0 truncate text-[15px] font-semibold', hidden ? 'text-muted-foreground' : 'text-ink')}>{title}</span>
          {hidden ? <Badge>Hidden</Badge> : edited && <Badge tone="gold">Changed</Badge>}
          {note && note !== title && <span className="hidden shrink-0 text-xs text-muted-foreground sm:inline">{note}</span>}
        </button>
        {canHide && <Toggle checked={values.show} onChange={(on) => onField('show', on)} label={`Show “${title}” on the page`} />}
        {menu}
      </div>
      {isOpen && (
        <div id={`section-${id}`} className={cn('space-y-5 border-t border-sand/70 p-4 sm:p-6', inList && '-ml-10 sm:-ml-11')}>
          {(section.note || section.manage) && (
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-xl bg-[#F6F1E8] px-4 py-3 text-[13px] text-muted-foreground">
              <p className="min-w-0 flex-1 basis-60">{section.note}</p>
              {section.manage && <Link to={`${ADMIN_HOME}/content/${section.manage[1]}`} className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-primary hover:underline">{section.manage[0]}<ArrowRight className="size-3.5" /></Link>}
            </div>
          )}
          {section.preview === 'google' && <GooglePreview values={values} home={fallback} path={section.path} />}
          {fields.map(([name, field]) => <ContentField key={name} field={field} value={values[name]} where={`${id}.${name}`} problems={problems} onChange={(v) => onField(name, v)} />)}
          {(onPreview || (onReset && fields.length > 0)) && (
            <div className="flex flex-wrap gap-2 border-t border-sand/70 pt-4">
              {onPreview && <Btn size="sm" icon={ExternalLink} onClick={onPreview}>Preview this page</Btn>}
              {onReset && <Btn size="sm" variant="ghost" icon={RotateCcw} disabled={!canReset} onClick={onReset}>Use the original texts</Btn>}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

const Example = ({ typed, children }) => <p className="flex flex-wrap items-baseline justify-between gap-x-4 rounded-lg bg-white px-3 py-2 text-ink"><span>{typed}</span><span className="text-right">{children}</span></p>

function WritingTip({ long }) {
  return (
    <Tip title="Coral words in a headline">
      <p>Put stars around the words that should be coral:</p>
      <p className="rounded-lg bg-white px-3 py-2 text-ink">Build from *there.*</p>
      <p className="rounded-lg bg-white px-3 py-2 font-serif text-[16px] font-semibold text-ink">Build from <span className="text-rust">there.</span></p>
      {long && (
        <>
          <p className="pt-1 font-semibold text-ink">In longer texts</p>
          <Example typed="*words*"><b className="font-semibold">words</b></Example>
          <Example typed="[words](/pricing)"><u>words</u></Example>
          <Example typed="# Words"><span className="font-serif text-[16px] font-semibold">Words</span></Example>
          <Example typed="- words">• words</Example>
        </>
      )}
    </Tip>
  )
}
