import { image, long, text, toggle } from './fields'

/* Pages the team makes itself. They start empty and are built from the sections in ./blocks. */

export const isOwnPage = (key) => /^page-[a-z0-9]{8}$/.test(key)
/** "Terms of Service!" -> "terms-of-service" */
export const slugOf = (title) => title.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/&/g, ' and ').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '')
const slugProblem = (v) => (v && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(v) ? 'Only small letters, numbers and dashes, for example terms-of-service.' : v.length > 60 ? 'Please keep it under 60 characters.' : '')

export const DETAILS = {
  title: text('Name', '', { required: true, recommended: 48, hint: 'Shown in the browser tab and in Google.' }),
  slug: text('Address', '', { required: true, problem: slugProblem, hint: 'After your website address. Links to the old address stop working when you change it.' }),
  description: long('Description for Google', '', { rows: 3, recommended: 160 }),
  image: image('Picture for shared links', { src: '', alt: '' }, { hint: 'Left empty, the picture from “Search & sharing” is used.' }),
  inMenu: toggle('Show in the menu', false),
}

export const OWN_PAGE = {
  title: 'Page', desc: 'A page you made.', path: '/', layout: true, own: true,
  original: { live: 'Visitors cannot see this page yet.' },
  sections: { page: { title: 'Name, address and Google', apart: true, fields: DETAILS } },
}
