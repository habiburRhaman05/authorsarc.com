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
        lead: text('Line below the headline', 'Your books. Your website. Your readers. All in one place.'),
        text: long('Text', 'Give us the book details you already have. We turn them into a professional author website, so you don’t have to become a web designer.'),
        second: text('Second link', 'Preview My Website Free', { hint: 'Opens the Sneak Peek. The button is set under Site settings.' }),
        ticks: lines('Short points with a tick', ['Free for 14 days', 'Card needed, $0 today', 'Cancel any time'], { item: 'point', max: 5 }),
        image: picture('/aria/desk.webp', 'Aria, the AuthorsARC author, dreaming up her next chapter at her writing desk', 'A wide picture works best here.'),
        caption: text('Label on the picture', 'Your book deserves a home'),
      },
    },
    demo: {
      title: 'Sneak Peek promotion', optional: true, single: true,
      note: 'The address the button opens is set under Site settings.',
      fields: {
        eyebrow: eyebrow('Free sneak peek'),
        heading: title('Picture your book\non a website like this.'),
        text: long('Text', 'Type in your title and your name. Aria shows you your own author website, before you sign up for anything.'),
        videoNote: text('Line under the video', 'Real screens from the Sneak Peek, shown with a sample book.'),
        button: text('Button', 'Preview My Website Free', { required: true }),
        note: text('Small line under the button', 'Free preview. No email needed to try it.'),
        quote: text('Quote from Aria', ''),
      },
    },
    firstStep: {
      title: 'Three steps', optional: true, note: 'Your live templates slide by below the steps.',
      fields: {
        eyebrow: eyebrow('How it works'),
        heading: title('Three steps to\nyour *author website.*'),
        steps: rows('Steps', { title: text('Step', '', { required: true }), text: long('Text', '', { rows: 2 }) }, [
          ['Tell us about your book', 'Your title, cover, bio and Amazon link. You already have all of it.'],
          ['Choose your look', 'Pick the style that fits your story. You can change it later.'],
          ['Get your author website', 'We put it together for you, ready to share with readers.'],
        ], { item: 'step', max: 3 }),
        stylesText: text('Line above the sample websites', 'A few of the looks you can choose'),
        stylesLink: text('Link to all styles', 'Explore All Styles', { hint: 'Opens the styles on the How It Works page.' }),
      },
    },
    essentials: {
      title: 'What authors get', optional: true,
      note: 'Each question stands beside its answer on the drawn page, in this order: website, books, links to buy, signup form, contacts.',
      fields: {
        eyebrow: eyebrow('What you get'),
        heading: title('One home for *you and your books.*'),
        text: long('Text', 'You published the book. Now readers have to find it, and that is the hard part. Give them one place to meet you.'),
        points: rows('Questions', { title: text('The author’s question', '', { required: true }), text: text('Answer', '') }, [
          ['Where do I send people?', 'A professional website, looked after for you.'],
          ['Will my book look good?', 'A showcase for your cover and your story.'],
          ['Can they buy it right there?', 'Links to the stores that sell it.'],
          ['How do I tell them about the next one?', 'A signup form for your readers.'],
          ['Where do I keep my readers?', 'One list with all your contacts.'],
        ], { item: 'question', max: 5 }),
        closing: text('Closing line', 'That’s my book, on *my very own website.* And I didn’t have to become a web designer.', { hint: 'Words between *stars* are coral.' }),
        more: text('Link at the end', 'See what you can add later', { hint: 'Opens the How It Works page.' }),
      },
    },
    pricing: {
      title: 'Pricing', optional: true, single: true,
      note: 'The home page shows the first plan. The add-ons part is on the Pricing page. The plan cards and add-ons are under “Plans & pricing” in the menu.',
      fields: {
        eyebrow: eyebrow('Simple pricing'),
        heading: title('Your author website starts at *{price} a month.*', { hint: '{price} becomes the monthly price of the first plan.' }),
        text: long('Text', 'Everything you need for your author home. No setup fee, and nothing to study first.'),
        compare: text('Link to the Pricing page', 'Compare Foundation and Momentum'),
        addOnsHeading: heading('Add-ons: headline', 'Add what you need, *when you need it.*'),
        addOnsText: long('Add-ons: text', "Your Foundation stays simple. When you're ready for more, add the tools and services that make sense for your author journey."),
        closing: text('Closing line', 'Start with the foundation. Grow on your terms.'),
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
    story: {
      title: 'Paul and Aria', optional: true,
      fields: {
        eyebrow: eyebrow('Meet Paul and Aria'),
        heading: title('From one author *to another.*'),
        text: long('Text', 'I’m an author too. After four decades in technology I still found that writing the book was only the beginning. Then came websites, email, marketing and a dozen other jobs.\n\nSo I built AuthorsARC to make that part simpler. Aria is our guide. She walks you through it, one step at a time.', { rows: 8, hint: 'Leave an empty line between paragraphs.' }),
        closing: text('Signature', 'Paul, author and founder'),
        link: text('Link to Our Story', 'Read Our Story'),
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
      fields: { heading: title('You wrote the book.\nLet’s build what comes next.') },
    },
    join: {
      title: 'Join the ARC (newsletter)', optional: true, single: true,
      fields: {
        eyebrow: eyebrow('Join the ARC'),
        heading: title('Still figuring out your *next chapter?*'),
        text: long('Text', 'Aria and Paul send practical publishing and marketing help, new tools and ideas that make the author journey a little easier.'),
        button: text('Button', 'Join the ARC', { required: true }),
        note: text('Small print', 'No inbox avalanche. We never share your email, and you can unsubscribe any time.'),
        doneHeading: text('After joining: headline', "You're on the list! 🎉", { required: true }),
        doneText: long('After joining: text', 'Keep an eye on your inbox for updates, helpful tips, and exciting news from us!\n\nIf our emails land in your Spam, Junk, or Promotions folder, simply move them to your primary inbox and mark us as a trusted sender so you never miss a thing.'),
        image: picture('/aria/arc.webp', 'Paul and Aria, waving hello', 'Use a cut-out picture with a transparent background (PNG or WebP), so the people stand on the card.'),
      },
    },
  },
}
