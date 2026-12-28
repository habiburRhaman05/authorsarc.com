'use client'

import { LayoutTemplate, Link2 } from 'lucide-react'
import { PageSkeleton } from '@/components/dashboard/DashboardShell'
import { ErrorNote, Tip, TwoCol } from '@/components/dashboard/kit'
import { fetchAdminPlans } from '../api'
import ListEditor, { Line } from '../components/ListEditor'
import { StatusTag } from '../components/StatusField'
import { EditorHeader, HowItWorks, PublishBar, usePublishing } from '../content/publishing'
import { useContentEditor } from '../content/useContentEditor'
import { whyNotSold } from '../pricing/onSale'
import { useLoad } from '../useLoad'
import TemplateDrawer from './TemplateDrawer'

const WORDS = { add: 'Add a template', removed: 'Template removed', kept: 'Websites that already use it stay as they are.', empty: 'No templates', hint: 'Add the first design authors can choose.', order: 'Drag to change the order.' }

/** The website designs: one list for the home page, sign-up, builder and plan choice. */
export default function TemplatesPage() {
  const editor = useContentEditor('templates')
  const plans = useLoad(fetchAdminPlans).data?.plans ?? null
  const publishing = usePublishing(editor)
  if (editor.error) return <ErrorNote onRetry={editor.load}>{editor.error}</ErrorNote>
  if (!editor.values) return <PageSkeleton />

  const row = (t) => {
    const why = plans && t.status === 'live' ? whyNotSold(plans, t.id) : ''
    return {
      dim: t.status === 'hidden',
      media: <img src={t.image.src} alt="" className="h-14 w-[74px] rounded-lg bg-[#F1EBDF] object-cover object-top sm:h-16 sm:w-24" />,
      badges: <StatusTag status={t.status} />,
      lines: <>{t.blurb && <Line>{t.blurb}</Line>}{t.best && <Line className="mt-0.5 hidden text-xs sm:block">Best for {t.best}</Line>}{why && <Line className="mt-0.5 whitespace-normal text-xs font-medium !text-amber-700">{why}</Line>}</>,
    }
  }
  return (
    <>
      <EditorHeader editor={editor} publishing={publishing} />
      <TwoCol aside={(
        <>
          <HowItWorks />
          <Tip icon={Link2} title="Selling a new template"><p>In GoHighLevel, create its plan with the template name in brackets, for example <b className="font-semibold text-ink">Basic (Modern)</b>. Then add the payment link under Plans & pricing.</p><p>Until then you can show it as “Coming soon”.</p></Tip>
        </>
      )}>
        <ListEditor editor={editor} section="templates" icon={LayoutTemplate} words={WORDS} Form={TemplateDrawer} formProps={{ plans }} row={row} />
        <PublishBar editor={editor} publishing={publishing} />
      </TwoCol>
    </>
  )
}
