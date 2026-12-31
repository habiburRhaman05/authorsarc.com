'use client'

import { useState } from 'react'
import { Columns3, Menu, Share2, TriangleAlert } from 'lucide-react'
import { PageSkeleton } from '@/components/dashboard/DashboardShell'
import { ErrorNote, SubTabs, TwoCol } from '@/components/dashboard/kit'
import Footer from '@/components/layout/Footer'
import { SocialIcon } from '@/components/layout/SocialLinks'
import { SettingsProvider } from '@/content/ContentProvider'
import { leadsNowhere, linkName } from '@/content/links'
import { socialName } from '@/content/social'
import ListEditor, { Line } from '../components/ListEditor'
import { EditorHeader, HowItWorks, PublishBar, usePublishing } from '../content/publishing'
import { useContentEditor } from '../content/useContentEditor'
import BrandTab from './BrandTab'
import ColumnDrawer from './ColumnDrawer'
import FieldsCard from './FieldsCard'
import MenuLinkDrawer from './MenuLinkDrawer'
import SocialDrawer from './SocialDrawer'

const TABS = [['general', 'General'], ['brand', 'Logo & icon'], ['menu', 'Menu'], ['footer', 'Footer'], ['social', 'Social media']]
const tabOf = (section) => (['contact', 'announcement', 'tracking'].includes(section) ? 'general' : section === 'join' ? 'footer' : section)

const Warning = ({ children }) => <Line className="mt-0.5 flex items-center gap-1 whitespace-normal text-xs font-medium !text-amber-700"><TriangleAlert className="size-3.5 shrink-0" />{children}</Line>

const LISTS = {
  menu: {
    section: 'menu', name: 'items', icon: Menu, Form: MenuLinkDrawer,
    words: { add: 'Add a link', removed: 'Link removed', kept: 'The page itself stays.', empty: 'The menu is empty', hint: 'Add the pages visitors should find first.', order: 'Drag to change the order. Pages with “Show in the menu” come after these.' },
    row: (item) => ({ lines: item.links.length ? <Line>Dropdown: {item.links.map((l) => l.title).join(', ')}</Line> : leadsNowhere(item.link) ? <Warning>This link leads nowhere yet.</Warning> : <Line>{linkName(item.link) === item.title ? item.link : linkName(item.link)}</Line> }),
  },
  footer: {
    section: 'footer', name: 'columns', icon: Columns3, Form: ColumnDrawer,
    words: { add: 'Add a column', removed: 'Column removed', empty: 'No columns', hint: 'A column is a headline with a list of links.', order: 'Columns of links. Drag to change the order, up to four fit.' },
    row: (column) => {
      const dead = column.links.filter((l) => leadsNowhere(l.link)).length
      return { lines: <><Line>{column.links.map((l) => l.title).join(', ') || 'No links yet'}</Line>{dead > 0 && <Warning>{dead === 1 ? 'One link leads' : `${dead} links lead`} nowhere yet.</Warning>}</> }
    },
  },
  social: {
    section: 'social', name: 'list', icon: Share2, Form: SocialDrawer, nameOf: socialName,
    words: { add: 'Add a network', removed: 'Network removed', empty: 'No networks', hint: 'Paste the address of a profile and its icon appears in the footer.', order: 'The icons in the footer. Drag to change the order.' },
    row: (item) => ({
      media: <span className="grid size-11 place-items-center rounded-full bg-ink text-white"><SocialIcon item={item} className="size-[18px]" /></span>,
      lines: leadsNowhere(item.link) ? <Warning>No address yet, so this icon leads nowhere.</Warning> : <Line>{linkName(item.link)}</Line>,
    }),
  },
}

/** What every page shares: contact, logo, menu, footer and social media. One draft for all tabs. */
export default function SettingsPage() {
  const editor = useContentEditor('settings')
  const [tab, setTab] = useState('general')
  const [showProblems, setShowProblems] = useState(false)
  const publishing = usePublishing(editor, (first) => { setShowProblems(Boolean(first)); if (first) setTab(tabOf(first.split('.')[0])) })
  if (editor.error) return <ErrorNote onRetry={editor.load}>{editor.error}</ErrorNote>
  if (!editor.values) return <PageSkeleton />
  const card = { editor, problems: showProblems ? editor.problems : {} }
  const list = LISTS[tab] && <ListEditor key={tab} editor={editor} {...LISTS[tab]} />

  return (
    <>
      <EditorHeader editor={editor} publishing={publishing}>
        <SubTabs items={TABS} value={tab} onChange={setTab} />
      </EditorHeader>
      <TwoCol aside={<HowItWorks />}>
        {tab === 'general' && <><FieldsCard {...card} section="contact" /><FieldsCard {...card} section="announcement" /><FieldsCard {...card} section="tracking" /></>}
        {tab === 'brand' && <BrandTab {...card} />}
        {tab === 'menu' && <>{list}<FieldsCard {...card} section="menu" names={['login', 'start']} title="Buttons beside the menu" desc="Both keep their place at the right." columns /></>}
        {tab === 'footer' && (
          <>
            {list}
            <FieldsCard {...card} section="join" names={['show', 'heading', 'text', 'button', 'note', 'doneHeading', 'doneText']} title="Email list form" desc="Above the footer on every public page. The home page has its own, bigger form." />
            <FieldsCard {...card} section="footer" names={['heading', 'text']} title="Beside the logo" />
            <FieldsCard {...card} section="footer" names={['showEmail', 'emailTitle', 'copyright', 'legal']} title="Contact and last line" />
            <LiveFooter values={editor.values} />
          </>
        )}
        {tab === 'social' && <>{list}<FieldsCard {...card} section="social" names={['showEmail']} title="Email" /><LiveFooter values={editor.values} /></>}
        <PublishBar editor={editor} publishing={publishing} />
      </TwoCol>
    </>
  )
}

/** The real footer with what is typed right now. */
const LiveFooter = ({ values }) => (
  <div>
    <p className="mb-3 text-[13px] font-semibold text-ink">On your website</p>
    <div className="pointer-events-none overflow-hidden rounded-2xl" inert><SettingsProvider value={values}><Footer /></SettingsProvider></div>
  </div>
)
