import { image, long, text } from './fields'

const DESCRIPTION = 'You wrote the book. We help with what comes next. A professional author website, then the tools to publish, market and sell - without becoming a tech expert.'

const page = (title, path, name, description = '') => ({
  title, path, preview: 'google',
  fields: {
    title: text('Title', name, { required: true, recommended: path === '/' ? 60 : 48, hint: path === '/' ? undefined : '“· AuthorsARC” is added at the end.' }),
    description: long('Description', description, { rows: 3, recommended: 160, hint: description ? undefined : 'Left empty, the home page description is used.' }),
  },
})

export const SEO = {
  title: 'Search & sharing',
  desc: 'How your pages look in Google and when someone shares a link.',
  path: '/',
  sections: {
    home: page('Home page', '/', 'AuthorsARC - You wrote the book. We help with what comes next.', DESCRIPTION),
    pricing: page('Pricing', '/pricing', 'Pricing', 'Plans and pricing for your AuthorsARC author website.'),
    howItWorks: page('How It Works', '/how-it-works', 'How It Works'),
    ourStory: page('Our Story', '/our-story', 'Our Story'),
    reviews: page('Reviews', '/reviews', 'Reviews', 'Real authors talking about their books and what changed once they had a home online.'),
    contact: page('Contact', '/contact', 'Contact'),
    freeResources: page('Free Resources', '/free-resources', 'Free Resources for Authors', 'Free tools for authors who publish their own books: a 6×9 Word template, an ISBN barcode generator and a 3D book mockup maker.'),
    barcode: page('Free ISBN Barcode', '/isbn-barcode', 'Free ISBN Barcode Generator', 'Make a print-ready ISBN barcode for your book’s back cover, with or without a price. Free for authors. Download it as PNG, JPG or SVG.'),
    template: page('Free 6×9 book template', '/6x9temp', 'Free 6×9 Book Template for Word', 'Download a free Microsoft Word template for 6×9 inch print books. Page size, margins, page numbers and table of contents are already set up.'),
    mockup: page('Free 3D book mockup maker', '/3d-book-mockup', 'Free 3D Book Mockup Maker', 'Turn your book cover into a 3D mockup in your browser: paperback, hardcover, e-reader or held by a reader. Free for authors, no design program needed.'),
    privacy: page('Privacy Policy', '/privacy-policy', 'Privacy Policy'),
    share: {
      title: 'Picture for shared links',
      fields: { image: image('Picture', { src: '', alt: '' }, { hint: 'Shown when a link to your website is shared on Facebook, X or in a message. Best size: 1200 × 630.' }) },
    },
  },
}
