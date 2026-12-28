'use client'

import { useState } from 'react'
import { CircleQuestionMark, Eye, EyeOff, Files, FolderOpen } from 'lucide-react'
import { PageSkeleton } from '@/components/dashboard/DashboardShell'
import { Badge, Btn, ErrorNote, Select, SubTabs, Tip, TwoCol } from '@/components/dashboard/kit'
import { FAQ_PAGES, FAQS } from '@/content/faqs'
import ListEditor, { Line } from '../components/ListEditor'
import { EditorHeader, HowItWorks, PublishBar, usePublishing } from '../content/publishing'
import { useContentEditor } from '../content/useContentEditor'
import GroupDrawer from './GroupDrawer'
import QuestionDrawer from './QuestionDrawer'

const TABS = {
  questions: { Form: QuestionDrawer, icon: CircleQuestionMark, words: { add: 'Add a question', removed: 'Question removed', empty: 'No questions yet', hint: 'Write a question and its answer, then choose the pages it shows on.', none: 'No questions on this page' } },
  groups: { Form: GroupDrawer, icon: FolderOpen, words: { add: 'Add a group', removed: 'Group removed', kept: 'Its questions stay, without a group.', empty: 'No groups', hint: 'With many questions, groups such as “Getting started” or “Payments” put small headlines between them.', order: 'Pages show the groups in this order, after the questions without a group.' } },
}
const PLACES = Object.entries(FAQ_PAGES)
const pagesOf = (q) => PLACES.filter(([place]) => q[place]).map(([, label]) => label)

/** One list of questions for all pages. */
export default function FaqsPage() {
  const editor = useContentEditor('faqs')
  const [tab, setTab] = useState('questions')
  const [place, setPlace] = useState('')
  const publishing = usePublishing(editor, (first) => { if (first) { setTab(first.split('.')[0]); setPlace('') } })
  if (editor.error) return <ErrorNote onRetry={editor.load}>{editor.error}</ErrorNote>
  if (!editor.values) return <PageSkeleton />
  const { questions: { list: questions }, groups: { list: groups } } = editor.values

  const rows = {
    questions: (q, put) => {
      const pages = pagesOf(q)
      const group = groups.find((g) => g.id === q.group)
      return {
        dim: !q.show || pages.length === 0,
        badges: group && <Badge>{group.title}</Badge>,
        lines: <><Line>{q.text}</Line><Line className="mt-0.5 text-xs">{!q.show ? 'Hidden' : pages.length === PLACES.length ? 'On all pages' : pages.join(', ') || 'Not shown on any page'}</Line></>,
        actions: <Btn variant="ghost" size="icon" onClick={() => put({ ...q, show: !q.show })} aria-label={`${q.show ? 'Hide' : 'Show'} ${q.title}`} title={q.show ? 'Hide' : 'Show'}>{q.show ? <Eye className="size-4" /> : <EyeOff className="size-4" />}</Btn>,
      }
    },
    groups: (g) => {
      const count = questions.filter((q) => q.group === g.id).length
      return { lines: <Line>{count === 0 ? 'No questions in it yet' : count === 1 ? '1 question' : `${count} questions`}</Line> }
    },
  }
  const extra = tab === 'questions' && {
    filter: place ? (q) => q[place] : undefined,
    blank: place ? Object.fromEntries(PLACES.map(([id]) => [id, id === place])) : undefined,
    formProps: { groups },
    tools: (
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <Select aria-label="Show the questions of" value={place} onChange={(e) => setPlace(e.target.value)} className="w-auto">
          <option value="">All questions</option>
          {PLACES.map(([id, label]) => <option key={id} value={id}>{label} ({questions.filter((q) => q[id]).length})</option>)}
        </Select>
        <p className="text-[13px] text-muted-foreground">Drag to change the order.</p>
      </div>
    ),
  }

  return (
    <>
      <EditorHeader editor={editor} publishing={publishing}>
        <SubTabs items={Object.entries(FAQS.sections).map(([id, section]) => [id, section.title, editor.values[id].list.length])} value={tab} onChange={setTab} />
      </EditorHeader>
      <TwoCol aside={(
        <>
          <HowItWorks />
          <Tip icon={Files} title="One answer, many pages"><p>A question can show on several pages. When you change its answer here, it changes on all of them.</p><p>The headline and picture beside the questions are under Home page, “Questions and answers”.</p></Tip>
        </>
      )}>
        <ListEditor key={tab} editor={editor} section={tab} {...TABS[tab]} {...extra} row={rows[tab]} />
        <PublishBar editor={editor} publishing={publishing} />
      </TwoCol>
    </>
  )
}
