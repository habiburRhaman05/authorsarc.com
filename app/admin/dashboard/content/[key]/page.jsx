import { notFound } from 'next/navigation'
import { pageOf } from '@/content/pages'
import ContentPage from '@/features/admin/content/ContentPage'
import FaqsPage from '@/features/admin/faqs/FaqsPage'
import PricingPage from '@/features/admin/pricing/PricingPage'
import ReviewsPage from '@/features/admin/reviews/ReviewsPage'
import SettingsPage from '@/features/admin/settings/SettingsPage'
import TemplatesPage from '@/features/admin/templates/TemplatesPage'

/** Pages with lists have their own editor; the others are a form made from their fields. */
const EDITORS = { faqs: FaqsPage, pricing: PricingPage, reviews: ReviewsPage, settings: SettingsPage, templates: TemplatesPage }

export default async function Page({ params }) {
  const { key } = await params
  if (!pageOf(key)) notFound()
  const Editor = Object.hasOwn(EDITORS, key) && EDITORS[key]
  return Editor ? <Editor key={key} /> : <ContentPage key={key} pageKey={key} />
}
