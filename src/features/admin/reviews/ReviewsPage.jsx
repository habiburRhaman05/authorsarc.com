'use client'

import { useState } from 'react'
import { Clapperboard, Eye, EyeOff, HeartHandshake, MessageSquareQuote } from 'lucide-react'
import { PageSkeleton } from '@/components/dashboard/DashboardShell'
import { Avatar, Badge, Btn, ErrorNote, SubTabs, Tip, TwoCol } from '@/components/dashboard/kit'
import { REVIEWS } from '@/content/reviews'
import ListEditor, { Line } from '../components/ListEditor'
import { EditorHeader, HowItWorks, PublishBar, usePublishing } from '../content/publishing'
import { useContentEditor } from '../content/useContentEditor'
import VideoDrawer from './VideoDrawer'
import VideoCover from './VideoCover'
import WrittenDrawer from './WrittenDrawer'

const TABS = {
  videos: { Form: VideoDrawer, icon: Clapperboard, words: { add: 'Add a video', removed: 'Video removed', empty: 'No videos yet', hint: 'Upload a video, or paste a link from YouTube or Vimeo.', order: 'Drag to change the order. The first two are shown as large cards.' } },
  written: { Form: WrittenDrawer, icon: MessageSquareQuote, words: { add: 'Add a review', removed: 'Review removed', empty: 'No written reviews yet', hint: 'Add what an author told you, with their name and photo.', order: 'Drag to change the order.' } },
}
const placesOf = (item) => [item.onHome && 'Home page', item.onReviews && 'Reviews page'].filter(Boolean)

/** Videos and written reviews: add, edit, move, hide and remove, then publish like any other page. */
export default function ReviewsPage() {
  const editor = useContentEditor('reviews')
  const [tab, setTab] = useState('videos')
  const publishing = usePublishing(editor, (first) => first && setTab(first.split('.')[0]))
  if (editor.error) return <ErrorNote onRetry={editor.load}>{editor.error}</ErrorNote>
  if (!editor.values) return <PageSkeleton />
  const { values } = editor

  const row = (item, put) => {
    const places = tab === 'videos' ? placesOf(item) : ['Reviews page']
    const large = tab === 'videos' && largeOn(values.videos.list, item)
    return {
      dim: !item.show || places.length === 0,
      media: tab === 'videos' ? <VideoCover item={item} className="h-14 w-[74px] rounded-lg sm:h-16 sm:w-24" /> : <Avatar name={item.name} photo={item.photo.src} size="size-12" />,
      badges: large && <Badge tone="gold">{large}</Badge>,
      lines: (
        <>
          {item.role && <Line>{item.role}</Line>}
          {item.quote && <Line className="mt-0.5 hidden text-ink/70 sm:block">“{item.quote}”</Line>}
          <Line className="mt-0.5 text-xs">{!item.show ? 'Hidden' : places.join(', ') || 'Not shown on any page'}</Line>
        </>
      ),
      actions: <Btn variant="ghost" size="icon" onClick={() => put({ ...item, show: !item.show })} aria-label={`${item.show ? 'Hide' : 'Show'} ${item.name}`} title={item.show ? 'Hide' : 'Show'}>{item.show ? <Eye className="size-4" /> : <EyeOff className="size-4" />}</Btn>,
    }
  }

  return (
    <>
      <EditorHeader editor={editor} publishing={publishing}>
        <SubTabs items={Object.entries(REVIEWS.sections).map(([id, section]) => [id, section.title, values[id].list.length])} value={tab} onChange={setTab} />
      </EditorHeader>
      <TwoCol aside={(
        <>
          <HowItWorks />
          <Tip icon={HeartHandshake} title="Real words only"><p>Please ask each author before you publish their words, photo or video.</p></Tip>
        </>
      )}>
        <ListEditor key={tab} editor={editor} section={tab} {...TABS[tab]} row={row} />
        <PublishBar editor={editor} publishing={publishing} />
      </TwoCol>
    </>
  )
}

/** On which pages a video is one of the two large cards. */
function largeOn(list, item) {
  const isLarge = (place) => list.filter((v) => v.show && v[place]).slice(0, 2).includes(item)
  const [home, reviews] = [isLarge('onHome'), isLarge('onReviews')]
  if (home === reviews || !placesOf(item)[1]) return home || reviews ? 'Large card' : ''
  return home ? 'Large on the home page' : 'Large on the Reviews page'
}
