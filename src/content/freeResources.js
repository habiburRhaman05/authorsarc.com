import { eyebrow, lastCall, title } from './common'
import { image, link, long, rows, text } from './fields'

/* The page that lists every free tool and download. A new one is a new card here (or in the admin area) and a link in the menu. */

const CARD = {
  title: text('Name', '', { required: true }),
  text: long('What it does', '', { rows: 2, recommended: 120 }),
  image: image('Picture', { src: '', alt: '' }, { hint: 'A wide picture works best, 5:4. Without one the card shows only the text.' }),
  link: link('Opens', '', { required: true }),
  button: text('Button', 'Open it', { required: true }),
}

export const FREE_RESOURCES = {
  title: 'Free Resources', path: '/free-resources', layout: true,
  desc: 'The page with all your free tools and downloads.',
  sections: {
    hero: {
      title: 'Top of the page', single: true,
      fields: {
        eyebrow: eyebrow('Free for authors'),
        heading: title('Tools for the part\n*after* the writing.'),
        text: long('Text', 'Use them for this book and the next one. They’re free, and you don’t need an account.', { rows: 2 }),
      },
    },
    list: {
      title: 'The free resources', single: true,
      fields: {
        cards: rows('Cards', CARD, [
          ['6×9 Book Template', 'A Word file with the page size, margins, page numbers and table of contents already set up.', { src: '/resources/template.webp', alt: 'Two facing pages of the 6 by 9 inch template' }, '/6x9temp', 'Get the template'],
          ['ISBN Barcode Generator', 'Type your ISBN and get a barcode that is ready to print on your back cover.', { src: '/resources/barcode.webp', alt: 'A printed ISBN barcode with a price' }, '/isbn-barcode', 'Make a barcode'],
          ['3D Book Mockup Maker', 'Drop in your cover and take home a 3D picture for your posts, ads and website.', { src: '/resources/mockup.webp', alt: 'A smiling reader holding a 3D mockup of a book' }, '/3d-book-mockup', 'Make a mockup'],
        ], { item: 'card', max: 30 }),
      },
    },
    closing: lastCall('One website for your book, your story and your readers.'),
  },
}
