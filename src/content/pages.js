import { FAQS } from './faqs'
import { FREE_RESOURCES } from './freeResources'
import { HOME } from './home'
import { HOW_IT_WORKS } from './howItWorks'
import { OUR_STORY } from './ourStory'
import { isOwnPage, OWN_PAGE } from './ownPage'
import { PRICING } from './pricing'
import { REVIEWS } from './reviews'
import { SEO } from './seo'
import { SETTINGS } from './settings'
import { CONTACT, PRICING_PAGE, PRIVACY, REVIEWS_PAGE } from './smallPages'
import { TEMPLATES } from './templates'

/** The pages the website was built with, in the order of the admin area. */
export const SITE_PAGES = { home: HOME, howItWorks: HOW_IT_WORKS, ourStory: OUR_STORY, pricingPage: PRICING_PAGE, reviewsPage: REVIEWS_PAGE, freeResources: FREE_RESOURCES, contact: CONTACT, privacy: PRIVACY }
/** Everything that can be edited in the admin area. The keys are the same in the backend (modules/content). */
export const PAGES = { ...SITE_PAGES, faqs: FAQS, pricing: PRICING, reviews: REVIEWS, seo: SEO, settings: SETTINGS, templates: TEMPLATES }

/** Also for a page the team made ("page-1a2b3c4d"). undefined: there is no such page. */
export const pageOf = (key) => (Object.hasOwn(PAGES, key) ? PAGES[key] : isOwnPage(key) ? OWN_PAGE : undefined)
