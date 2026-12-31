import { caption, eyebrow, lastCall, picture, QUESTIONS, title } from './common'
import { lines, long, rows, text } from './fields'

/* The words around the plan cards, the reviews and the contact form, and the Privacy Policy. */

export const PRICING_PAGE = {
  title: 'Pricing', path: '/pricing', layout: true,
  desc: 'The words around your plan cards.',
  sections: {
    hero: {
      title: 'Top of the page', single: true,
      fields: {
        eyebrow: eyebrow('Simple pricing'),
        heading: title('Start with the Foundation. *Grow when you’re ready.*'),
        text: long('Text', 'Everything you need to create your professional author home, with simple add-ons when your journey needs a little more.', { rows: 2 }),
        button: text('First button', 'View plans', { hint: 'Moves down to the plan cards. The price below the buttons comes from GoHighLevel.' }),
      },
    },
    plans: { title: 'Plan cards', single: true, optional: true, fields: {}, note: 'The cards, prices and add-ons have their own page. The words beside the add-ons are on the home page, under “Pricing”.', manage: ['Open plans & pricing', 'pricing'] },
    menu: {
      title: 'Add-ons', single: true, optional: true, note: 'The add-ons themselves are under “Plans & pricing” in the menu.',
      fields: {
        eyebrow: eyebrow('The AuthorsARC menu'),
        heading: title('Add a little more when you’re *ready.*'),
        text: long('Text', 'No giant package upgrade. Pick what you need, skip what you don’t.', { rows: 2 }),
        line: text('Line in italics', 'Build your ARC à la carte.'),
      },
    },
    faq: QUESTIONS,
    closing: lastCall('Start simple. Add more only when you need it.'),
  },
}

export const REVIEWS_PAGE = {
  title: 'Reviews', path: '/reviews', layout: true,
  desc: 'The words around your reviews and videos.',
  sections: {
    hero: {
      title: 'Top of the page', single: true,
      fields: {
        eyebrow: eyebrow('Reviews'),
        heading: title('Hear it from the *authors*.'),
        text: long('Text', 'Real authors, in their own words, on what changed once their books had a home online.', { rows: 2 }),
        image: picture('/aria/stage.webp', 'Aria and Paul on stage in front of an applauding audience'),
        caption: caption('We just build the stage. The applause is all theirs.'),
        empty: text('While there are no reviews yet', 'The first author stories are on their way.'),
      },
    },
    videos: {
      title: 'Videos', single: true, optional: true, note: 'Shown when at least one video is published.', manage: ['Open reviews & videos', 'reviews'],
      fields: {
        eyebrow: eyebrow('Author stories'),
        heading: title('Press play. *They* tell it better.'),
        cardHeading: text('Dark card: headline', 'Your story could be next.', { hint: 'Shown from the third video on.' }),
        cardText: text('Dark card: text', 'Give your book a home, then tell us how it went.'),
      },
    },
    written: {
      title: 'Written reviews', single: true, optional: true, note: 'Shown when at least one written review is published.', manage: ['Open reviews & videos', 'reviews'],
      fields: { eyebrow: eyebrow('In their words'), heading: title('Kind words from authors *like you*.') },
    },
    faq: QUESTIONS,
    closing: lastCall(''),
  },
}

export const CONTACT = {
  title: 'Contact', path: '/contact', layout: true,
  desc: 'Phone, email and the contact form.',
  sections: {
    hero: {
      title: 'Top of the page', single: true,
      fields: {
        eyebrow: eyebrow('Let’s talk'),
        heading: title('Questions? We’re here for the *next chapter.*'),
        text: long('Text', 'Whether you have a question about AuthorsARC, your website, publishing, marketing, or you’re just trying to figure out what comes next, reach out. We’re happy to help.'),
        image: picture('/aria/stage.webp', 'Aria ready to help', 'An upright picture works best here.'),
      },
    },
    ways: {
      title: 'Phone and email', single: true, optional: true, note: 'The email address is set under Site settings, because it is used on every page.', manage: ['Open site settings', 'settings'],
      fields: {
        eyebrow: eyebrow('Get in touch'),
        heading: title('Pick your favorite way to *reach us.*'),
        phone: text('Phone number', '+1 919-822-9119', { hint: 'Left empty, only the email is shown.' }),
        phoneText: long('Text about calling', 'Give us a call and you’ll meet Aria, our AuthorsARC virtual assistant. She can help answer questions, point you in the right direction, and make sure your message gets where it needs to go.', { rows: 3 }),
        emailText: long('Text about writing', 'Prefer email? Plot twist: we have one of those too.', { rows: 2 }),
        quote: long('Aria says', '“Yes, I really answer the phone. No, I don’t get coffee breaks.”', { rows: 2 }),
      },
    },
    form: {
      title: 'Contact form', single: true, optional: true, note: 'Messages arrive as contacts in GoHighLevel.',
      fields: {
        eyebrow: eyebrow('Send a message'),
        heading: title('Send us a *note.*'),
        text: long('Text', 'Tell us what’s on your mind and we’ll get back to you as soon as we can.', { rows: 2 }),
        helpTitle: text('Help card: headline', 'Not sure what to ask?'),
        helpText: text('Help card: text', 'That’s okay. Tap one to start your message:'),
        starters: lines('Suggested messages', ['I published my book. Now what?', 'How do I get started?', 'Can I use my own domain?', 'What do I need to build my site?', 'Tell me about adding more books'], { item: 'message', max: 10 }),
        doneHeading: title('Message sent. *Thank you!*', { label: 'After sending: headline' }),
        doneText: text('After sending: text', 'We’ll get back to you as soon as we can.'),
      },
    },
    faq: QUESTIONS,
    ending: { title: 'Last call at the bottom', single: true, optional: true, fields: { heading: title('You wrote the book. *We’ll help with what comes next.*') } },
  },
}

export const PRIVACY = {
  title: 'Privacy Policy', path: '/privacy-policy', layout: true,
  desc: 'How you handle the information people give you.',
  sections: {
    hero: {
      title: 'Top of the page', single: true,
      fields: {
        eyebrow: text('Label', 'Your privacy matters'),
        heading: title('Privacy *policy*'),
        text: long('Text', 'A straightforward explanation of how information is handled on the current AuthorsARC website preview.', { rows: 2 }),
      },
    },
    policy: {
      title: 'The policy', single: true,
      fields: {
        noticeTitle: text('Notice: headline', 'Preview draft · Last updated November 29, 2026'),
        noticeText: long('Notice: text', 'This notice describes the current frontend demo, not a fully launched service. Please don’t submit real or sensitive information through the preview forms.', { rows: 3, hint: 'Empty both fields to remove the notice.' }),
        parts: rows('Parts', { title: text('Headline', '', { required: true }), text: long('Text', '', { rows: 10, required: true, hint: 'Leave an empty line between paragraphs.' }) }, [
          ['What information the forms ask for', 'The Get Started form may ask for your name, email address, phone number, author biography, website and social links, and details about your books. It also lets you optionally choose or upload author and book images. The Contact form asks for your name, email address, an optional phone number, a topic, and your message.\n\nThe preview login page includes email and password fields for demonstration only. It does not provide account access.'],
          ['How information is handled in this preview', 'These forms are frontend demonstrations. Their submit actions show a sample confirmation but do not send your entries to an AuthorsARC server or a support inbox.\n\nThe Get Started flow saves text fields as a draft in your browser’s local storage so you can continue later. The draft stays on that browser and device until you submit the demo form or clear the site’s local storage. Uploaded images are not included in that saved draft.\n\nLogin details are not transmitted or saved by this preview. Please do not enter real passwords or sensitive personal information.'],
          ['Free tools for authors', 'To download from our free tools (the 6×9 book template, the ISBN barcode tool and the 3D book mockup maker), we ask for your name and email address. These are sent to us and saved in our contact system, with which tool you used and how often, and whether you said yes to emails from us. You can unsubscribe at any time. If you type a book title and author name into the mockup maker, we save those too. The ISBN and price you type and the book covers and photos you choose stay in your browser. Your browser also remembers your name and email, so you don’t have to type them again.'],
          ['Third-party content', 'Some pages display externally hosted assets or live website-template previews. When your browser requests those resources, the relevant provider may receive technical information such as your IP address, browser, and request time. Embedded websites may use their own cookies or storage and have their own privacy notices.'],
          ['Cookies and local storage', 'We use the Meta Pixel on our public pages to count visits and measure our ads on Facebook and Instagram. Meta may set cookies and receives technical information such as the page you visited, your IP address and your browser. The pixel does not run on the plan, payment, login and dashboard pages. You can limit this in your browser and in the ad settings of your Facebook or Instagram account.\n\nWe also use browser local storage to keep the Get Started text draft described above. Your browser settings let you inspect or clear this data.'],
          ['Retention and your choices', 'Because this preview does not transmit form entries to an AuthorsARC backend, it does not retain those entries on an AuthorsARC server. You can remove a saved draft by submitting the demo form or clearing this site’s local storage in your browser settings.\n\nIf you have questions about this preview, contact plottwist@authorsarc.com. Since the production service and its data systems are not described here, please do not use this draft as a final notice for a live service.'],
          ['Updates to this notice', 'This draft describes the current website preview and may change as the product is built. Before collecting information through a live service, AuthorsARC should update this notice to reflect its actual systems, providers, retention periods, and applicable legal requirements.'],
        ], { item: 'part', max: 30 }),
      },
    },
  },
}
