import { email, heading, image, isLink, link, long, rows, text, toggle } from './fields'
import { withHttps } from './social'

const DEMO = 'https://sneakpeek.authorsarc.com/'
const LOGO = 'https://assets.cdn.filesafe.space/LtcjOt33PCXFEbu8fs7a/media/6ac84b63195f9172ed0210d0.png'

const LINK = { title: text('Name', '', { required: true }), link: link('Opens', '', { required: true }) }
export const MENU_LINK = {
  id: text('Id', ''),
  ...LINK,
  /** With links here the item opens a small list instead of a page. */
  links: rows('Dropdown below it', LINK, [], { item: 'link', max: 10 }),
}

/** One list of links in the footer. */
export const COLUMN = {
  id: text('Id', ''),
  title: text('Headline', '', { required: true }),
  links: rows('Links', LINK, [], { item: 'link', max: 15 }),
}

export const SOCIAL = {
  id: text('Id', ''),
  link: text('Address of your profile', '', { problem: (v) => (v && !isLink(withHttps(v)) ? 'Please paste the full address, for example https://instagram.com/yourname' : '') }),
  /** A key of NETWORKS in ./social. */
  network: text('Network', 'other'),
  name: text('Name', '', { problem: (v, item) => (!v && item.network === 'other' ? 'Please give it a name.' : '') }),
  /** Only for a network without an icon of its own. */
  icon: image('Icon', { src: '', alt: '' }),
}

const links = (list) => list.map(([title, to]) => ({ title, link: to }))

export const SETTINGS = {
  title: 'Site settings',
  desc: 'Your logo, menu, footer and the details used on every page.',
  path: '/',
  sections: {
    contact: {
      title: 'Contact and buttons',
      fields: {
        email: email('Contact email', 'plottwist@authorsarc.com', { required: true, hint: 'Shown in the footer, on the contact page and in help messages.' }),
        cta: text('Main button', 'Start My Author Website', { required: true, hint: 'The coral button on every page. It opens the sign-up.' }),
        demo: link('Sneak Peek address', DEMO, { required: true, typed: true, hint: 'Opened by every demo button and link.' }),
        demoCta: text('Demo button', 'Enjoy a Free Demo First', { hint: 'The outlined button beside the main button on every page. Leave empty to hide it.' }),
        haveDemo: text('Link for people with a demo', 'Already have a demo? Start from it', { hint: 'Opens the sign-up and brings their demo over. Leave empty to hide it.' }),
      },
    },
    announcement: {
      title: 'Announcement bar',
      note: 'A slim bar above the menu, for news or an offer.',
      fields: {
        show: toggle('Show the bar', false),
        text: text('Text', '', { recommended: 90 }),
        linkText: text('Link text', ''),
        link: link('Link opens', ''),
      },
    },
    brand: {
      title: 'Logo and icon',
      fields: {
        logo: image('Logo', { src: LOGO, alt: '' }, { decorative: true, hint: 'Shown in the menu and in the dashboards. A wide PNG or WebP with a transparent background works best.' }),
        logoDark: image('Logo for dark backgrounds', { src: '', alt: '' }, { decorative: true, hint: 'Shown in the footer. Left empty, your logo is shown there in white.' }),
        icon: image('Browser icon (favicon)', { src: '/icon-coral.svg', alt: '' }, { decorative: true, hint: 'The small picture in the browser tab. Use a square PNG, at least 64 × 64.' }),
      },
    },
    menu: {
      title: 'Menu',
      fields: {
        items: rows('Links in the menu', MENU_LINK, [['home', 'Home', '/'], ['pricing', 'Pricing', '/pricing'], ['how', 'How It Works', '/how-it-works'], ['story', 'Our Story', '/our-story'], ['demo', 'Demo', DEMO], ['free', 'Free Resources', '/free-resources', links([['All free resources', '/free-resources'], ['6×9 Book Template', '/6x9temp'], ['ISBN Barcode Generator', '/isbn-barcode'], ['3D Book Mockup Maker', '/3d-book-mockup']])], ['contact', 'Contact', '/contact']], { item: 'link', max: 8 }),
        login: text('Log in', 'Log in', { required: true }),
        start: text('Sign-up button', 'Get Started', { required: true }),
      },
    },
    join: {
      title: 'Email list form',
      fields: {
        show: toggle('Show it at the bottom of every page', true),
        heading: heading('Headline', 'Still figuring out your *next chapter?*'),
        text: long('Text', 'Get practical publishing and marketing help, new tools and ideas from Aria and Paul.', { rows: 2 }),
        button: text('Button', 'Join the list', { required: true }),
        note: text('Small print', 'We never share your email, and you can unsubscribe any time.'),
        doneHeading: text('After joining: headline', 'You’re on the list!', { required: true }),
        doneText: long('After joining: text', 'Keep an eye on your inbox. Nothing there? Check your Spam or Promotions folder.', { rows: 2 }),
      },
    },
    footer: {
      title: 'Footer',
      fields: {
        heading: heading('Headline', 'You wrote the book.\nWe help with what comes next.'),
        text: long('Text', 'A simple author home that grows with you through every chapter of your author journey (ARC).', { rows: 2 }),
        columns: rows('Columns', COLUMN, [
          { id: 'explore', title: 'Explore', links: links([['Home', '/'], ['How It Works', '/how-it-works'], ['Author Websites', '/how-it-works#styles'], ['Website Styles', '/how-it-works#styles'], ['Pricing', '/pricing'], ['Our Story', '/our-story'], ['Reviews', '/reviews'], ['Live Demo', DEMO], ['FAQ', '/#faq']]) },
          { id: 'company', title: 'AuthorsARC', links: links([['Contact', '/contact'], ['Free ISBN Barcode', '/isbn-barcode'], ['Free 3D Book Mockup', '/3d-book-mockup'], ['Publishing Services', 'mailto:'], ['Marketing', 'mailto:'], ['Services', 'mailto:'], ['Free Resources', '/free-resources']]) },
        ], { item: 'column', max: 4 }),
        showEmail: toggle('Show the contact email below the last column', true),
        emailTitle: text('Headline above the email', 'Contact'),
        copyright: text('Copyright line', '© {year} AuthorsARC. All rights reserved.', { hint: '{year} becomes the current year by itself.' }),
        legal: rows('Links at the very bottom', LINK, [['Terms of Service', '#'], ['Privacy Policy', '/privacy-policy']], { item: 'link', max: 5 }),
      },
    },
    social: {
      title: 'Social media',
      fields: {
        list: rows('Social media', SOCIAL, ['instagram', 'facebook', 'x', 'linkedin', 'youtube'].map((network) => ({ id: network, network, link: '#' })), { item: 'network', max: 12 }),
        showEmail: toggle('Show an email icon after them', true),
      },
    },
    tracking: {
      title: 'Meta Pixel',
      note: 'Counts visits to your public pages, for your Facebook and Instagram ads. Sign-up, login and dashboard pages are never counted.',
      fields: {
        metaPixel: text('Pixel ID', '254638635901158', { hint: 'You find it in Meta Events Manager. Leave empty to turn it off.', problem: (v) => (v && !/^\d{15,16}$/.test(v) ? 'A Pixel ID is 15 or 16 digits, without spaces.' : '') }),
      },
    },
  },
}
