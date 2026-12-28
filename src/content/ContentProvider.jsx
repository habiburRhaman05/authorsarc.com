'use client'

import { createContext, useContext } from 'react'
import { faqsOn } from './faqs'

const SettingsContext = createContext(null)
const HomeContext = createContext(null)
const ReviewsContext = createContext(null)
const FaqsContext = createContext(null)
const OffersContext = createContext(null)

/** Settings are there on every page, the shared parts of the home page (pricing, faq, closing) on the public pages. */
export const SettingsProvider = ({ value, children }) => <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
export const HomeProvider = ({ value, children }) => <HomeContext.Provider value={value}>{children}</HomeContext.Provider>
/** What authors say: { videos, written }, see visibleReviews in ./reviews. */
export const ReviewsProvider = ({ value, children }) => <ReviewsContext.Provider value={value}>{children}</ReviewsContext.Provider>

/** The videos and written reviews of one page: 'onHome' | 'onReviews'. */
export function useReviews(place) {
  const { videos, written } = useContext(ReviewsContext)
  return { videos: videos.filter((v) => v[place]), written: written.filter((r) => r[place]) }
}

/** Questions and answers, see visibleFaqs in ./faqs. */
export const FaqsProvider = ({ value, children }) => <FaqsContext.Provider value={value}>{children}</FaqsContext.Provider>
/** Those of one page: a key of FAQ_PAGES. */
export const useFaqs = (place) => faqsOn(useContext(FaqsContext), place)

/** { cards, addOns, templates }, see offersOf in ./offers. */
export const OffersProvider = ({ value, children }) => <OffersContext.Provider value={value}>{children}</OffersContext.Provider>
export const useOffers = () => useContext(OffersContext)

export const useSettings = () => useContext(SettingsContext)
/** A part of the home page that other pages show too: 'pricing' | 'faq' | 'closing'. */
export const useHome = (section) => useContext(HomeContext)[section]

/** A link from the settings: "mailto:" alone means the contact address. Anything that is not a normal link goes nowhere. */
export function useLinkTo() {
  const { contact } = useSettings()
  return (link) => (link === 'mailto:' ? `mailto:${contact.email}` : /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i.test(link) ? link : '#')
}
