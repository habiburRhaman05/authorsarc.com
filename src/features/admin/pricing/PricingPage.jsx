'use client'

import { useState } from 'react'
import { CreditCard, Link2, PackagePlus, ShieldCheck } from 'lucide-react'
import { PageSkeleton } from '@/components/dashboard/DashboardShell'
import { Badge, ErrorNote, SubTabs, Tip, TwoCol } from '@/components/dashboard/kit'
import { priceOf } from '@/content/offers'
import { fetchAdminPlans } from '../api'
import ListEditor, { Line } from '../components/ListEditor'
import { StatusTag } from '../components/StatusField'
import { EditorHeader, HowItWorks, PublishBar, usePublishing } from '../content/publishing'
import { useContentEditor } from '../content/useContentEditor'
import { useLoad } from '../useLoad'
import AddOnDrawer from './AddOnDrawer'
import CardDrawer from './CardDrawer'
import PaymentLinks from './PaymentLinks'
import { priceText, whyNotOnSale } from './onSale'

const TABS = {
  cards: { Form: CardDrawer, icon: CreditCard, words: { add: 'Add a plan card', removed: 'Plan card removed', kept: 'The plan in GoHighLevel and its authors stay as they are.', empty: 'No plan cards', hint: 'A card shows what a plan includes. Its price comes from GoHighLevel.', order: 'Drag to change the order.' } },
  addOns: { Form: AddOnDrawer, icon: PackagePlus, words: { add: 'Add an add-on', removed: 'Add-on removed', empty: 'No add-ons', hint: 'Extras authors can add to their plan. Shown on the home page and the Pricing page.', order: 'Shown on the home page and the Pricing page. Drag to change the order.' } },
}

/** Plan cards, add-ons and payment links. */
export default function PricingPage() {
  const editor = useContentEditor('pricing')
  const plans = useLoad(fetchAdminPlans)
  const [tab, setTab] = useState('cards')
  const publishing = usePublishing(editor, (first) => first && setTab(first.split('.')[0]))
  if (editor.error) return <ErrorNote onRetry={editor.load}>{editor.error}</ErrorNote>
  if (!editor.values) return <PageSkeleton />
  const { values } = editor
  const all = plans.data?.plans ?? null

  const rows = {
    cards: (card) => ({
      dim: card.status === 'hidden',
      badges: <><StatusTag status={card.status} />{card.badge && <Badge tone="gold">{card.badge}</Badge>}</>,
      lines: <>{card.text && <Line>{card.text}</Line>}<PriceLine card={card} plans={all} /></>,
    }),
    addOns: (item) => ({ badges: item.soon && <StatusTag status="soon" />, lines: item.text && <Line>{item.text}</Line> }),
  }
  const isLinks = tab === 'links'
  return (
    <>
      <EditorHeader editor={editor} publishing={publishing}>
        <SubTabs value={tab} onChange={setTab} items={[['cards', 'Plan cards', values.cards.list.length], ['addOns', 'Add-ons', values.addOns.list.length], ['links', 'Payment links']]} />
      </EditorHeader>
      <TwoCol aside={isLinks
        ? <Tip icon={Link2} title="Payment links"><p>This is where an author pays. In GoHighLevel, copy the payment link of the plan and paste it here.</p><p>A payment link works <b className="font-semibold text-ink">as soon as you save it</b>. There is no draft.</p></Tip>
        : <><HowItWorks /><Tip icon={ShieldCheck} title="Prices"><p>Prices and free trials are set in GoHighLevel and appear here by themselves. Nothing on this page changes what an author already pays.</p></Tip></>}>
        {isLinks
          ? <PaymentLinks plans={all} error={plans.error} reload={plans.reload} />
          : <><ListEditor key={tab} editor={editor} section={tab} {...TABS[tab]} formProps={{ plans: all }} row={rows[tab]} /><PublishBar editor={editor} publishing={publishing} /></>}
      </TwoCol>
    </>
  )
}

function PriceLine({ card, plans }) {
  if (!card.plan) return <Line className="mt-0.5 text-xs">{card.priceText || 'Not sold through GoHighLevel'}</Line>
  if (!plans || card.status !== 'live') return null
  const why = whyNotOnSale(plans, card.plan)
  if (why) return <Line className="mt-0.5 whitespace-normal text-xs font-medium !text-amber-700">{why} Visitors do not see this card until then.</Line>
  const price = priceOf(plans.filter((p) => p.onSale), card.plan)
  return price && <Line className="mt-0.5 text-xs">{priceText(price)}</Line>
}
