import { heading, image, text } from './fields'

/* Fields and sections that several pages share. */

export const eyebrow = (value) => text('Small line above the headline', value)
export const title = (value, { label = 'Headline', ...options } = {}) => heading(label, value, { required: true, ...options })
export const picture = (src, alt, hint) => image('Picture', { src, alt }, { hint })
export const caption = (value) => text('Line under the picture', value)

/** Shown when at least one question is marked for the page. */
export const QUESTIONS = { title: 'Questions and answers', optional: true, single: true, fields: {}, note: 'Shows the questions that are marked for this page. The headline and picture beside them are on the home page.', manage: ['Open the questions', 'faqs'] }
/** note: the sentence under the headline, different on each page. */
export const lastCall = (note) => ({ title: 'Last call at the bottom', optional: true, single: true, fields: { note: text('Sentence under the headline', note) }, note: 'The headline and the button are the same on every page. Change the headline on the home page.', manage: ['Open the home page', 'home'] })
