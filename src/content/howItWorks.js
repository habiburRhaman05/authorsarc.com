import { eyebrow, lastCall, picture, QUESTIONS, title } from './common'
import { long, rows, text } from './fields'

const CHAPTER = { label: text('Short name', '', { required: true }), title: text('Headline', '', { required: true }), text: long('Text', '', { rows: 4 }), quote: long('Aria says', '', { rows: 2 }), image: picture('', '') }
const chapter = (n, label, headline, words, quote) => [label, headline, words, quote, { src: `/aria/hiw-${n}.webp`, alt: `Aria, chapter ${n}: ${headline}` }]

export const HOW_IT_WORKS = {
  title: 'How It Works', path: '/how-it-works', layout: true,
  desc: 'From the book to the finished author website, step by step.',
  sections: {
    hero: {
      title: 'Top of the page', single: true,
      fields: {
        eyebrow: eyebrow('How it works'),
        heading: title('From your book to your\nauthor home in\n*five chapters.*'),
        text: long('Text', 'You already did the hard part. You wrote the book. Here’s what happens next.', { rows: 2 }),
        second: text('Second button', 'See the journey', { hint: 'Moves down to the journey.' }),
      },
    },
    journey: {
      title: 'The journey', single: true, optional: true,
      fields: {
        eyebrow: eyebrow('The journey'),
        heading: title('What actually happens after you decide to build your author site: *five short chapters.*'),
        chapters: rows('Chapters', CHAPTER, [
          chapter(1, 'Tell us', 'Tell us about you and your book.', 'Share the things you already have: your book title, cover, Amazon link or ISBN, author bio, and a little about you and your work.', 'See? You already did most of the homework.'),
          chapter(2, 'Choose', 'Choose the look that feels like you.', 'Pick from our professionally designed author styles. You choose the direction. We take care of the website-building part.', 'This one says mysterious novelist. This one says I own bookmarks.'),
          chapter(3, 'We build', 'We build your author home.', 'AuthorsARC combines the information you provide with your book details and turns it into a professional author website designed around you and your books.', 'You write books. I’ll wrestle with the website.'),
          chapter(4, 'Go live', 'Review it and go live.', 'Give everything a final read-through, make sure it feels right, and when you’re happy, your author home is ready for readers. If you choose a custom domain, it can be connected here as well.', 'One last proofread. Authors love those, right?'),
          chapter(5, 'Grow', 'Grow your ARC.', 'Your website is the beginning. Start building your reader list and add more tools, books, and services whenever your author journey needs them.', 'Strong roots. Then we grow.'),
        ], { item: 'chapter', max: 10 }),
        closing: text('Closing line', '…and your author home is live.'),
      },
    },
    look: {
      title: 'Website designs', single: true, optional: true, note: 'The designs themselves are under “Templates” in the menu.',
      fields: { eyebrow: eyebrow('Chapter two, up close'), heading: title('Choose the look that feels like *you.*') },
    },
    grow: {
      title: 'Grow from here', optional: true,
      fields: {
        eyebrow: eyebrow('Grow from here'),
        heading: title('Your website is just the *beginning.*'),
        text: long('Text', 'Start with your AuthorsARC Foundation, then add the pieces that make sense for your author journey.', { rows: 2 }),
        points: rows('Points', { title: text('Point', '', { required: true }), text: long('Text', '', { rows: 2 }) }, [
          ['Additional books', 'Grow your site as your catalog grows.'],
          ['Email campaigns', 'Stay connected with the readers you collect.'],
          ['Custom domain', 'Give your author home its own professional address.'],
          ['Publishing help', 'Get help getting your next book ready for the world.'],
          ['Marketing support', 'Get help bringing more readers to your books and website.'],
        ], { item: 'point', max: 10 }),
        image: picture('/aria/grow.webp', 'A young tree growing from the AuthorsARC foundation'),
        closing: text('Closing line', 'Add what you need. Skip what you don’t.'),
      },
    },
    faq: QUESTIONS,
    closing: lastCall('No coding. No blank canvas. No second career in web design.'),
  },
}
