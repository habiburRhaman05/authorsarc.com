import { caption, eyebrow, picture, title } from './common'
import { heading, lines, long, rows, text } from './fields'

const UPRIGHT = 'An upright picture works best here.'

export const HOME = {
  title: 'Home page',
  desc: 'The texts and pictures of your home page, from top to bottom.',
  path: '/', layout: true,
  sections: {
    hero: {
      title: 'Top of the page', single: true,
      fields: {
        eyebrow: eyebrow('For authors'),
        heading: title('You wrote the book. *We help with what comes next.*'),
        text: long('Text', 'Start with a professional author website. Then grow with the tools to publish, market, connect with readers and sell your books, without becoming a tech expert.'),
        second: text('Second button', 'See How It Works', { hint: 'Opens the How It Works page. The first button is set under Site settings.' }),
        ticks: lines('Short points with a tick', ['Free trial', 'No tech skills needed', 'Your own domain'], { item: 'point', max: 5 }),
        image: picture('/aria/desk.webp', 'Aria, the AuthorsARC author, dreaming up her next chapter at her writing desk', 'A wide picture works best here.'),
        caption: text('Label on the picture', 'Your book deserves a home'),
      },
    },
    join: {
      title: 'Join the ARC (newsletter)', optional: true, single: true,
      fields: {
        eyebrow: eyebrow('Join the ARC'),
        heading: title('Still figuring out your *next chapter?*'),
        text: long('Text', 'Aria and Paul send practical publishing and marketing help, new tools and ideas that make the author journey a little easier.'),
        button: text('Button', 'Join the ARC', { required: true }),
        note: text('Small print', 'No inbox avalanche. We never share your email, and you can unsubscribe any time.'),
        doneHeading: text('After joining: headline', 'Welcome to the ARC!', { required: true }),
        doneText: text('After joining: text', 'Watch your inbox for the good stuff.'),
        image: picture('/aria/arc.webp', 'Paul and Aria, waving hello', 'Use a cut-out picture with a transparent background (PNG or WebP), so the people stand on the card.'),
      },
    },
    nobody: {
      title: 'The part nobody tells you', optional: true,
      fields: {
        eyebrow: eyebrow('The part nobody tells you'),
        heading: title('You published the book. Now how does anyone find it?'),
        text: long('First text', 'You spent months, maybe years, writing it. Then came editing, formatting, the cover, publishing, and finally seeing your book out in the world. And almost immediately, a completely different job landed in your lap.'),
        strong: text('Line in bold', 'Reviews. Amazon. Websites. Social media. Email lists. Ads. Book signings. Events. Sales.'),
        more: long('Second text', "Suddenly you're not just an author. You're expected to figure out how to get noticed, find readers, and turn attention into book sales."),
        image: picture('/aria/signing.webp', 'Aria trying to hand out her book on a busy, snowy street', UPRIGHT),
        caption: caption('Is this what marketing my book is supposed to be?'),
        closing: text('Closing headline', "You shouldn't have to become a full-time marketer just to give your book a chance."),
        closingText: text('Closing text', "That's the gap AuthorsARC was built to close."),
      },
    },
    firstStep: {
      title: 'Your first step', optional: true,
      fields: {
        eyebrow: eyebrow('Your first step'),
        heading: title('Start with your\n*author website.*'),
        lead: long('Large text', "One professional home for you, your books, and the readers you're building.", { rows: 2 }),
        text: long('Text', 'Your website becomes the foundation of your author presence online. AuthorsARC makes the first step simple by turning the book information you already have into a professional author site, without coding, wrestling with templates, or figuring out another piece of technology.'),
        steps: rows('Steps', { title: text('Step', '', { required: true }), text: long('Text', '', { rows: 2 }) }, [
          ['Tell us about your book', 'Give us your book information, Amazon link, bio, and a few details about you.'],
          ['Choose your look', 'Pick from a small collection of professionally designed author styles.'],
          ['Meet your new author home', 'Your site comes together with your books, author story, reader signup, and everything you need to start building your presence.'],
        ], { item: 'step', max: 6 }),
        image: picture('/aria/website.webp', 'Aria peeking over a finished author website', 'A wide picture works best here.'),
        caption: caption('Finally, one place that actually feels like mine.'),
      },
    },
    templates: {
      title: 'Website styles', optional: true, single: true,
      note: 'The styles themselves are managed separately. Here you can change the words around them.',
      fields: {
        eyebrow: eyebrow('Make it yours'),
        heading: title('Choose a look that feels like you.'),
        text: long('Text', 'Start with one of our professionally designed author styles. You bring the books and your story. AuthorsARC takes care of the rest.'),
        ticks: lines('Short points with a tick', ['Live & interactive', 'Fully responsive', 'Switch styles anytime', 'Free setup & hosting'], { item: 'point', max: 6 }),
        moreHeading: heading('Second headline', 'Every style includes *everything.*'),
        moreText: text('Text below it', 'Switch looks any time - your books, bio and readers move with you.'),
        button: text('Button', 'Pick my style', { required: true }),
      },
    },
    demo: {
      title: 'Sneak Peek promotion', optional: true, single: true,
      note: 'The address the button opens is set under Site settings.',
      fields: {
        eyebrow: eyebrow('Free sneak peek'),
        heading: title('Wrote a book?\nTake a free peek at your *author website.*'),
        text: long('Text', 'Give Aria your book title and your name, and she’ll show you what your very own author website could look like.'),
        videoNote: text('Line under the video', 'Real screens from the Sneak Peek, shown with a sample book.'),
        button: text('Button', 'Show Me My Website', { required: true }),
        note: text('Small line under the button', 'Free preview. No email needed to try it.'),
        quote: text('Quote from Aria', '“Psst… Paul thinks we’re closed. Good thing I have a key.”'),
      },
    },
    more: {
      title: 'More than a website', optional: true,
      fields: {
        eyebrow: eyebrow('More than a website'),
        heading: title('Your author home is where *everything* else begins.'),
        text: long('Text', "AuthorsARC starts with a professional website, but it doesn't stop there. Your site becomes the home base for your books, your readers, and the next steps in your author journey."),
        points: rows('Points', { title: text('Point', '', { required: true }), text: long('Text', '', { rows: 2 }) }, [
          ['Showcase your books', 'Give your books a professional place to live, with descriptions, links, and room to grow.'],
          ['Know your readers', 'Every AuthorsARC site includes a built-in reader and contact list, so the people discovering your work don’t simply disappear.'],
          ['Stay connected', 'When you’re ready, add email campaigns to share new books, events, updates, and more with the readers you’ve collected.'],
          ['Grow from a strong foundation', 'Add custom domains, publishing help, marketing support, and new AuthorsARC tools as your author journey grows.'],
        ], { item: 'point', max: 8 }),
        closing: text('Closing headline', 'Start with strong roots. Build from there.'),
        closingText: text('Closing text', 'Because a strong author platform should grow with you.'),
        image: picture('/aria/roots.webp', 'Aria reading under a tree whose roots spread deep into the ground', UPRIGHT),
        caption: caption('Strong roots first. Everything else can grow from there.'),
      },
    },
    reviews: {
      title: 'From our authors', optional: true, single: true,
      note: 'The reviews and videos themselves are under “Reviews & videos” in the menu.',
      fields: {
        eyebrow: eyebrow('From our authors'),
        heading: title('Writers who finally have a *home* for their books.'),
        text: long('Text', "You bring the story. Here's what happened when they let AuthorsARC help with what comes next."),
        videosHeading: text('Video card: headline', 'Hear it from them.'),
        videosText: text('Video card: text', 'Press play for their books, their readers and what changed.'),
      },
    },
    pricing: {
      title: 'Pricing', optional: true, single: true,
      note: 'Also shown on the Pricing page. The plan cards and add-ons are under “Plans & pricing” in the menu.',
      fields: {
        eyebrow: eyebrow('Simple pricing'),
        heading: title('One simple foundation. Build from *there.*'),
        text: long('Text', 'Start with everything you need to establish your professional author home. Then add only what you need as your author journey grows.'),
        addOnsHeading: heading('Add-ons: headline', 'Add what you need, *when you need it.*'),
        addOnsText: long('Add-ons: text', "Your Foundation stays simple. When you're ready for more, add the tools and services that make sense for your author journey."),
        closing: text('Closing line', 'Start with the foundation. Grow on your terms.'),
      },
    },
    story: {
      title: 'Why AuthorsARC exists', optional: true,
      fields: {
        eyebrow: eyebrow('Why AuthorsARC exists'),
        heading: title('I didn’t set out to build *another* website company.'),
        text: long('Text', [
          'I’m an author too. I’ve written books, published my own, and helped other authors bring theirs into the world.',
          'And even after spending decades working in technology, I kept seeing the same problem: writing the book was only the beginning.',
          'Suddenly authors were expected to understand formatting, publishing platforms, websites, email, marketing, sales, and a dozen other things they never signed up to become experts in.',
          'I watched author after author hit the same wall I did.',
        ].join('\n\n'), { rows: 12, hint: 'Leave an empty line between paragraphs.' }),
        closing: text('Closing headline', 'AuthorsARC was built to make the rest of the journey simpler.'),
        closingText: text('Closing text', 'You bring the story. We’ll help with what comes next.'),
        image: picture('/aria/stage.webp', 'AuthorsARC founders welcomed on stage by an audience of authors', UPRIGHT),
      },
    },
    faq: {
      title: 'Questions and answers', optional: true, single: true,
      note: 'The words around the questions, on every page that shows some. The questions themselves are under “Questions & answers” in the menu.',
      fields: {
        eyebrow: eyebrow('Questions, answered'),
        heading: title('A few things you might be *wondering*.'),
        text: long('Text', 'If you still have questions after this, we’re here to help.', { rows: 2 }),
        closing: text('Closing line', 'Still have questions? Start simple. We’ll help with the rest.'),
        image: picture('/aria/faq.webp', 'Aria in a cosy bunny onesie reading Frequently Asked Questions for Dummies by the fire', UPRIGHT),
        caption: caption('Good news: you don’t need to figure out everything tonight.'),
      },
    },
    closing: {
      title: 'Last call at the bottom', single: true,
      note: 'Also shown at the bottom of the other pages.',
      fields: { heading: title('You wrote the book. Let’s build what comes next.') },
    },
  },
}
