/* Where a link can lead without typing an address (see features/admin/content/LinkField.jsx). */

export const LINK_TARGETS = {
  Pages: [['Home', '/'], ['How It Works', '/how-it-works'], ['Our Story', '/our-story'], ['Pricing', '/pricing'], ['Reviews', '/reviews'], ['Contact', '/contact'], ['Free Resources', '/free-resources'], ['Free 6×9 Book Template', '/6x9temp'], ['Free ISBN Barcode', '/isbn-barcode'], ['Free 3D Book Mockup Maker', '/3d-book-mockup'], ['Privacy Policy', '/privacy-policy'], ['Sign-up', '/get-started'], ['Log in', '/login']],
  'Parts of a page': [['Website styles', '/how-it-works#styles'], ['Questions and answers', '/#faq']],
  Other: [['An email to your contact address', 'mailto:']],
}

/** What an address is called in the admin area. */
export const linkName = (address) => Object.values(LINK_TARGETS).flat().find(([, to]) => to === address)?.[0] ?? address.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
/** "#" alone: the link is there, but leads nowhere yet. */
export const leadsNowhere = (address) => address === '#' || address === ''
