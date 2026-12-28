import { link, long, rows, text, toggle } from './fields'

/*
 * The plan cards and add-ons, managed under /admin/dashboard/content/pricing. Prices are never typed in: a card is
 * connected to a level of GHL plans and shows what those cost (see offers.js).
 */

/** The levels of GHL plans a card can be connected to. The same words as in the backend (modules/plans). */
export const PLAN_LEVELS = { foundation: 'Foundation', momentum: 'Momentum' }
export const STATUSES = { live: 'Live', soon: 'Coming soon', hidden: 'Hidden' }

const POINT = { title: text('Text', '', { required: true }), soon: toggle('Rolling out soon', false) }
const points = (now, later = []) => [...now.map((title) => ({ title, soon: false })), ...later.map((title) => ({ title, soon: true }))]

export const CARD = {
  id: text('Id', ''),
  name: text('Name', '', { required: true }),
  /** 'foundation' | 'momentum', or '' for a card that is not sold through GHL. */
  plan: text('Price from', ''),
  status: text('Status', 'live'),
  badge: text('Label', ''),
  text: long('In one sentence', ''),
  priceText: text('Price', ''),
  terms: text('Small line under the price', 'No setup fee · Cancel anytime'),
  button: text('Button', '', { problem: (v, card) => (!v && card.status === 'live' ? 'Please fill this in.' : '') }),
  link: link('Button link', '', { problem: (v, card) => (!v && !card.plan && card.status === 'live' ? 'Where should the button lead?' : '') }),
  pointsTitle: text('Title of the list', 'Everything included'),
  points: rows('What is included', POINT, [], { item: 'line', max: 14 }),
  note: text('Closing line', ''),
  dark: toggle('Dark card', false),
}

export const ADD_ON = {
  id: text('Id', ''),
  title: text('Name', '', { required: true }),
  text: long('Description', ''),
  soon: toggle('Coming soon', false),
}

export const PRICING = {
  title: 'Plans & pricing', path: '/pricing',
  desc: 'The plan cards and add-ons on your website, and where authors pay.',
  original: { title: 'Original cards', note: 'The plans your website was built with', live: 'Your website shows its original plans.' },
  sections: {
    cards: {
      title: 'Plan cards',
      fields: {
        list: rows('Plan cards', CARD, [
          {
            id: 'foundation', name: 'Foundation', plan: 'foundation', text: 'Your author website, books and reader list.', button: 'Start with the Foundation',
            points: points(['Professional author website', 'Website hosting and SSL', 'Choice of professionally designed author styles', 'Pages for you and your books', 'Reader signup form', 'Built-in reader and contact list', 'AuthorsARC account and dashboard']),
            note: 'Everything you need to start building your author presence.',
          },
          {
            id: 'momentum', name: 'Momentum', plan: 'momentum', dark: true, button: 'Start with Momentum', pointsTitle: 'Everything in Foundation, plus',
            text: 'Everything in Foundation, plus a welcome email series, a free lead magnet and selling your books from your site.',
            points: points(
              ['Reader reviews on your website', 'SEO & sharing controls (Google and social previews)', 'Reader inbox: reply to messages from your dashboard'],
              ['Welcome email series for new fans', 'Free lead magnet with one-time download links', 'Sell ebooks and audiobooks with your own Stripe'],
            ),
          },
        ], { item: 'plan card', max: 4 }),
      },
    },
    addOns: {
      title: 'Add-ons',
      fields: {
        list: rows('Add-ons', ADD_ON, [
          { id: 'domain', title: 'Custom domain', text: 'Use your own professional web address.' },
          { id: 'books', title: 'Additional books', text: 'Grow your site as your catalog grows.' },
          { id: 'email', title: 'Email campaigns', text: 'Stay connected with the readers you collect.' },
          { id: 'publishing', title: 'Publishing help', text: 'Get help getting your next book ready for the world.' },
          { id: 'marketing', title: 'Marketing support', text: 'When you’re ready to help more readers find you.' },
          { id: 'tools', title: 'More AuthorsARC tools', text: 'New tools and services will be added as AuthorsARC grows.', soon: true },
        ], { item: 'add-on', max: 24 }),
      },
    },
  },
}
