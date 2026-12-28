import { FaqsProvider, HomeProvider, OffersProvider, ReviewsProvider } from './ContentProvider'
import { visibleFaqs } from './faqs'
import { offersOf } from './offers'
import { visibleReviews } from './reviews'
import { getContent, getPlans } from './server'

/** Plans, prices and templates: for the public pages and the sign-up. */
export async function OffersContent({ children }) {
  const [pricing, templates, plans] = await Promise.all([getContent('pricing'), getContent('templates'), getPlans()])
  return <OffersProvider value={offersOf(pricing, templates, plans)}>{children}</OffersProvider>
}

/** Everything the public pages read: also the parts of the home page that are on other pages too, the reviews and the questions. */
export default async function PublicContent({ children }) {
  const [home, reviews, faqs] = await Promise.all([getContent('home'), getContent('reviews'), getContent('faqs')])
  return (
    <HomeProvider value={{ pricing: home.pricing, faq: home.faq, closing: home.closing }}>
      <ReviewsProvider value={visibleReviews(reviews)}>
        <FaqsProvider value={visibleFaqs(faqs)}><OffersContent>{children}</OffersContent></FaqsProvider>
      </ReviewsProvider>
    </HomeProvider>
  )
}
