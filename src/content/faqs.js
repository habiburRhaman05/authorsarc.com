import { long, rows, text, toggle } from './fields'

/* Questions and answers, managed under /admin/dashboard/content/faqs: one list, and each question says on which pages it shows. */

/** The pages that can show questions. */
export const FAQ_PAGES = { onHome: 'Home page', onPricing: 'Pricing', onHowItWorks: 'How It Works', onStory: 'Our Story', onReviews: 'Reviews', onContact: 'Contact' }
const START = ['onHome', 'onPricing'] // where a new question shows unless something else is chosen

export const QUESTION = {
  id: text('Id', ''),
  title: text('Question', '', { required: true }),
  text: long('Answer', '', { required: true }),
  /** The id of a group, or ''. */
  group: text('Group', ''),
  show: toggle('Show on the website', true),
  ...Object.fromEntries(Object.entries(FAQ_PAGES).map(([place, label]) => [place, toggle(label, START.includes(place))])),
}

export const GROUP = { id: text('Id', ''), title: text('Name', '', { required: true }) }

/** The home page shows only the few questions that keep someone from starting. */
const question = ([title, answer, place], i) => ({ id: `q${i + 1}`, title, text: answer, onHome: place === 'home' })

export const FAQS = {
  title: 'Questions & answers', path: '/',
  desc: 'What authors often ask. Write an answer once and choose the pages it shows on.',
  original: { title: 'Original questions', note: 'The questions your website was built with', live: 'Your website shows its original questions.' },
  sections: {
    questions: {
      title: 'Questions',
      fields: {
        list: rows('Questions', QUESTION, [
          ['Do I need to know anything about websites or technology?', 'No. That’s kind of the point. AuthorsARC is built for authors, not web developers. Give us the information you already have about you and your book, choose the look you like, and we take care of the technical side.', 'home'],
          ['What do I need to get started?', 'Your book title, Amazon link or ISBN, book cover, author bio, and a little information about you and your work. We’ll guide you through what we need. No blank website staring back at you waiting to be designed.', 'home'],
          ['How does the 14-day free trial work?', 'You enter a card when you sign up and pay $0 that day. Your first payment comes after 14 days. If you cancel before then, you pay nothing.', 'home'],
          ['Can I use my own domain name?', 'Yes. Your website comes with an AuthorsARC web address, so you can share it right away. Your own domain name (like yourname.com) is an add-on you can connect whenever you’re ready.', 'home'],
          ['What happens when a reader signs up on my website?', 'Their information goes into your built-in reader and contact list, so the people discovering your work don’t simply disappear. When you’re ready, you can add email campaigns to stay connected with them.'],
          ['What if I need more later?', 'That’s exactly how AuthorsARC is designed. Start with your Foundation, then add what makes sense for you, such as additional books, email campaigns, a custom domain, publishing help, marketing support, and new AuthorsARC services as they become available. You grow when you’re ready, not because we forced you into a bigger package.'],
          ['Can I add more books later?', 'Absolutely. Start with the books you need today and add more as your catalog grows. Your AuthorsARC site is meant to grow along with your author journey.'],
          ['Can readers buy my book from my website?', 'Your site can send readers directly to the places where your book is available for purchase, so they can move from discovering your book to buying it without hunting around for the right link.'],
          ['Do I have to add email campaigns or a custom domain right away?', 'No. Start with the Foundation and keep things simple. Add a custom domain, email campaigns, publishing help, marketing support, or other services only when they make sense for you.'],
          ['What if I decide AuthorsARC isn’t right for me?', 'No problem. There’s no setup fee and no long-term commitment. You can cancel your AuthorsARC Foundation whenever you need to.', 'home'],
        ].map(question), { item: 'question', max: 60 }),
      },
    },
    groups: { title: 'Groups', fields: { list: rows('Groups', GROUP, [], { item: 'group', max: 12 }) } },
  },
}

/** Runs on the server, so what is hidden never reaches a visitor's browser. */
export const visibleFaqs = ({ questions, groups }) => ({ questions: questions.list.filter((q) => q.show && Object.keys(FAQ_PAGES).some((place) => q[place])), groups: groups.list })

/**
 * The questions of one page: [{ id, title, items }]. The group names only appear when a page has something to divide;
 * questions without a group come first.
 */
export function faqsOn({ questions, groups }, place) {
  const mine = questions.filter((q) => q[place])
  const parts = [{ id: '', title: '' }, ...groups].map(({ id, title }) => ({ id, title, items: mine.filter((q) => (groups.some((g) => g.id === q.group) ? q.group : '') === id) })).filter((part) => part.items.length > 0)
  return parts.length > 1 ? parts : parts.map((part) => ({ ...part, title: '' }))
}
